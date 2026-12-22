/** A SolidEngine over the worker beside this file: each call is a message, each answer comes back by its number. */
import type { SolidEngine } from "../../../src/solid/types";
import { SolidRefusal } from "../../../src/solid/refusal";

export interface WorkerEngine extends SolidEngine { builds: number; ms: number[]; kernels: number }

export function createWorkerEngine({ built = false } = {}): WorkerEngine {
  // Two spellings, because Vite reads them from the source: a worker's address has to be written out.
  const worker = built ? new Worker(new URL("./worker.ts?built", import.meta.url), { type: "module" }) : new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
  const waiting = new Map<number, { done(answer: any): void; failed(error: Error): void }>(), queue: any[] = [];
  let ids = 0, ready = false;
  worker.onmessage = ({ data }) => {
    if (data.ready) { ready = true; for (const each of queue.splice(0)) worker.postMessage(each); return; }
    const call = waiting.get(data.id)!;
    waiting.delete(data.id);
    if (data.ms !== undefined) { engine.ms.push(data.ms); engine.kernels = data.kernels; }
    if (!data.error) call.done(data.answer);
    else call.failed(data.error.name === "SolidRefusal" ? new SolidRefusal(data.error.issues) : new Error(data.error.message));
  };
  worker.onerror = (event) => { const error = new Error(event.message || "The 3D worker did not start."); for (const call of waiting.values()) call.failed(error); waiting.clear(); };
  const ask = (op: string) => (request: any) => new Promise<any>((done, failed) => {
    const message = { id: ++ids, op, request: JSON.parse(JSON.stringify(request)) };
    waiting.set(message.id, { done, failed });
    if (ready) worker.postMessage(message); else queue.push(message);
  });
  const build = ask("build");
  const engine: WorkerEngine = {
    builds: 0, ms: [], kernels: 0,
    build: async (request) => { const answer = await build(request); engine.builds++; return answer; },
    check: ask("check"), write: ask("write"), picture: ask("picture"),
    destroy() { worker.terminate(); },
  };
  return engine;
}
