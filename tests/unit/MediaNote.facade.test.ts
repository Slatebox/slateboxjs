// The lite embed (2026-12-07, a course's lecture stop showed a black box for a long time): the poster shows with no
// player and no request to the video host; nothing reaches the video host before the press, not even a preconnect; a press keeps the poster up under a
// hidden player until the player says the video shows; a clip names its times and YouTube's player stops at its end.
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { MediaNote, MEDIA_CLASSES, MEDIA_REVEAL_MS } from "../../src/core/MediaNote";

const YT = "kCc8FmEb1nY";
const CLIP = { provider: "youtube", id: YT, url: `https://www.youtube.com/watch?v=${YT}`, title: "Let's build GPT", author: "Andrej Karpathy", start: 472, end: 1331 };
const POSTER = "/sbimages/media-posters/youtube/kCc8FmEb1nY.jpg";

function fakeNode(media: any = CLIP, image: string | undefined = POSTER) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  svg.appendChild(group);
  document.body.appendChild(svg);
  const node: any = { id: "v1", options: { width: 960, height: 540, media, ...(image ? { image } : {}) }, svgGroup: { node: group }, backgroundRect: { x: () => 0, y: () => 0 }, slate: { announce: vi.fn() } };
  return { node, group };
}
const press = (group: Element) => group.querySelector(`.${MEDIA_CLASSES.play}`)!.dispatchEvent(new Event("pointerup", { bubbles: true }));
const frameOf = (group: Element) => group.querySelector(`.${MEDIA_CLASSES.player} iframe`) as HTMLIFrameElement;
const say = (frame: HTMLIFrameElement, playerState: number, origin = "https://www.youtube-nocookie.com") =>
  window.dispatchEvent(new MessageEvent("message", { origin, source: frame.contentWindow, data: JSON.stringify({ event: "infoDelivery", info: { playerState } }) }));

