import { describe, it, expect, vi, beforeEach } from "vitest";
import { SVG } from "@svgdotjs/svg.js";
import { Links } from "../../src/core/Links";
import { Node } from "../../src/core/Node";

/**
 * The host follows a note's link first (events.onFollowLink): a link to another slate of the same
 * app opens in place, and the engine opens nothing. The badge asks the host for its glyph, its
 * accessible name and its hit size, and Enter on it follows the link.
 */

const slateWith = (events: Record<string, unknown>) => ({
  options: { events },
  collab: { isCollabConnected: () => false, send: vi.fn() },
});

describe("Links.navigate: the host goes first", () => {
  let open: ReturnType<typeof vi.fn>;
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    open = vi.fn();
    vi.stubGlobal("open", open);
  });

  it("the host followed it: the engine opens nothing", () => {
    const onFollowLink = vi.fn(() => true);
    const node: any = { id: "n1", options: { link: { show: true, type: "url", data: "https://app.example/canvas/abc" } }, slate: slateWith({ onFollowLink }) };
    const event = { metaKey: false };
    new Links(node).navigate(event);
    expect(onFollowLink).toHaveBeenCalledWith({ show: true, type: "url", data: "https://app.example/canvas/abc" }, event, node);
    expect(open).not.toHaveBeenCalled();
  });

  it("the host passed: a web address opens in a new tab", () => {
    const onFollowLink = vi.fn(() => false);
    const node: any = { id: "n1", options: { link: { show: true, type: "url", data: "https://example.com" } }, slate: slateWith({ onFollowLink }) };
    new Links(node).navigate();
    expect(onFollowLink).toHaveBeenCalledTimes(1);
    expect(open).toHaveBeenCalledWith("https://example.com/", "_blank", "noopener");
  });

  it("opens no address that is not a page, a mail or a call", () => {
    for (const data of ["javascript:x()", " JavaScript:x()", "java\nscript:x()", "data:text/html,x", "blob:https://example.com/1", "file:///x"]) {
      const node: any = { id: "n1", options: { link: { show: true, type: "url", data } }, slate: slateWith({}) };
      new Links(node).navigate();
    }
    expect(open).not.toHaveBeenCalled();
  });

  it("no host hook, or a hook that throws: the old behavior", () => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const plain: any = { id: "n1", options: { link: { show: true, type: "url", data: "https://example.com" } }, slate: slateWith({}) };
    new Links(plain).navigate();
    const broken: any = { ...plain, slate: slateWith({ onFollowLink: () => { throw new Error("x"); } }) };
    new Links(broken).navigate();
    expect(open).toHaveBeenCalledTimes(2);
  });

  it("an engine slate link (externalSlate) reaches the host too", () => {
    const onFollowLink = vi.fn(() => true);
    const node: any = { id: "n1", options: { link: { show: true, type: "externalSlate", data: "abc123" } }, slate: slateWith({ onFollowLink }) };
    new Links(node).navigate();
    expect(onFollowLink.mock.calls[0][0]).toMatchObject({ type: "externalSlate", data: "abc123" });
  });
});

describe("the link badge", () => {
  const drawBadge = (events: Record<string, unknown>, link = { show: true, type: "url", data: "https://app.example/canvas/abc" }) => {
    const draw = SVG().addTo(document.body).size(400, 400);
    const navigate = vi.fn();
    const self: any = Object.create(Node.prototype);
    Object.assign(self, {
      options: { width: 200, height: 100, link },
      svgGroup: draw.group(),
      slate: slateWith(events),
      links: { navigate },
    });
    Node.prototype.updateLinkIndicator.call(self);
    return { badge: self.svgGroup.node.querySelector(".node-link-badge") as SVGGElement, navigate };
  };

  it("takes the host's glyph and name, is a keyboard link, and Enter follows it", () => {
    const { badge, navigate } = drawBadge({ linkGlyph: () => "⧉", linkLabel: () => "Open slate: Containers" });
    expect(badge.querySelector("text")!.textContent).toBe("⧉");
    expect(badge.getAttribute("role")).toBe("link");
    expect(badge.getAttribute("tabindex")).toBe("0");
    expect(badge.getAttribute("aria-label")).toBe("Open slate: Containers");
    badge.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(navigate).toHaveBeenCalledTimes(1);
  });

  it("falls back to ↗ and 'Open link'; the dot is at least 24 px", () => {
    const { badge } = drawBadge({ linkGlyph: () => "" });
    expect(badge.querySelector("text")!.textContent).toBe("↗");
    expect(badge.getAttribute("aria-label")).toBe("Open link");
    const r = Math.max(...Array.from(badge.querySelectorAll("circle")).map((c) => Number(c.getAttribute("r"))));
    expect(r).toBeGreaterThanOrEqual(12);
    expect(badge.querySelector(".node-link-badge-hit")).toBeNull();
  });

  it("a host on a phone asks for a 44 px target", () => {
    const { badge } = drawBadge({ linkHitRadius: () => 22 });
    const hit = badge.querySelector(".node-link-badge-hit")!;
    expect(Number(hit.getAttribute("r"))).toBe(22);
  });
});
