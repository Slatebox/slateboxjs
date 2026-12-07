// A clip of a video (a course's lecture segment): end is stored, read back and sent to YouTube's player.
import { describe, expect, it } from "vitest";
import { mediaClip, mediaEmbedUrl, readMedia, readMediaValue, MEDIA_PRECONNECT, MEDIA_FRAME_ORIGINS } from "../../src/operations";

const URL_ = "https://www.youtube.com/watch?v=kCc8FmEb1nY&t=472";

describe("media clips", () => {
  it("reads an end after the start, and refuses one at or before it", () => {
    const ok = readMediaValue({ url: URL_, end: 1331 });
    expect(ok.ok && ok.media.start).toBe(472);
    expect(ok.ok && ok.media.end).toBe(1331);
    expect(readMediaValue({ url: URL_, end: 472 }).ok).toBe(false);
    expect(readMediaValue({ url: URL_, end: 9.5 }).ok).toBe(false);
    expect(readMediaValue({ url: URL_, end: "1331" }).ok).toBe(false);
    expect(readMediaValue({ url: URL_ }).ok && (readMediaValue({ url: URL_ }) as any).media.end).toBeUndefined();
  });

  it("YouTube's player gets start and end; a page origin turns on its state messages", () => {
    const src = new URL(mediaEmbedUrl({ provider: "youtube", id: "kCc8FmEb1nY", start: 472, end: 1331 }, { play: true, origin: "https://app.slatebox.com" })!);
    expect(src.host).toBe("www.youtube-nocookie.com");
    expect(src.searchParams.get("start")).toBe("472");
    expect(src.searchParams.get("end")).toBe("1331");
    expect(src.searchParams.get("enablejsapi")).toBe("1");
    expect(src.searchParams.get("origin")).toBe("https://app.slatebox.com");
    const bad = new URL(mediaEmbedUrl({ provider: "youtube", id: "kCc8FmEb1nY" }, { origin: "javascript:alert(1)" })!);
    expect(bad.searchParams.has("origin")).toBe(false);
    expect(bad.searchParams.has("end")).toBe(false);
  });

  it("names the clip's times, reads the end back, and preconnects only to the player's own origins", () => {
    expect(mediaClip({ start: 472, end: 1331 })).toBe("0:07:52 to 0:22:11");
    expect(mediaClip({ end: 90 })).toBe("0:00:00 to 0:01:30");
    expect(mediaClip({ start: 5 })).toBeUndefined();
    expect(readMedia({ media: { provider: "youtube", url: URL_, start: 472, end: 1331 } })!.end).toBe(1331);
    for (const origin of MEDIA_PRECONNECT.youtube) expect(origin).toMatch(/^https:\/\/[a-z0-9.-]+$/);
    expect(MEDIA_PRECONNECT.youtube[0]).toBe(MEDIA_FRAME_ORIGINS[0]);
  });
});