describe("MediaNote lite embed", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
    document.head.innerHTML = "";
  });
  afterEach(() => vi.useRealTimers());

  it("shows the poster, the title and the clip's times with no player, and names the button with them", () => {
    const { node, group } = fakeNode();
    new MediaNote(node).render();
    expect(group.querySelector("iframe")).toBeNull();
    expect(document.head.querySelector("link")).toBeNull();
    const words = [...group.querySelectorAll(`.${MEDIA_CLASSES.overlay} text`)].map((t) => t.textContent);
    expect(words[0]).toBe("Let's build GPT");
    expect(words[1]).toContain("0:07:52 to 0:22:11");
    expect(group.querySelector(`.${MEDIA_CLASSES.play}`)!.getAttribute("aria-label")).toBe("Play video: Let's build GPT, 0:07:52 to 0:22:11");
  });

  it("opens no connection to the video host on hover or focus; the press preconnects once to the player's origins", () => {
    const { node, group } = fakeNode();
    new MediaNote(node).render();
    const play = group.querySelector(`.${MEDIA_CLASSES.play}`)!;
    play.dispatchEvent(new Event("pointerenter"));
    play.dispatchEvent(new Event("pointerover", { bubbles: true }));
    play.dispatchEvent(new Event("focus"));
    expect(document.head.querySelector("link")).toBeNull();
    expect(group.querySelector("iframe")).toBeNull();
    press(group);
    const links = [...document.head.querySelectorAll('link[rel="preconnect"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("https://www.youtube-nocookie.com");
    expect(new Set(links).size).toBe(links.length);
  });

  it("a press puts the official nocookie player in with autoplay and the clip's start and end", () => {
    const { node, group } = fakeNode();
    new MediaNote(node).render();
    press(group);
    const src = new URL(frameOf(group).getAttribute("src")!);
    expect(src.origin + src.pathname).toBe(`https://www.youtube-nocookie.com/embed/${YT}`);
    expect(src.searchParams.get("autoplay")).toBe("1");
    expect(src.searchParams.get("start")).toBe("472");
    expect(src.searchParams.get("end")).toBe("1331");
    expect(src.searchParams.get("enablejsapi")).toBe("1");
    expect(src.searchParams.get("origin")).toBe(location.origin);
  });

  it("keeps the poster up under a hidden player until YouTube says the video shows", () => {
    const { node, group } = fakeNode();
    const media = new MediaNote(node);
    media.render();
    press(group);
    const frame = frameOf(group);
    const box = frame.parentElement!;
    expect(box.getAttribute("style")).toContain(`url("${POSTER}")`);
    expect(box.getAttribute("style")).not.toMatch(/background:#000[;"]/);
    expect(frame.style.opacity).toBe("0");
    expect(box.querySelector(".media-note-starting")).toBeTruthy();
    expect(media.isStarting()).toBe(true);
    say(frame, 3); // buffering: still the poster
    say(frame, 1, "https://evil.example"); // another origin is not the player
    expect(frame.style.opacity).toBe("0");
    say(frame, 1); // playing
    expect(frame.style.opacity).toBe("1");
    expect(box.querySelector(".media-note-starting")).toBeNull();
    expect(media.isStarting()).toBe(false);
  });

  it("shows a player waiting for its own press (unstarted) or an error at once after load; a buffering one waits", () => {
    vi.useFakeTimers();
    const waiting = fakeNode();
    new MediaNote(waiting.node).render();
    press(waiting.group);
    const frame = frameOf(waiting.group);
    frame.dispatchEvent(new Event("load"));
    say(frame, -1);
    vi.advanceTimersByTime(MEDIA_REVEAL_MS.afterLoad + 1);
    expect(frame.style.opacity).toBe("1");

    document.body.innerHTML = "";
    const buffering = fakeNode();
    new MediaNote(buffering.node).render();
    press(buffering.group);
    const slow = frameOf(buffering.group);
    slow.dispatchEvent(new Event("load"));
    say(slow, 3);
    vi.advanceTimersByTime(MEDIA_REVEAL_MS.afterLoad + 1);
    expect(slow.style.opacity).toBe("0");
    window.dispatchEvent(new MessageEvent("message", { origin: "https://www.youtube-nocookie.com", source: slow.contentWindow, data: JSON.stringify({ event: "onError", info: 150 }) }));
    expect(slow.style.opacity).toBe("1");
  });

  it("shows a player that never speaks shortly after it loads, and any player by the cap", () => {
    vi.useFakeTimers();
    const quiet = fakeNode();
    new MediaNote(quiet.node).render();
    press(quiet.group);
    const frame = frameOf(quiet.group);
    frame.dispatchEvent(new Event("load"));
    vi.advanceTimersByTime(MEDIA_REVEAL_MS.afterLoad + 1);
    expect(frame.style.opacity).toBe("1");

    document.body.innerHTML = "";
    const slow = fakeNode();
    new MediaNote(slow.node).render();
    press(slow.group);
    const never = frameOf(slow.group);
    vi.advanceTimersByTime(MEDIA_REVEAL_MS.cap + 1);
    expect(never.style.opacity).toBe("1");
  });

  it("without a poster the box under the player is the dark card, and closing stops listening", () => {
    const { node, group } = fakeNode(CLIP, undefined);
    const media = new MediaNote(node);
    media.render();
    press(group);
    const frame = frameOf(group);
    expect(frame.parentElement!.getAttribute("style")).toContain("background:#111418");
    const off = vi.spyOn(window, "removeEventListener");
    media.stop();
    expect(off).toHaveBeenCalledWith("message", expect.any(Function));
    expect(media.isStarting()).toBe(false);
  });

  it("a poster address that could break out of the style is not used", () => {
    const { node, group } = fakeNode(CLIP, 'https://x.example/a.jpg") ; background:url("https://t.example/p');
    new MediaNote(node).render();
    press(group);
    expect(frameOf(group).parentElement!.getAttribute("style")).not.toContain("x.example");
  });

  it("a video with no clip keeps its old caption and button words", () => {
    const { node, group } = fakeNode({ provider: "youtube", id: YT, url: `https://www.youtube.com/watch?v=${YT}`, title: "Launch demo", author: "Slatebox" });
    new MediaNote(node).render();
    expect(group.querySelector(`.${MEDIA_CLASSES.play}`)!.getAttribute("aria-label")).toBe("Play Video: Launch demo (YouTube)");
    press(group);
    expect(new URL(frameOf(group).getAttribute("src")!).searchParams.has("end")).toBe(false);
  });
});
