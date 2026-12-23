// A page on a slate's room, for the specs of what a slate says in 3D between people (solid-fields, solid-kept). `older`
// runs the page on an engine from before 3D: its built dist/ (04f24e8b or before), named by SLATEBOX_OLDER_DIST.
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import type { Browser, BrowserContext, Page } from "@playwright/test";
import { RELAY_WS } from "./relay.shared";

export const OLDER = process.env.SLATEBOX_OLDER_DIST;

export type Client = { context: BrowserContext; page: Page };
export const seed = {
  options: { id: "SEED", name: "Bracket", space3d: { v: 1, mmPerUnit: 0.5 } },
  nodes: [
    { id: "plate", xPos: 80, width: 300, solidKind: "add", solidThickness: 12 },
    { id: "hole", xPos: 440 },
    { id: "words", xPos: 700 },
  ].map((options) => ({ options: { text: options.id, shape: "rectangle", vectorPath: "rectangle", yPos: 100, width: 160, height: 100, backgroundColor: "#dbeafe", borderWidth: 0, ...options }, relationships: { associations: [] } })),
};

/**
 * A page on the room with its own copy of the slate, as an app opens one. `older`: on the engine from before 3D. `clock`:
 * how far that computer's clock is off, in ms.
 */
export async function open(browser: Browser, room: string, { older = false, doc = seed as any, clock = 0 } = {}): Promise<Client> {
  const context = await browser.newContext({ viewport: { width: 1000, height: 700 } });
  const page = await context.newPage();
  if (clock) await page.addInitScript((off) => { const now = Date.now.bind(Date); Date.now = () => now() + off; }, clock);
  if (older) {
    // The same page, with the engine as it was built then in place of the source. The dev server gives it yjs and
    // y-websocket, which the package leaves to its host.
    const script = (body: string) => ({ contentType: "text/javascript", body });
    await page.route("**/src/index.ts*", (route) =>
      route.fulfill(script(`import * as older from "/older/slateboxjs.mjs"; window.Slatebox = older.Slatebox; export default older.default;`)));
    await page.route("**/older/**", (route) => {
      const file = join(OLDER!, basename(new URL(route.request().url()).pathname));
      return route.fulfill(script(readFileSync(file, "utf8").replace(/"(yjs|y-websocket)"/g, '"/@id/$1"')));
    });
  }
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(
    async ({ room, doc, ws }) => {
      const w = window as any;
      const container = document.createElement("div");
      container.id = "slateCanvas";
      container.style.cssText = "width:1000px;height:700px";
      document.body.prepend(container);
      w.saves = [];
      w.slate = await new w.Slatebox.slate(
        { container: "slateCanvas", id: room, allowCollaboration: true },
        {
          // What the server handed over: every note of the document this page was just given (the app's handedOver).
          onStoredNotes: () => doc.nodes.map((note: any) => note.options.id),
          onInitCollaboration: async () => ({ websocketUrl: ws, websocketParams: {}, userName: "P", color: "#3366ff" }),
          onSlateChanged: () => {},
        },
      ).init();
      w.live = w.slate.v2;
      const change = w.live.emitSlateChange;
      // What a host stores on a change: the whole slate, as it then is.
      w.live.emitSlateChange = function (...args: any[]) {
        w.saves.push({ type: args[0], action: args[1]?.action, json: w.live.exportJSON() });
        return change?.apply(this, args);
      };
      await w.slate.loadJSON(JSON.stringify({ ...doc, options: { ...doc.options, id: room } }));
      await w.live.whenBuilt?.();
      w.live.undoRedo.clear();
      w.live.undoRedo.forceSnapshot();
      w.said = () => {
        const { options, nodes } = JSON.parse(w.live.exportJSON());
        const solid = Object.fromEntries(
          nodes.map((n: any) => [n.options.id, Object.fromEntries(Object.entries(n.options).filter(([key]) => /^solid/.test(key)))]),
        );
        return { solid, space3d: options.space3d ?? null, words: nodes.find((n: any) => n.options.id === "words")?.options.text };
      };
    },
    { room, doc, ws: RELAY_WS },
  );
  await page.waitForFunction(() => (window as any).live.collab.isCollabConnected(), undefined, { timeout: 20_000 });
  return { context, page };
}
export const said = ({ page }: Client) => page.evaluate(() => (window as any).said());
export const plan = ({ page }: Client, ...operations: any[]) =>
  page.evaluate(async (operations) => {
    const w = window as any;
    const { applySlateOperations } = await import(/* @vite-ignore */ "/src/core/SlateOperations.ts" as string);
    await applySlateOperations(w.live, { message: "Done.", operations }, { userMessage: "change it" }).applied;
    w.live.undoRedo.forceSnapshot();
  }, operations);
export const solid = (id: string, value: any) => ({ kind: "update_nodes", target: { ids: [id] }, changes: { solid: value } });
export const step = ({ page }: Client, which: "undo" | "redo") => page.evaluate((which) => (window as any).live.undoRedo[which](), which);
export const type = ({ page }: Client, text: string) =>
  page.evaluate((text) => {
    const { live } = window as any;
    live.nodes.one("words").setText(text);
    live.broadcast("onNodeTextChanged", { id: "words", text });
    live.undoRedo.forceSnapshot();
  }, text);
export const closing = (clients: Client[]) => Promise.all(clients.map(({ context }) => context.close()));
export const newRoom = () => `solid-${Math.random().toString(36).slice(2)}`;
export const doc = async ({ page }: Client) => JSON.parse(await page.evaluate(() => (window as any).live.exportJSON()));
export const ids = async (client: Client) => (await doc(client)).nodes.map((n: any) => n.options.id).sort();
/** How many times this page handed its host something to save. */
export const saves = ({ page }: Client) => page.evaluate(() => (window as any).saves.length);
/**
 * A run an agent saved, as the app draws it on every open page: applied again, never sent to the room or saved. An older
 * page draws it with its own engine; the answer is why it could not, or "drawn".
 */
export const run = ({ page }: Client, operations: any[], older = false): Promise<string> =>
  page.evaluate(async ({ operations, older }) => {
    const w = window as any;
    const { applySlateOperations } = older
      ? (await import(/* @vite-ignore */ "/older/slateboxjs.mjs" as string)).SlateOperations
      : await import(/* @vite-ignore */ "/src/core/SlateOperations.ts" as string);
    try {
      await applySlateOperations(w.live, { message: "Done.", operations }, { userMessage: "agent", replay: true, send: false, as: "others" }).applied;
      await w.live.whenBuilt?.();
      return "drawn";
    } catch (error: any) {
      return String(error?.message ?? error);
    }
  }, { operations, older });
