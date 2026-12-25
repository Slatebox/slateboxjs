import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import * as Y from "yjs";
vi.mock("../../src/core/Serialization", async (load) => ({
  ...(await load() as any),
  // (what the room says while a slate is drawn waits until it is there: Slate.ts whenBuilt)
  deserialize: (json: any, slate: any) => (slate.loading = new Promise<void>((r) => setTimeout(r, 50)).then(() => { slate.drawing = typeof json === "string" ? JSON.parse(json) : json; slate.loading = null; })),
}));
import { Collab } from "../../src/core/Collab";
import { UndoRedo } from "../../src/core/UndoRedo";

// She undoes her own rewording of note a while a teammate's move of note b is still being laid on her page.
const note = (id: string, text: string, xPos: number) => ({ options: { id, text, xPos, yPos: 0 }, relationships: { associations: [] } });
const of = (json: any) => Object.fromEntries(json.nodes.map((n: any) => [n.options.id, `${n.options.text}@${n.options.xPos}`]));

async function play(pressed: "while" | "after" | "before") {
  (UndoRedo as any).capture = (s: any) => JSON.parse(JSON.stringify(s.drawing));
  const said: any[] = [];
  const slate: any = { options: { id: "s", events: {} }, emitSlateChange() {}, loading: null, isLoading: () => Boolean(slate.loading), whenBuilt: () => slate.loading, drawing: { options: {}, nodes: [note("a", "one", 0), note("b", "two", 0)] }, broadcast: (type: string, data: any) => said.push({ type, data }) };
  slate.undoRedo = new UndoRedo(slate);
  const room = new Y.Doc(), doc = new Y.Doc();
  const map = doc.getMap<any>("collabPackages");
  const collab: any = new Collab(slate);
  Object.assign(collab, { doc, collabMap: map, clientID: doc.clientID, synced: true });
  slate.collab = collab;
  collab.handleRemotePackage = async (pkg: any) => { await new Promise((r) => setTimeout(r, 30)); for (const { id, x } of pkg.data.nodes) slate.drawing.nodes.find((n: any) => n.options.id === id).options.xPos = x; };
  map.observe((event) => { if (!event.transaction.local) collab.applyRemoteChanges(event.keysChanged); });
  slate.undoRedo.snap(true);
  slate.drawing.nodes[0].options.text = "slip";
  slate.undoRedo.snap(true);
  const ben = new Collab({ options: { id: "s", events: {} }, emitSlateChange() {} } as any) as any;
  Object.assign(ben, { doc: room, collabMap: room.getMap("collabPackages"), clientID: room.clientID });
  ben.send({ type: "onNodesMove", data: { nodes: [{ id: "b", x: 50, y: 0 }] } });
  if (pressed === "before") { slate.undoRedo.undo(); await vi.advanceTimersByTimeAsync(10); }
  Y.applyUpdate(doc, Y.encodeStateAsUpdate(room));
  if (pressed === "while") { await vi.advanceTimersByTimeAsync(10); expect(of(slate.drawing).b).toBe("two@0"); slate.undoRedo.undo(); }
  if (pressed === "after") { await vi.advanceTimersByTimeAsync(100); slate.undoRedo.undo(); }
  await vi.advanceTimersByTimeAsync(2000);
  const sent = said.find((one) => one.type === "onSlateReplaced");
  const out = { page: of(slate.drawing), sent: of(JSON.parse(sent.data.snapshot)), did: sent.data.did };
  return out;
}

describe("an undo and a teammate's move", () => {
  beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(1_000_000); });
  afterEach(() => { vi.useRealTimers(); });
  for (const when of ["after", "while", "before"] as const) it(when, async () => {
    const out = await play(when);
    expect(out.page).toEqual({ a: "one@0", b: "two@50" });
    expect(JSON.stringify(out.did ?? {})).not.toContain('"b"');
  });
});
