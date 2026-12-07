/**
 * MediaNote.ts - a note that is a video (options.media), or a Gamma deck, doc or
 * page shown in place (provider "gamma"): the same poster, button and caption,
 * and pressing it opens Gamma's own embed, scrollable and clickable where it
 * sits, with an "Open in Gamma" button beside the close button.
 *
 * Following the isolated class pattern (constructor takes the node; enable,
 * disable, isEnabled, updateOptions).
 *
 * The note is drawn as its poster (the note's image fill, cropped to the note),
 * a play button, and a caption with the title and the host. That drawing is the
 * only one: the live canvas, a slate's card, a presentation's overview and an
 * export all show the same poster, play button and caption, because they are
 * ordinary SVG inside the note's group.
 *
 * Pressing play (a click or tap on the play button, Enter on the selected note,
 * a double-click, or a click anywhere on the note for a read-only viewer or a
 * presenter) puts the provider's privacy-respecting player over the poster, in
 * a sandboxed iframe. Nothing plays on its own and nothing from the video host
 * loads before play is pressed. Playing is this viewer's own: it is never saved
 * or sent to the room. The close button, Escape, or the next presentation step
 * puts the poster back.
 *
 * Nothing reaches the video host before the press, not even a preconnect (a
 * connection tells the host who is looking); the press opens the connections to
 * the player's origins alongside the player itself. After a press the
 * poster stays up with a spinner, under a still-hidden player, until the player
 * says the video shows (YouTube's state messages; another host's frame load),
 * so a press never leaves a black box while the player starts. A clip (a course's
 * lecture segment: media.end) names its times in the caption and the button, and
 * YouTube's player stops at its end.
 */
import type { Node } from "./Node";
import { type MediaValue } from "../operations/media";
/** Classes a picture of the slate keeps (overlay) or leaves out (player, close). */
export declare const MEDIA_CLASSES: Readonly<{
    overlay: "media-note-overlay";
    play: "media-note-play";
    player: "media-note-player";
    close: "media-note-close";
    open: "media-note-open";
}>;
/** The sandbox a player iframe runs in: the player's own scripts, nothing reaching the page. */
export declare const MEDIA_IFRAME_SANDBOX = "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox";
export declare const MEDIA_IFRAME_ALLOW = "autoplay; encrypted-media; picture-in-picture; fullscreen";
/**
 * How long a pressed player stays hidden under the poster: at most `cap`; `afterLoad` after its frame loads unless it
 * says it is buffering (a player that never speaks, or one waiting for a press of its own, as Safari asks, shows then).
 */
export declare const MEDIA_REVEAL_MS: Readonly<{
    cap: 8000;
    afterLoad: 2500;
}>;
/** Open the connections to a provider's player origins once per page (a preconnect sends no request). */
export declare function preconnectMedia(provider: string): void;
/** Cut text to roughly fit `width` at `fontSize` (no layout pass: the caption is plain SVG). */
export declare function fitText(text: string, width: number, fontSize: number): string;
export declare class MediaNote {
    private node;
    private enabled;
    private overlay;
    private playButton;
    private player;
    private closeButton;
    private openButton;
    private waiting;
    constructor(node: Node);
    enable(): void;
    /** Stops any playback; the poster stays drawn. */
    disable(): void;
    isEnabled(): boolean;
    /** Store a new video on the note and draw it. */
    updateOptions(media: MediaValue | null): void;
    get(): MediaValue | null;
    hasMedia(): boolean;
    isPlaying(): boolean;
    /**
     * Whether this note may play here. A host that draws a still picture of a slate
     * (a slate's card, a gallery tile, a draft, a presenter's overview) sets the
     * slate option `mediaPlayback: false`: the note shows its poster, play button
     * and caption, and pressing it does nothing (a press opens what the picture
     * stands for, as on any other note).
     */
    canPlay(): boolean;
    /** Draw (or redraw, after a resize) the poster's play button and caption. */
    render(): void;
    /** Redraw for a new size (Node.setSize calls this). */
    update(): void;
    /** Put the player over the poster and start it. Returns false when there is nothing to play. */
    play(): boolean;
    /** Take the player away and show the poster again. */
    stop(): void;
    toggle(): void;
    destroy(): void;
    /** Whether a pressed player is still hidden under the poster, starting. */
    isStarting(): boolean;
    /** A small turning ring over the poster while the player starts (still for reduced motion). */
    private spinner;
    /**
     * Keep the player hidden over the poster until it shows a picture: YouTube's own state messages (playing, paused,
     * cued, ended, or an error), else a short wait after its frame loads unless it says it is buffering, else a cap.
     * Another host's player shows on load.
     */
    private waitToShow;
    /** Where the note's box starts inside its group (the background shape's corner). */
    private origin;
    private sizePlayer;
    /**
     * "Open in Gamma": a small button left of the close button, opening the gamma's own
     * address (the stored canonical https://gamma.app/docs/... address, never one the
     * page supplies) in a new tab with no opener.
     */
    private addOpenButton;
    private removeOverlay;
    /**
     * A button on the note: a press never starts a drag of the note, and the action
     * runs on pointerup (the drag machinery captures the pointer, so no native click
     * follows), on a synthetic click, and on Enter or Space when it has focus.
     */
    private bindActivate;
}
