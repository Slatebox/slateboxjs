// What a page fetches to join a slate's room is fetched at once: each part waits here for the others to have been asked for.
import { expect, it, vi } from "vitest";

const asked = vi.hoisted(() => {
  const names = new Set<string>();
  const how: Record<string, string> = {};
  let all: (value: string) => void;
  const together = new Promise<string>((resolve) => (all = resolve));
  return {
    how,
    async part(name: string) {
      names.add(name);
      if (names.size === 5) all("together");
      how[name] = await Promise.race([together, new Promise<string>((resolve) => setTimeout(resolve, 1500, "waited for alone"))]);
    },
  };
});
vi.mock("yjs", async (original) => { await asked.part("yjs"); return original(); });
vi.mock("y-websocket", async () => { await asked.part("y-websocket"); return { WebsocketProvider: class { constructor() { throw new Error("no relay here"); } } }; });
vi.mock("../../src/core/solidKeep", async (original) => { await asked.part("solidKeep"); return original(); });
vi.mock("../../src/core/heldEdits", async (original) => { await asked.part("heldEdits"); return original(); });
vi.mock("../../src/core/ownSteps", async (original) => { await asked.part("ownSteps"); return original(); });

it("yjs, y-websocket and the parts that read an undo and keep what was changed before it are asked for together, and are there before the room is joined", async () => {
  const { Collab } = await import("../../src/core/Collab");
  const failed = vi.spyOn(console, "error").mockImplementation(() => {});
  let keeperAtJoin: unknown;
  const collab: any = new Collab({ options: { id: "s1", events: { onInitCollaboration: async () => { keeperAtJoin = collab.keeper; } } } } as any);
  await collab.init();
  expect(asked.how).toEqual({ yjs: "together", "y-websocket": "together", solidKeep: "together", ownSteps: "together", heldEdits: "together" });
  expect(keeperAtJoin).toHaveProperty("keepSolid");
  expect(collab.roomTime).toBeTypeOf("function");
  expect(String(failed.mock.calls[0]?.[1])).toContain("no relay here");
  failed.mockRestore();
});
