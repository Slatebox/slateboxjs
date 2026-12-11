// The collab relay the live specs talk to (tests/collab-server-standalone.cjs, which playwright.config.ts starts on
// :1234 unless something already holds the port). When no relay answers there, those specs are skipped with a reason
// instead of failing as a "known base set": the run then says 0 failed / N skipped, and a new red stands out.
// SLATEBOX_REQUIRE_RELAY=1 turns a missing relay into a failure (for a run that must prove collaboration).
import { test } from "@playwright/test";

export const RELAY_WS = process.env.SLATEBOX_COLLAB_WS || "ws://localhost:1234";

const probes = new Map<string, Promise<boolean>>();

/** A y-websocket relay answers a new connection with sync step 1 (first byte 0). Anything else is not a relay. */
export function relayUp(url = RELAY_WS): Promise<boolean> {
  if (!probes.has(url)) {
    probes.set(url, new Promise<boolean>((resolve) => {
      let socket: WebSocket;
      const done = (up: boolean) => { clearTimeout(timer); try { socket?.close(); } catch {} resolve(up); };
      const timer = setTimeout(() => done(false), 3000);
      try {
        socket = new WebSocket(url.replace(/\/$/, "") + "/relay-probe-" + process.pid);
        socket.binaryType = "arraybuffer";
        socket.onmessage = (event) => done(new Uint8Array(event.data as ArrayBuffer)[0] === 0);
        socket.onerror = () => done(false);
        socket.onclose = () => done(false);
      } catch {
        done(false);
      }
    }));
  }
  return probes.get(url)!;
}

/** Call at the start of a test (or in a beforeEach) that needs the relay. */
export async function needsRelay(url = RELAY_WS): Promise<void> {
  const up = await relayUp(url);
  const why = `no collab relay answers at ${url} (tests/collab-server-standalone.cjs; playwright.config.ts starts it unless another process holds the port)`;
  if (!up && process.env.SLATEBOX_REQUIRE_RELAY) throw new Error(why + ", and SLATEBOX_REQUIRE_RELAY is set");
  test.skip(!up, why);
}
