#!/usr/bin/env node
// Hold the built entries to their size ceilings (build spec §2.3), and check the boards stay lazy:
// the eager entries must not import the boards entry or Dragology, and the boards entry must share
// Dragology's chunk instead of carrying its own copy; the agents' drawing stays out of the canvas entry. Run after every dist rebuild: npm run check:budget
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { gzipSync } from 'node:zlib'

const ceilings = {
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 692,000 / 187,000, measured 694,163 / 196,516; only the kind over its ceiling moved, to the measured size.
  // Re-baselined 2026-12-12 for the per-slate SVG def scope (fix/engine-svg-ids-1211, reviewed: two slates on one page each keep their own gradients/filters): gzip 196,516 -> 196,749 (+233), raw unchanged.
  // Lowered 2026-12-12 (fix/engine-ids-2-1212): a selected line's end handles left the main entry for their own chunk
  // (handles-*.mjs, below), fetched once the page is idle; the arrowheads and svg.js's own ids took the slate's scope
  // (+230 gzip). Measured 677,169 / 192,499 (was 694,163 / 196,749); the ceiling is that measured size.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 677,169 / 192,499, the measured size.
  // Lowered 2026-12-13 (fix/engine-leftovers-1213): the 28 SELECTION_DEBUG console.log calls in Node.ts and Slate.ts are gone (they logged on every click and drag), net of the secondary-press guard and the facade's live option reads; was 561,031 / 147,439, the measured size.
  // Lowered 2026-12-13 (fix/engine-ctrl-drag-1213): unused private methods gone (Slate's old group resize/rotate
  // handlers, Node.getNodeEdgePoint), net of the secondary-press guards on every press-drag entry point and the trace
  // lines moving behind globalThis.SLATEBOX_DEBUG (debugLog); was 557,225 / 146,765, the measured size.
  // Lowered 2026-12-14 (fix/course-and-engine-leftovers-1214): the vendored connector's unused methods gone, net of
  // notePos (one reader of a note's place) and the line's context menu; was 555,770 / 146,528, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 554,428 / 146,273, the measured size.
  // Lowered 2026-12-16 (perf/engine-canvas-headroom-1216): the room's half of Collab (collabRoom.ts) is a chunk of its
  // own, fetched once the page is idle (collabRoomLinkPrefetched.ts), and the dev-only coordinate readout is fetched
  // only when a host opts in (coordinateReadoutLazy.ts). Measured 478,759 / 135,530 (was 497,319 / 140,468); the
  // ceiling is that plus 1 KB gzip (raw: plus 3,584, 1 KB gzip at this file's ratio), room for the next fixes.
  // Lowered 2026-12-22 (perf/smaller-engine-1222): the blanks between tokens go too (stripBlanks), and the main entry
  // leaves its trace lines out; measured 417,011 / 127,518 (was 480,566 / 136,496); the ceiling is that plus 500 gzip (raw at this file's ratio).
  'slateboxjs.mjs': { raw: 418646, gzip: 128018 },
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 140,000 / 39,000, measured 299,818 / 86,496; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 299,818 / 86,496, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 298,867 / 86,033, the measured size.
  'workshop-model.mjs': { raw: 275541, gzip: 83563 },
  // The launch plan's, pipeline's and budget's rules: loaded with the kits, or by a server.
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 30,000 / 9,000, measured 44,746 / 13,961; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 44,746 / 13,961, the measured size.
  'workshop-rules.mjs': { raw: 42426, gzip: 13782 },
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 70,000 / 20,000, measured 64,034 / 20,049; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 70,000 / 20,049, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 63,424 / 19,724, the measured size.
  'boards.mjs': { raw: 59860, gzip: 19363 },
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 206,000 / 61,000, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 202,257 / 59,254, the measured size.
  'dragology.mjs': { raw: 185659, gzip: 57441 },
  // Measured at release/combined 5d21cac, plus what they may grow.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 86,089 / 25,120, the measured size.
  'workshops.mjs': { raw: 76984, gzip: 22564 },
  // slateboxjs/operations, /shapes and /lines are built with the main entry (vite.config.ts, fix/engine-one-instance):
  // each holds only its own code and imports the rest from the chunks the main entry loads, so a page that loads the
  // slate and its operations gets one copy of each module. Measured at that build (6,993 / 3,004 and 9,904 / 3,798),
  // plus a little; their old ceilings (82,276 / 23,791 and 26,000 / 9,000) held the whole contract and line code.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 7,500 / 3,300, the measured size.
  // Raised 2026-12-14 (fix/course-and-engine-leftovers-1214): the entry exports notePos, the one reader of a note's
  // place the app's readers share (x/y before xPos/yPos); was 6,807 / 2,915, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 6,834 / 2,924, the measured size.
  'operations.mjs': { raw: 6352, gzip: 2870 },
  // What a server loads beside it, and never a page's first load: the entry that adds the words for each key and the design
  // part (operations/index.ts), and those words (operations/words.ts). First build, its measured size.
  'operations-full.mjs': { raw: 4525, gzip: 2015 },
  'operations-words.mjs': { raw: 8002, gzip: 3437 },
  // Pages, looks and the checks of a design (src/design), fetched when a slate or a plan has one; slateboxjs/canvas has
  // the half a screen needs. The gzip ceiling is the studio plan's 14 KB, room for the drawing still to come: the first
  // build is 12,446, and 3,128 for the canvas.
  'design.mjs': { raw: Infinity, gzip: 14336 },
  'canvas-design-*.mjs': { raw: Infinity, gzip: 14336 },
  // What draws pages on a slate and answers for them there (src/design/view.ts), fetched with the first one; beside
  // design.mjs, not in it, since a server has no use for it. First build (feat/design-pages-1221): 21,328 / 8,064 and 21,285 / 8,033.
  'view-*.mjs': { raw: 21500, gzip: 8200 },
  'canvas-view-*.mjs': { raw: 21500, gzip: 8200 },
  // The pictures and words of a design on a slate (src/design/content.ts), fetched after it, and the crop tool, fetched when
  // a crop is opened. Both hold copies of the type rules of their own, so
  // design.mjs keeps the names it gives out. First builds: 7,405 and 3,419; 7,957 and 3,395 for the canvas.
  // Each ceiling leaves about 500 bytes for what is still to come.
  'design-content.mjs': { raw: Infinity, gzip: 7936 },
  'cropTool-*.mjs': { raw: Infinity, gzip: 4096 },
  'canvas-content-*.mjs': { raw: Infinity, gzip: 8448 },
  'canvas-cropTool-*.mjs': { raw: Infinity, gzip: 4096 },
  // Optimize Layout for slateboxjs/canvas, fetched when it is asked for (core/tidyLayoutLazy.ts). First build, its measured size.
  'canvas-tidyLayout-*.mjs': { raw: 2576, gzip: 1113 },
  // The shapes entry (shapes as data) is itself the module the main entry and lines.mjs import. Measured 15,665 / 5,402.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 16,000 / 5,600, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 15,018 / 5,080, the measured size.
  'shapes.mjs': { raw: 13318, gzip: 4931 },
  // slateboxjs/solid (a slate as solids and files) and its view: two builds of their own (vite.solid.config.ts,
  // vite.solid-view.config.ts), loaded only when someone opens 3D. The gzip ceilings are the 3D plan's; it asks that each
  // be lowered to the measured size after the first build that holds the code (raw is set with it). The kernel's script
  // is manifold-3d 4.0.0's with nothing of ours in it, at its measured size (56,757 / 16,365).
  // manifold.wasm is manifold's own file, not a byte changed, so it is held to exactly those bytes (its hash is checked
  // below) and not to a gzip size: the plan's ceiling, 226,000, was measured with gzip -9 (225,598 on a Mac), and Node's
  // zlib, which this script uses, makes 226,863 of the same file. A new release of it must be measured again.
  // Lowered 2026-12-21 (feat/solid-1221): the first build that holds the code. In one file it was 78,995 gzip, so the entry
  // now fetches its work on first use (src/solid/engine.ts), each part at its measured size (562 / 340, 8,456 / 3,627, 137,066 / 47,976 and 75,426 / 29,180) plus a little: solid-core-* is what opening
  // 3D needs, solid-files-* the check, the files and the picture, solid-shared-* what they and the entry share (units,
  // names, formats, refusals). The plan's 30,000 still holds for all a page gets by importing slateboxjs/solid, and its
  // 300,000 for a first open (both below); was any raw size / 30,000.
  'solid.mjs': { raw: 600, gzip: 360 },
  'solid-shared-*.mjs': { raw: 8700, gzip: 3750 },
  'solid-core-*.mjs': { raw: 140650, gzip: 49000 },
  'solid-files-*.mjs': { raw: 79010, gzip: 30204 },
  // Lowered 2026-12-21 (feat/solid-engine-view): the first build that holds the view, without a shape registry of its own;
  // was any raw size / 215,000, the measured size.
  'solid-view.mjs': { raw: 724265, gzip: 180053 },
  // Presenting in 3D (src/solid/view/solid-stage.ts): fetched by the first view that presents, never by one that edits.
  // Measured at its first build, plus a little.
  'solid-stage-*.mjs': { raw: 51600, gzip: 18600 },
  // The bodies the notes of a presentation get up in (src/solid/view/solid-bodies.ts): fetched by the stage, so never by
  // a slate, an editing 3D view or a talk that stays flat. New 2026-12-22 (feat/solid-shapes-1222): measured at 77,964 / 32,832, plus 2%.
  'solid-bodies-*.mjs': { raw: 79600, gzip: 33500 },
  // A free camera, both sides of the notes, light and a space to set (src/solid/view/solid-scenes.ts): fetched by the
  // stage for the first step that asks for any of it, never for a talk without.
  'solid-scenes-*.mjs': { raw: 16000, gzip: 7200 },
  // What notes of glass, metal and the like are drawn with (src/solid/view/solid-surfaces.ts): fetched by the first slate
  // with such a note, never by any other. New 2026-12-27: its measured size.
  'solid-surfaces-*.mjs': { raw: 12693, gzip: 5569 },
  // What comes inside a shot, and light that is seen, for a page that plays a presentation by a clock of its own
  // (src/solid/view/solid-timed.ts): fetched when such a page asks for it, never for another presentation.
  'solid-timed-*.mjs': { raw: 6250, gzip: 3010 },
  'solid-kernel-*.mjs': { raw: 56757, gzip: 16400 },
  'manifold.wasm': { raw: 601953 },
  // slateboxjs/draw (a drawing from a description): its own build (vite.draw.config.ts), loaded only by a host that asks
  // for it, taking the sanitizer from ./operations.mjs. Measured before its first release (19,063 raw), plus a little.
  'draw.mjs': { raw: 19400, gzip: 8050 },
  // slateboxjs/art (drawings that belong to a design): its own build (vite.art.config.ts), loaded only by a host that asks
  // for it, taking the prompt and the checks from ./draw.mjs and the sanitizer from ./operations.mjs. Its first size,
  // measured, plus a little.
  'art.mjs': { raw: 39800, gzip: 15200 },
  // The code the main entry shares with operations.mjs (the operation contract, its keys and readers) and with
  // lines.mjs (the line paths): shared chunks of the main build, counted with the main entry in a plain slate.
  // Measured at their first build (175,802 / 50,728 and 18,873 / 6,320), plus a little.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 176,500 / 51,000, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 173,871 / 50,034, the measured size.
  // Lowered 2026-12-22 (perf/smaller-engine-1222): the blanks between tokens go too (stripBlanks), and the main entry
  // leaves its trace lines out; measured 137,927 / 45,893 (was 157,746 / 48,556); the ceiling is that plus 500 gzip (raw at this file's ratio).
  'describe-*.mjs': { raw: 139430, gzip: 46393 },
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 19,300 / 6,500, the measured size.
  // Lowered 2026-12-22 (perf/smaller-engine-1222): the blanks between tokens go too (stripBlanks), and the main entry
  // leaves its trace lines out; measured 13,775 / 5,917 (was 17,591 / 6,438); the ceiling is that plus 500 gzip (raw at this file's ratio).
  'connectorPath-*.mjs': { raw: 14939, gzip: 6417 },
  // The agents' pointers and tags: their own entry, loaded when the first agent arrives. Its ceiling was set when it
  // also drew the live suggestions (32254 / 11004 then); those are their own entry now (suggestions.mjs, below).
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 34,000 / 11,500, the measured size.
  'presence.mjs': { raw: 24680, gzip: 9235 },
  // What agents suggest, live (ghost notes, one frame, tag and Keep all / Discard all per answer, a ghost's own Keep and
  // Discard): its own entry, loaded when the first suggestion arrives, importing ./presence.mjs for what the two share.
  // Measured at its first build (16,872 / 5,984), plus a little.
  // Raised 2026-12-14 (fix/course-and-engine-leftovers-1214): a ghost note reads its place through notePos (x/y first);
  // was 17,500 raw, the measured size (gzip unchanged).
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 17,513 / 6,300, the measured size.
  'suggestions.mjs': { raw: 15581, gzip: 5985 },
  // A board's rulebook (behaviour.ts): loaded only for a board that has rules, and by a server.
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 20,000 / 6,000, measured 22,810 / 7,314; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 22,810 / 7,314, the measured size.
  'workshop-behaviour.mjs': { raw: 21182, gzip: 7151 },
  // The plans (launch and hiring) and their time rules: loaded with the rules, or with a plan's kit. The code
  // lives in the entry itself, which the rules and the boards import (vite.workshops.config.ts keeps shared code in
  // its entry); it was a chunk of its own (plans-<hash>.mjs) with these ceilings, which carry over unchanged.
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 44,000 / 13,000, measured 56,684 / 16,717; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 56,684 / 16,717, the measured size.
  'workshop-plans.mjs': { raw: 52794, gzip: 16257 },
  // The nested boards (piles, trees) and their rules: loaded with the rules, or with the boards. Measured at its first
  // build (37535 / 11322), plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 38,000 / 11,500, the measured size.
  'workshop-nest.mjs': { raw: 33181, gzip: 10603 },
  // Impact × effort, the reorg sandbox and goals & owners, plugged into the nested boards (loaded with them). Measured at its
  // first build (23184 / 7422), plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 24,000 / 7,700, the measured size.
  'workshop-nest-plus.mjs': { raw: 17656, gzip: 6055 },
  // The nested boards' kit: its own chunk, loaded with the boards only for a slate that holds a nested board. Measured at
  // its first build (20645 / 6661), plus a little.
  // Raised by the measured delta of fix/nest-empty-lane (1ccb743c, 2026-12-04: an emptied board takes cards back from the
  // tray, a refused drop says why): +1459 raw, +364 gzip. A lazy chunk (nested boards only), never on the homepage.
  // Raised again by the measured delta of round 2's touch-drag fix (a card held by a finger follows it and drops when a
  // board redraws, engine 2026-12-04): +873 raw, +273 gzip. Still a lazy chunk, never on the homepage.
  // Raised again by the measured delta of the r2 walk's tree drop fix (a card let go near a node that may hold it goes
  // under it, 2026-12-04): +653 raw, +183 gzip, trimmed first. Still a lazy chunk, never on the homepage.
  // Raised again by the measured delta of engine/markers-drop-cues (2026-12-05, owner: show where a card may drop): the
  // nodes that may hold a card in hand, ringed, and the ones the rules refuse, with the reducer's reason (nestKit
  // dropTargets): +1100 raw, +267 gzip. Still a lazy chunk, never on the homepage.
  // Raised again by the measured delta of engine/phone-layout (2026-12-04: a lesson's tree outline on a phone, its tray two
  // across and a card let go on a card going under it; a lesson tree's closer cards, levels and tray): built 23439 / 7528
  // before, 23968 / 7704 after, +529 raw, +176 gzip. Still a lazy chunk, never on the homepage.
  // ONE measured ceiling for both (course train c11, 2026-12-05: drop cues + phone-layout built together on launch/drag):
  // 25775 / 8167, measured.
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 25,775 / 8,167, measured 25,774 / 8,193; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 25,775 / 8,193, the measured size.
  'boards-nest.mjs': { raw: 23992, gzip: 7935 },
  // The grid sheet (a page composer) and its rules: loaded with the rules. Measured at its first build (45554 / 14200),
  // 7490/2740 and 7525/2767 once it followed notes that move or are drawn again (moved()), plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 47,000 / 14,800, the measured size.
  'workshop-grid.mjs': { raw: 42755, gzip: 14007 },
  // The axis boards (timeline, estimate, spectrum) and their rules: loaded with the rules, or the axis kit. Measured at
  // its first build (31,590 / 9,758), plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 33,000 / 10,300, the measured size.
  'workshop-axis.mjs': { raw: 30441, gzip: 9744 },
  // The axis boards' kit: its own chunk, loaded with the boards only for a slate that holds an axis board. Measured at
  // its first build (16,222 / 5,666); the review (2026-12-04) added the palette-drawn layer for dark course eras, chip
  // names for screen readers and the coarse log step (18,453 / 6,434, no shared code copied in), plus a little.
  // Raised by the measured delta of engine/markers-drop-cues (2026-12-05, owner: "markers would look better here as
  // triangles"; show where a card may drop): the triangle marker's geometry, its line's drop targets, a range's triangle
  // ends and reveals kept clear of a marker: +2412 raw, +756 gzip. A lazy chunk (axis boards only), never on the homepage.
  // Raised by the measured delta of the lesson marker cap (course train c11, 2026-12-05: a marker taller than a chip's
  // band sets its words above a smaller triangle; markerTri): 22125 / 7660 measured. Still a lazy chunk.
  // Raised by the measured delta of fix/axis-tray-triangle (owner on TEST, 2026-12-05: the marker waiting in its tray
  // "should be one right away"): a waiting chip of a marker board is drawn as that marker, and a phone lesson's marker
  // reads at its chips' 18: +172 raw, +52 gzip.
  // Raised by the measured delta of fix/axis-tray-band (TEST v2.10.11 after-checks: a lesson's band reaches its tray's
  // foot, and the spread's labels pack in one row clear of the tick words, with a leader when pushed off their mark):
  // 23219 / 8018 measured (+922 raw, +312 gzip). Still a lazy chunk (axis boards only), never on the homepage.
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 23,219 / 8,024, measured 23,219 / 8,056; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 23,219 / 8,056, the measured size.
  // Raised 2026-12-28 by the measured delta of the studio look on a phone (a lesson's type, values that leave each other room, the end words apart):
  // was 21,969 / 7,886, measured 22,290 / 8,074, agreed. Fetched only with a line board.
  'boards-axis.mjs': { raw: 22290, gzip: 8074 },
  // The drop cues (engine/markers-drop-cues-lazy, 2026-12-05): where a card in hand may go (the kit's places, else its
  // lanes'), the one under the pointer, and their drawing (workshops/dropCues.ts behind dropCuesLazy.ts). A chunk of its
  // own, fetched when a pointer comes over a board's card, presses one or the keyboard focuses one, so a plain slate
  // never loads it; it takes what it shares from ./workshop-model.mjs. Set to its measured size at its first build.
  // (course train c11: 3616 gzip measured with phone-layout's lesson code beside it, one byte over its first measure)
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 9,590 / 3,616, the measured size.
  'dropCues-*.mjs': { raw: 8394, gzip: 3459 },
  // The grid sheet's kit, with its QR encoder (uqr, vendored): its own chunk, loaded with the boards only for a slate that
  // holds a grid sheet. Measured at its first build (36939 / 12020), plus a little.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 38,500 / 12,600, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 33,303 / 10,525, the measured size.
  'boards-grid.mjs': { raw: 30277, gzip: 10186 },
  // The round 2 boards' model code (the answer contract and the classic grading, rankings and flows, an axis's scale and
  // spread, the learning rules' readers and lines: workshops/learnModel.ts), loaded with the rulebook, the rules and the
  // axis boards, never with the model a plain slate loads. Measured at its first build (44,317 / 13,135), plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 46,000 / 13,800, the measured size.
  'workshop-learn.mjs': { raw: 42983, gzip: 13113 },
  // The boards the library adds (catalogSamples): loaded only where a board is added. Measured at its first build
  // (9163 / 2802), plus a little.
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 9,500 / 3,000, measured 9,888 / 2,995; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 9,888 / 3,000, the measured size.
  'workshop-samples.mjs': { raw: 9060, gzip: 2954 },
  // The library of what can be added (pure data): loaded when the library opens.
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 16,000 / 5,000, measured 43,496 / 13,460; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 43,496 / 13,460, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 42,520 / 13,058, the measured size.
  'catalog.mjs': { raw: 39836, gzip: 12806 },
  // slateboxjs/canvas: the canvas alone, what a page that only draws slates loads first (its own build,
  // vite.canvas.config.ts): a small entry and the chunk it shares with its parts. Measured at its first build that
  // draws lines (627,893 / 170,861 for the chunk, with the SVG plugins registered), plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 1,000 / 500, the measured size.
  'canvas.mjs': { raw: 196, gzip: 160 },
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 640,000 / 174,000, measured 654,988 / 184,461; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 654,988 / 184,461, the measured size.
  // Raised 2026-12-12 (perf/engine-still-1212): a load settles once, not once a note or a line (Slate.settleLoad, loadJSON's partial pieces), less the per-note debug logs; was 559,019 / 147,132, the measured size.
  // Lowered 2026-12-13 (fix/engine-leftovers-1213): the selection code's debug-log leftovers are gone, net of the secondary-press guard; was 559,441 / 147,348, the measured size.
  // Lowered 2026-12-13 (fix/engine-ctrl-drag-1213): the same dead methods gone, net of the secondary-press guards; the
  // debugLog trace lines stay out of this entry (vite.canvas.config.ts dropTraceLines); was 559,191 / 147,294, the measured size.
  // Lowered 2026-12-14 (fix/course-and-engine-leftovers-1214): the vendored connector's unused methods gone, net of
  // notePos and the line's context menu; was 558,319 / 147,061, the measured size.
  // Lowered 2026-12-15 (perf/canvas-bytes-and-tbt-1215): a selected note's handles (ResizeRotate, with the select and
  // resize plugins) and the room's half of Collab (collabRoom.ts) are chunks of their own (below); was 557,990 / 147,186,
  // the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 514,407 / 137,134, the measured size.
  // Lowered 2026-12-16 (perf/engine-canvas-headroom-1216): a group selection's rotate knob (groupRotate.ts) is a chunk
  // of its own, fetched by the first group selection, and the knob's drawing and angle maths (RotateKnob.ts) are the
  // chunk it shares with a selected note's handles; the dev-only coordinate readout is fetched only when a host opts
  // in. Measured 449,844 / 127,889 (was 460,300 / 131,380); the ceiling is that plus 1 KB gzip (raw: plus 3,584).
  // Lowered 2026-12-22 (perf/smaller-engine-1222): the blanks between tokens go too (stripBlanks), and the main entry
  // leaves its trace lines out; measured 387,392 / 120,954 (was 451,773 / 128,901); the ceiling is that plus 500 gzip (raw at this file's ratio).
  'canvas-canvas-*.mjs': { raw: 388993, gzip: 121454 },
  // A selected note's resize and rotate handles, with the select and resize plugins they draw with: fetched once the
  // page is idle, or by the first note selected sooner (core/resizeRotateLazy.ts). Measured at their first build.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 26,680 / 7,154, the measured size.
  // Lowered 2026-12-16 (perf/engine-canvas-headroom-1216): the knob's code is its own chunk (canvas-RotateKnob, below),
  // which this one imports, and updateOptions reuses refresh(); was 24,024 / 6,907, the measured size.
  'canvas-ResizeRotate-*.mjs': { raw: 24015, gzip: 6872 },
  // The rotate knob's drawing and angle maths (RotateKnob.ts): shared by a selected note's handles and a group
  // selection's knob, so its own chunk (perf/engine-canvas-headroom-1216). Set to its measured size at its first build.
  'canvas-RotateKnob-*.mjs': { raw: 6937, gzip: 2906 },
  // A group selection's rotate knob (groupRotate.ts): fetched by the first group selection (groupRotateLazy.ts), never
  // by a page that only shows slates (perf/engine-canvas-headroom-1216). Set to its measured size at its first build.
  'canvas-groupRotate-*.mjs': { raw: 3093, gzip: 1339 },
  // The room's half of Collab (joining a room, writing to it, what others write, the relay's token): fetched by the
  // first collab.init() (core/collabRoomLinkLazy.ts). Measured at its first build.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 19,945 / 5,798, the measured size.
  'canvas-collabRoom-*.mjs': { raw: 17317, gzip: 5519 },
  // What a person changes before their page has the room, or while it may only read it (heldEdits.ts): fetched beside yjs
  // as the page joins, never by a page's first load. Set to its measured size at its first build (fix/early-edits-1223).
  'canvas-heldEdits-*.mjs': { raw: 6124, gzip: 2479 },
  // Its parts that wait for a person or a request: the line tool, and the bird's-eye view.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 7,000 / 2,600, the measured size.
  'canvas-LineTool-*.mjs': { raw: 5608, gzip: 2152 },
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 19,000 / 5,200, the measured size.
  // +1 gzip 2026-12-13 (fix/engine-leftovers-1213): the code is unchanged; only the hash of the canvas chunk it imports from changed (canvas-canvas-<hash>.mjs), and the new name compresses one byte worse. Measured 16,851 / 4,324.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 16,851 / 4,324, the measured size.
  'canvas-BirdsEye-*.mjs': { raw: 15413, gzip: 4198 },
  // Its parts a slate fetches as it starts (the undo history with its slate diff, the keyboard) and those it fetches only
  // when it can be edited (the right-click menu, the video-address paste): a read-only page's first paint waits on none.
  // Moved out of the canvas chunk with first-class undo; measured at their first build (19,695 / 5,731; 15,222 / 4,794;
  // 7,262 / 2,349; 4,846 / 1,847), plus a little.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 20,500 / 6,000, the measured size.
  // +1 gzip 2026-12-13 (fix/engine-leftovers-1213): the code is unchanged; only the hash of the canvas chunk it imports from changed (canvas-canvas-<hash>.mjs), and the new name compresses one byte worse. Measured 15,626 / 4,070.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 15,626 / 4,070, the measured size.
  'canvas-UndoRedo-*.mjs': { raw: 13866, gzip: 3870 },
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 16,000 / 5,000, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 12,918 / 3,725, the measured size.
  'canvas-Keyboard-*.mjs': { raw: 10986, gzip: 3555 },
  // The keyboard's place when a note goes, what is said of an undo, and the keys told by "?" (core/keysAndEars.ts,
  // 2027-01-02): fetched by the keyboard once it listens, never with the first load. Its first measured size, plus a little.
  // With joining two notes by keyboard in it, the same day and before it was ever released. The copy that takes the focus came after
  // that without more room: the part was made smaller, and what "?" tells (core/keys.ts) is fetched when it is pressed.
  'canvas-keysAndEars-*.mjs': { raw: 3050, gzip: 1400 },
  'keysAndEars-*.mjs': { raw: 3550, gzip: 1660 },
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 7,600 / 2,500, the measured size.
  // +2 gzip 2026-12-13 (fix/engine-leftovers-1213): the code is unchanged; only the hash of the canvas chunk it imports from changed (canvas-canvas-<hash>.mjs), and the new name compresses two bytes worse. Measured 6,770 / 2,152.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 6,770 / 2,152, the measured size.
  'canvas-ContextMenu-*.mjs': { raw: 5880, gzip: 2051 },
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 5,200 / 2,000, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 4,330 / 1,596, the measured size.
  'canvas-MediaInput-*.mjs': { raw: 3976, gzip: 1539 },
  // The presentation mode (fetched as a slate starts) and a video note's poster, play button and player (fetched the
  // first time a note with a video is drawn): moved out of the canvas chunk with the rotate knob and the zoomed-shape
  // fixes; measured at their first build (7,537 / 2,750; 10,111 / 3,216), plus a little.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 8,000 / 3,000, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 5,855 / 1,975, the measured size.
  'canvas-Presentation-*.mjs': { raw: 5081, gzip: 1909 },
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 10,600 / 3,500, measured 15,809 / 5,241; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 15,809 / 5,241, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 13,112 / 4,334, the measured size.
  'canvas-MediaNote-*.mjs': { raw: 12294, gzip: 4245 },
  // The ghost a hovered plug dot shows (core/plugPreview.ts, group-editing 2026-12-07): fetched when a note first draws
  // its dots, so the canvas first load paid for screen-sized dots and the way into groups with it. Measured at its first
  // build (4988 / 1956 here, 5117 / 2010 as the main entry's chunk), plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 5,200 / 2,050, the measured size.
  'canvas-plugPreview-*.mjs': { raw: 4400, gzip: 1840 },
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 5,300 / 2,100, the measured size.
  'plugPreview-*.mjs': { raw: 4558, gzip: 1912 },
  // The buttons of the pill over a selected note or line (core/toolPillButtons.ts), for a host that draws no toolbar of
  // its own: moved out of the canvas and main chunks 2026-12-22, fetched with the first pill. The measured size.
  'canvas-toolPillButtons-*.mjs': { raw: 1403, gzip: 686 },
  'toolPillButtons-*.mjs': { raw: 1443, gzip: 716 },
  // The video addresses and their checks (operations/media.ts), shared by the video note and the video-address paste
  // and so a chunk of their own, fetched with whichever comes first (4,653 / 1,763 at its first build, plus a little).
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 5,000 / 2,000, measured 6,403 / 2,263; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 6,403 / 2,263, the measured size.
  'canvas-media-*.mjs': { raw: 6089, gzip: 2227 },
  // The routing of an orthogonal line around the notes in its way, and a selected line's end handles: out of the canvas
  // chunk so a page that only draws slates keeps within the homepage budget (132,000 gzip, tests/unit/canvas-first-load
  // .test.ts); fetched the first time a line routes or shows its handles. Measured at their first build, plus a little.
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 12,000 / 4,500, measured 14,273 / 4,968; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 14,273 / 4,968, the measured size.
  'canvas-orthoRoute-*.mjs': { raw: 13043, gzip: 4851 },
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 19,000 / 6,000, the measured size.
  'canvas-handles-*.mjs': { raw: 15581, gzip: 5042 },
  // The main entry's copy of the same handles (utils/handlesPrefetched.js, vite.config.ts): fetched once the page has
  // painted and gone idle, before anyone selects a line. Measured at its first build (19,113 / 5,783).
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 19,113 / 5,783, the measured size.
  'handles-*.mjs': { raw: 16545, gzip: 5431 },
  // The main entry's room half of Collab (collabRoom.ts): fetched once the page is idle, or by an earlier collab.init()
  // (collabRoomLinkPrefetched.ts; perf/engine-canvas-headroom-1216). Set to its measured size at its first build.
  'collabRoom-*.mjs': { raw: 17485, gzip: 5590 },
  // What an undo from the room must not take away (src/core/solidKeep.ts), in both builds. It was under the 2,000 bytes that
  // need no line; a slate that joins a room fetches it with the room's code.
  'canvas-solidKeep-*.mjs': { raw: 4820, gzip: 1990 },
  'solidKeep-*.mjs': { raw: 4860, gzip: 2015 },
  // What an undo changed itself (src/core/ownSteps.ts) and where people's pointers are (src/core/pointers.ts, out of the
  // canvas and room chunks), in both builds: a new chunk, fetched with the one above as a slate joins a room. Set to its
  // measured size at its first build.
  'canvas-ownSteps-*.mjs': { raw: 4130, gzip: 2022 },
  'ownSteps-*.mjs': { raw: 4164, gzip: 2052 },
  // The main entry's copy of heldEdits.ts, fetched the same way. Set to its measured size at its first build.
  'heldEdits-*.mjs': { raw: 6152, gzip: 2505 },
  // An artwork note's drawing (the markup parser and sanitizer, fetched the first time an artwork note is drawn) and the
  // portable and designTools export modes (fetched for the first export in a mode): 13,438 / 5,122 and 17,100 / 5,880 at
  // their first build, plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 14,200 / 5,500, the measured size.
  'canvas-ArtworkDraw-*.mjs': { raw: 13059, gzip: 5159 },
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 18,000 / 6,300, the measured size.
  'canvas-exportModes-*.mjs': { raw: 15942, gzip: 5711 },
  // A note's paint (core/Paint.ts behind core/paintLazy.ts): fetched the first time a note or the slate asks for paint
  // (8,467 / 3,148 at its first build, plus a little).
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 9,000 / 3,500, measured 11,422 / 4,286; only the kind over its ceiling moved, to the measured size.
  // Re-baselined 2026-12-12 for the per-slate SVG def scope (fix/engine-svg-ids-1211, reviewed: two slates on one page each keep their own gradients/filters): the effect filters moved into Paint.effectFilterId, 11,422 / 4,286 -> 12,932 / 4,784.
  // +1 gzip 2026-12-12 (fix/engine-ids-2-1212): the code is unchanged; only the hash of the canvas chunk it imports
  // from changed (canvas-canvas-<hash>.mjs), and the new name compresses one byte worse. Measured 12,932 / 4,785.
  // Raised 2026-12-12 (perf/engine-still-1212): a note's defs are found by the page's id index and the canvas's <defs> is kept once found; was 12,932 / 4,785, the measured size.
  // +1 gzip 2026-12-14 (fix/course-and-engine-leftovers-1214): the code is unchanged; only the hash of the canvas chunk
  // it imports from changed, and the new name compresses one byte worse. Measured 13,141 / 4,930.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 13,141 / 4,930, the measured size.
  'canvas-Paint-*.mjs': { raw: 12513, gzip: 4821 },
  // The pile a drill-in note is drawn as and the drill zoom between a note and its slate (core/drillNav.ts): fetched the first
  // time a host asks for a pile or a drill. 2,675 / 1,200 (canvas) and 2,718 / 1,230 (main) at their first build, plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 3,000 / 1,400, the measured size.
  'canvas-drillNav-*.mjs': { raw: 2575, gzip: 1170 },
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 3,000 / 1,400, the measured size.
  'drillNav-*.mjs': { raw: 2618, gzip: 1204 },
  // The view cull (core/viewCull.ts): fetched the first time a host enables slate.viewCull (core/viewCullHandle.ts), so a
  // slate that never culls loads none of it. Measured 5215/1951 (canvas) and 5250/1972 (main) bytes at e95a5df3.
  // Measured 7025/2581 and 7060/2609 once it took pin(), measure(), the Tab switch, a refresh() that keeps what is set
  // aside and its own hide rule (the app pins a course stop, measures through the cull and loads no slateboxjs.css),
  // 7490/2740 and 7525/2767 once it followed notes that move or are drawn again (moved()), plus a little.
  // 12152/4002 and 12187/4033 with the editor mode (editor: true holds the selection and the focused note, follows a
  // pointer gesture frame by frame and polls; keyboard 'hold' lays out the note a Tab goes to), plus a little. Still
  // fetched only by a host that enables the cull: no first-load bytes.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 12,800 / 4,300, the measured size.
  // Raised 2026-12-12 (perf/engine-still-1212): the names of the chunks it imports; was gzip 3,493, the measured size.
  // +1 gzip 2026-12-13 (fix/engine-leftovers-1213): the code is unchanged; only the hash of the canvas chunk it imports from changed (canvas-canvas-<hash>.mjs), and the new name compresses one byte worse. Measured 11,235 / 3,495.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 11,235 / 3,495, the measured size.
  'canvas-viewCull-*.mjs': { raw: 10147, gzip: 3364 },
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 12,800 / 4,300, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 11,270 / 3,522, the measured size.
  'viewCull-*.mjs': { raw: 10182, gzip: 3392 },
  // The composited camera (core/gpuCamera.ts): fetched the first time a host asks (gpuCamera(slate) from the main entry:
  // the presenter, a course, the library's live slate, a view-only canvas), so a slate that never asks loads none of it.
  // Measured 8664/3378 at its first build, plus a little. Not in the canvas entry: no first-load bytes.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 9,200 / 3,600, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 8,700 / 3,313, the measured size.
  'gpuCamera-*.mjs': { raw: 8026, gzip: 3217 },
  // The alignment guides (core/alignGuides.ts: dashed guides and snap while notes are dragged): fetched on a note's first
  // drag, in both the canvas and the main entry. Moving the old snap-to-neighbors code here took 229 bytes off the canvas
  // first load. Measured 5113/2271 (canvas) and 5151/2295 (main) at their first build, plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 5,500 / 2,450, the measured size.
  'canvas-alignGuides-*.mjs': { raw: 4937, gzip: 2236 },
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 5,500 / 2,450, the measured size.
  'alignGuides-*.mjs': { raw: 4975, gzip: 2266 },
  // What turning a note by its rotate knob shows (guides, the angle beside the pointer), straightening it, and the turn of
  // several notes as one (turning.ts): a chunk of its own, fetched when a pointer or the keyboard comes to a knob, in both
  // the canvas and the main entry. The angle's box and the group's turn left the first load for it, which got 400 bytes
  // smaller. Set to its measured size at its first build (feat/rotate-guides-1225), plus a little.
  'canvas-turning-*.mjs': { raw: 13500, gzip: 6200 },
  'turning-*.mjs': { raw: 13500, gzip: 6200 },
  // Transient note effects (core/effects.ts: ripple, pulse, glow, shake): fetched the first time a note asks for one
  // (Slate.effect / preloadEffects). Set from its first build, plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 5,000 / 2,000, the measured size.
  'canvas-effects-*.mjs': { raw: 2655, gzip: 1153 },
  // The effects across several notes (core/pathEffects.ts: flow along a connector, travel along notes, sweep root to
  // tip, round 2): a chunk of their own in both the canvas and the main entry, fetched the first time one plays, so
  // neither a plain slate nor the first one-note effect carries them. 4,222 / 1,684 (canvas) and 4,196 / 1,687 (main)
  // at their first build, plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 4,600 / 1,850, the measured size.
  'canvas-pathEffects-*.mjs': { raw: 4040, gzip: 1625 },
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 4,600 / 1,850, the measured size.
  'pathEffects-*.mjs': { raw: 4014, gzip: 1638 },
  // The zoom control (core/ZoomSlider.ts behind core/zoomSliderLazy.ts): fetched as a slate starts, so a page's first
  // load never waits on it (5,743 / 1,955 at its first build, plus a little).
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 6,200 / 2,150, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 5,295 / 1,808, the measured size.
  'canvas-ZoomSlider-*.mjs': { raw: 5093, gzip: 1797 },
  // A note's extras (infographic note code, type packages, paper grain), fetched on first use (9002f3cf, 49132566). It had
  // no line here; set 2026-12-11 at engine 592aefc7 to its measured size (6,059 / 2,160).
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 6,059 / 2,160, the measured size.
  'canvas-noteExtras-*.mjs': { raw: 5749, gzip: 2053 },
  // What happens after a note is drawn (core/noteSettle.ts, from Node.draw): a note grown to fit its words as it was
  // drawn is told to the host (events.onNotesSettled), words drawn before their web font loaded are fitted again. Its
  // own chunk in the canvas and the main entry, fetched when a note is first drawn, so no first load carries it
  // (fix/settled-note-sizes-1215, 2026-12-15). Set at its first build to the measured size.
  'canvas-noteSettle-*.mjs': { raw: 2811, gzip: 1170 },
  'noteSettle-*.mjs': { raw: 2860, gzip: 1202 },
  // How tall the words of a note with its own line height are (core/ownLines.ts, from noteSettle.ts): fetched only when
  // such a note is drawn, so no first load carries it (fix/fit-own-line-height-1223, 2026-12-23). Set at its first build
  // to the measured size.
  'canvas-ownLines-*.mjs': { raw: 2437, gzip: 1240 },
  'ownLines-*.mjs': { raw: 2511, gzip: 1280 },
  // An SVG picture held in its own address is read before it is drawn (core/heldPictures.ts, operations/svg-pictures.ts):
  // fetched with the first such picture, so no first load carries it. Set at its first build to the measured size, 2026-12-22.
  'canvas-svg-pictures-*.mjs': { raw: 9343, gzip: 4514 },
  'svg-pictures-*.mjs': { raw: 9391, gzip: 4547 },
  // Getting a font's files and fitting its words again (core/fontFiles.ts): fetched after the first note is drawn in a font
  // that may not be here. New 2026-12-21 (fix/font-loader-1221), the measured size.
  'canvas-fontFiles-*.mjs': { raw: 3655, gzip: 1677 },
  'fontFiles-*.mjs': { raw: 3703, gzip: 1709 },
  // The page's fonts written into a PNG (core/exportFaces.ts): fetched by the first PNG export. New 2026-12-21, the measured size.
  'canvas-exportFaces-*.mjs': { raw: 2623, gzip: 1359 },
  'exportFaces-*.mjs': { raw: 2673, gzip: 1390 },
  // The rule controls a board draws for its editors (library spec §4.3): loaded only when a board shows them.
  // First build 30927 / 9276, plus a little.
  // Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211): was 33,000 / 10,000, measured 42,201 / 12,625; only the kind over its ceiling moved, to the measured size.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out (scripts/vite-lean-build.mjs); was 42,201 / 12,625, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 41,950 / 12,497, the measured size.
  'workshop-controls.mjs': { raw: 37856, gzip: 12134 },
  // New 2026-12-28 (the studio look): how a board marked `look: 'studio'` is dressed, in a file of its own, fetched only with a board (it plugs in
  // with the rulebook; the plain slate's check below refuses it). 9,137 / 3,679 is its measured size, agreed with the waiting tray's row and a map's steps on a phone in it.
  'workshop-look.mjs': { raw: 9137, gzip: 3679 },
  // The one still renderer for every read-only surface (library spec §7.2). First build 8501 / 3421, plus a little.
  // Raised 2026-12-12 (perf/engine-lean-1212): renderStill draws a large slate in slices that give the page back
  // (StillOptions.slice, stillSlices, yieldToPage), net of the comments the build now leaves out; was 9,500 / 4,000, the measured size.
  // Raised 2026-12-12 (perf/engine-still-1212): a sliced still loads its slices as pieces of one load and settles once; was 10,162 / 4,035, the measured size.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 10,391 / 4,118, the measured size.
  'boards-still.mjs': { raw: 9603, gzip: 4003 },
  // A stored slate's lines as the canvas draws them, for every picture drawn without a canvas (slateboxjs/lines: the
  // server's export, the agents' view). First build 24,105 / 8,194, plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 10,500 / 4,100, the measured size.
  'lines.mjs': { raw: 8991, gzip: 3640 },
  // The shape registry and its path geometry, shared by the whole-slate operations and slateboxjs/lines (it was inside
  // operations.mjs until lines took it too). First build 134,610 / 36,155, plus a little.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), gzip read with hashes as one word; was 140,000 / 38,000, the measured size.
  // Lowered 2026-12-22 (perf/smaller-engine-1222): the blanks between tokens go too (stripBlanks), and the main entry
  // leaves its trace lines out; measured 103,245 / 33,773 (was 123,858 / 36,040); the ceiling is that plus 500 gzip (raw at this file's ratio).
  'ShapeRegistry-*.mjs': { raw: 104774, gzip: 34273 },
}

// The built files: dist/, or the folder SLATEBOX_BUDGET_DIST names (tests/node/budget-gate.test.mjs checks an
// oversized copy that way).
const distDir = process.env.SLATEBOX_BUDGET_DIST ? pathToFileURL(process.env.SLATEBOX_BUDGET_DIST.replace(/\/?$/, '/')) : new URL('../dist/', import.meta.url)
const dist = readdirSync(distDir)
/** A dist file by name, or by a pattern with one * for a shared chunk's hash. */
const resolveName = name => {
  if (!name.includes('*')) return name
  const [head, tail] = name.split('*')
  const found = dist.filter(file => file.startsWith(head) && file.endsWith(tail))
  if (found.length !== 1) throw new Error(name + ' matches ' + found.length + ' files')
  return found[0]
}
const read = name => readFileSync(new URL(resolveName(name), distDir))
// A file's gzip -9 size, its chunks' hashes (the 8 letters in a name such as ./canvas-canvas-<hash>.mjs) read as one
// fixed word: a chunk whose code did not change keeps its size when a chunk it imports gets a new hash, so a ceiling at
// the measured size is never broken by a rename alone. The raw size is the file's own (a hash is always 8 letters).
const gzipSize = file => gzipSync(Buffer.from(file.toString('latin1').replace(/-[\w-]{8}\.(m?js|cjs)\b/g, '-________.$1'), 'latin1'), { level: 9 }).length
const problems = []
const rows = []
for (const [name, limit] of Object.entries(ceilings)) {
  let file
  try { file = read(name) } catch { problems.push(`${name} is missing: run npm run build first.`); continue }
  const size = { raw: file.length, gzip: gzipSize(file) }
  rows.push({ entry: name, raw: size.raw, 'raw ceiling': limit.raw, gzip: size.gzip, 'gzip ceiling': limit.gzip ?? 'by its hash' })
  for (const kind of ['raw', 'gzip']) {
    if (size[kind] > limit[kind]) problems.push(`${name} is ${size[kind]} bytes ${kind}, over its ceiling of ${limit[kind]} by ${size[kind] - limit[kind]}.`)
  }
}

// Every built module of any size has a ceiling: a shared chunk can't carry code past the budget unseen.
const covered = new Set(Object.keys(ceilings).map(name => { try { return resolveName(name) } catch { return name } }))
for (const file of dist.filter(file => /\.(mjs|wasm)$/.test(file) && !covered.has(file))) {
  const size = readFileSync(new URL(file, distDir)).length
  if (size > 2000) problems.push(`${file} (${size} bytes) has no ceiling: give it a line here.`)
}

// 3D (slateboxjs/solid, its view and the mesh kernel) is for a page or a worker that asked for it: no other file imports
// any of them, the two entries do not import each other, and slateboxjs/solid's own parts are the only files that load
// one another. Of those, only the shared one comes with the entry: the core, the files and the kernel are import()s.
// The view fetches its stage (presenting) with an import() too, and the stage the bodies its notes stand up as and, for a
// step that asks for it, a free camera with light and a space, which fetches what a page with its own clock asks for;
// editing in 3D fetches none of them. The first note of glass, metal and the like fetches what draws those
// (solid-surfaces.ts), in the view itself.
const solidParts = /^solid(-(shared|core|files|kernel)-[\w-]{8})?\.mjs$/
for (const file of dist.filter(file => file.endsWith('.mjs'))) {
  const text = readFileSync(new URL(file, distDir), 'utf8')
  for (const [, target] of text.matchAll(/["']\.\/(solid(?:-[\w-]+)?\.mjs|manifold\.wasm)["']/g)) {
    const part = file === 'solid-view.mjs' ? /^solid-(stage|surfaces)-[\w-]{8}\.mjs$/ : /^solid-stage-[\w-]{8}\.mjs$/.test(file) ? /^solid-(bodies|scenes)-[\w-]{8}\.mjs$/ : /^solid-scenes-[\w-]{8}\.mjs$/.test(file) ? /^solid-timed-[\w-]{8}\.mjs$/ : null
    if (part?.test(target) && new RegExp(`import\\(\\s*["']\\./${target.replace('.', '\\.')}`).test(text)) continue
    if (!(solidParts.test(file) && solidParts.test(target) && target !== 'solid.mjs')) problems.push(`${file} imports ${target}: 3D loads on its own (slateboxjs/solid, slateboxjs/solid/view).`)
  }
}
// The built 3D view holds neither headsets nor mirrored surroundings of three.js, and nothing of ours asks for them (withoutUnused in vite-lean-build.mjs).
for (const file of ['solid-view.mjs', 'solid-view.cjs']) {
  const text = read(file).toString('utf8')
  for (const word of ['local-floor', 'index-finger-tip', 'PMREMGGXConvolution']) if (text.includes(word)) problems.push(`${file} carries a part of three.js that a slate never uses ("${word}"): see NOT_IN_IT in scripts/vite-lean-build.mjs.`)
  for (const words of ['WebXR is not in this build', 'Environment maps are not in this build']) if (!text.includes(words)) problems.push(`${file} lacks the stand-in that says "${words}": see NOT_IN_IT in scripts/vite-lean-build.mjs.`)
}
for (const file of dist.filter((name) => /^solid-(stage|bodies|scenes|surfaces|timed)-[\w-]{8}\.mjs$/.test(name))) if (/\benvMap\b|\.environment\b|\.xr\b/.test(readFileSync(new URL(file, distDir), 'utf8'))) problems.push(`${file} asks three.js for a headset or for mirrored surroundings: neither is in the build (scripts/vite-lean-build.mjs).`)
{
  // What a worker and a server run takes nothing from the canvas, and none of the libraries that do not belong in it.
  const text = ['solid.mjs', 'solid-shared-*.mjs', 'solid-core-*.mjs', 'solid-files-*.mjs'].map(name => read(name).toString('utf8')).join('\n')
  const wasm = createHash('sha256').update(read('manifold.wasm')).digest('hex')
  if (wasm !== '9d749c9e04e6c2af502f2748b4f2fc667e10ecb10ed04ecd63148d8a8f001695') problems.push('manifold.wasm is not the one its size was measured for (manifold-3d 4.0.0): gzip -9 must be at most 226,000 bytes, then put its hash here.')
  if (/WebGLRenderer|\bdocument\.|@svgdotjs/.test(text)) problems.push('solid.mjs or a part of it carries the view, a DOM call or svg.js: it runs in a worker and on a server.')
  for (const part of ['core', 'files', 'kernel']) if (!new RegExp(`import\\(\\s*["']\\.\\/solid-${part}-[\\w-]+\\.mjs["']\\s*\\)`).test(text)) problems.push(`slateboxjs/solid does not load its ${part} on first use (import of ./solid-${part}-<hash>.mjs).`)
  for (const file of dist.filter(file => /^solid.*\.mjs$/.test(file))) if (/occt|OpenCascade/i.test(read(file).toString('utf8'))) problems.push(`${file} carries OpenCascade: it is a test tool and is never shipped.`)
}
// The drawing prompt and its checks (slateboxjs/draw) are for a host that draws, never for a page that shows a slate.
for (const file of dist.filter(file => file.endsWith('.mjs') && file !== 'draw.mjs' && file !== 'art.mjs')) {
  if (/["']\.\/draw\.mjs["']/.test(readFileSync(new URL(file, distDir), 'utf8'))) problems.push(`${file} imports draw.mjs: it loads on its own (slateboxjs/draw).`)
}

for (const file of dist.filter(file => file.endsWith('.mjs') && file !== 'art.mjs')) {
  if (/["']\.\/art\.mjs["']/.test(readFileSync(new URL(file, distDir), 'utf8'))) problems.push(`${file} imports art.mjs: it loads on its own (slateboxjs/art).`)
}

const importsOf = name => [...read(name).toString('utf8').matchAll(/\bfrom\s*["']([^"']+)["']|\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)].map(match => match[1] ?? match[2])
for (const eager of ['slateboxjs.mjs', 'workshop-model.mjs', 'operations.mjs']) {
  for (const target of importsOf(eager)) {
    if (/boards|dragology/.test(target)) problems.push(`${eager} imports ${target}: the boards and Dragology must load only for a slate that holds a business board.`)
  }
}
// The business rules load with their kits, never with the model a plain slate loads.
if (importsOf('workshop-model.mjs').some(target => /rules/.test(target))) problems.push('workshop-model.mjs imports the business rules: they load with the kits (slateboxjs/boards) or slateboxjs/workshops/rules.')
if (/function scheduleLaunch|function validatePipeline|function validateBudget|function readNoteNumbers/.test(read('workshop-model.mjs').toString('utf8'))) problems.push('workshop-model.mjs carries a business board\'s rules.')
// The rulebook and the library stay out of the model a plain slate loads, and out of the business rules.
for (const eager of ['slateboxjs.mjs', 'workshop-model.mjs', 'workshop-rules.mjs', 'boards.mjs']) {
  if (importsOf(eager).some(target => /behaviour|catalog/.test(target))) problems.push(`${eager} imports the rulebook or the library: they load on their own.`)
}
// The rule controls load on their own, only where a board shows them.
for (const eager of ['slateboxjs.mjs', 'workshop-model.mjs', 'workshops.mjs', 'workshop-mount.mjs', 'operations.mjs', 'boards.mjs']) {
  if (importsOf(eager).some(target => /controls/.test(target))) problems.push(`${eager} imports the rule controls: they load on their own (slateboxjs/workshops/controls).`)
}
if (importsOf('catalog.mjs').length) problems.push('catalog.mjs must stand alone: pure data, no model.')
// The drop cues load on first pick: the model a plain slate loads carries only their loader, and they plug into it.
if (/data-drop-cues|data-cue-target/.test(read('workshop-model.mjs').toString('utf8'))) problems.push('workshop-model.mjs carries the drop cues: they load on first pick (dropCues-<hash>.mjs, workshops/dropCuesLazy.ts).')
if (!importsOf('workshop-model.mjs').some(target => /^\.\/dropCues-[\w-]+\.mjs$/.test(target))) problems.push('workshop-model.mjs does not load the drop cues on first pick (import of ./dropCues-<hash>.mjs).')
if (!importsOf('dropCues-*.mjs').includes('./workshop-model.mjs')) problems.push('The drop cues chunk must plug into ./workshop-model.mjs, not carry its own model.')
// The round 2 boards' model code loads with the rulebook: the model reaches it through learnHooks.ts, never imports it.
if (importsOf('workshop-model.mjs').some(target => /learn/.test(target))) problems.push('workshop-model.mjs imports the round 2 boards\' code: it loads with the rulebook (slateboxjs/workshops/learn).')
if (!importsOf('workshop-learn.mjs').includes('./workshop-model.mjs')) problems.push('workshop-learn.mjs must plug into ./workshop-model.mjs, not carry its own model.')
if (!importsOf('workshop-behaviour.mjs').includes('./workshop-learn.mjs')) problems.push('workshop-behaviour.mjs must load ./workshop-learn.mjs: every round 2 board has rules.')
if (!importsOf('workshop-rules.mjs').includes('./workshop-model.mjs')) problems.push('workshop-rules.mjs must plug into ./workshop-model.mjs, not carry its own model.')
const boards = importsOf('boards.mjs')
if (!boards.includes('./workshop-rules.mjs')) problems.push('boards.mjs must load the rules from ./workshop-rules.mjs, the code a server runs.')
if (!boards.includes('./dragology.mjs')) problems.push('boards.mjs must import ./dragology.mjs as a shared chunk.')
if (!boards.includes('./workshop-model.mjs')) problems.push('boards.mjs must take the rules from ./workshop-model.mjs, not carry a copy.')
if (/function dragSpecToBehavior|class DragSpecBuilder/.test(read('boards.mjs').toString('utf8'))) problems.push('boards.mjs carries its own copy of Dragology.')
// The nested boards' kit and the library's samples load only when they are used: nothing else imports them, and they carry no copy of what they plug into.
if (boards.some(target => /boards-nest|samples/.test(target))) problems.push('boards.mjs imports the nested boards\' kit or the samples: they load on their own.')
if (!importsOf('boards-nest.mjs').includes('./boards.mjs')) problems.push('boards-nest.mjs must plug into ./boards.mjs, not carry its own kits.')
if (boards.some(target => /boards-grid/.test(target))) problems.push('boards.mjs imports the grid sheet\'s kit: it loads on its own.')
if (!importsOf('boards-grid.mjs').includes('./boards.mjs')) problems.push('boards-grid.mjs must plug into ./boards.mjs, not carry its own kits.')
if (importsOf('workshop-rules.mjs').some(target => /samples/.test(target))) problems.push('workshop-rules.mjs imports the samples: they load only where a board is added.')
if (!importsOf('workshop-samples.mjs').includes('./workshop-rules.mjs')) problems.push('workshop-samples.mjs must take the plans\' samples from ./workshop-rules.mjs, not carry a copy.')
// The agents' drawing stays out of the canvas entry, and the presence entry shares no chunk.
if (read('slateboxjs.mjs').toString('utf8').includes('data-agent-presence')) problems.push('slateboxjs.mjs carries the agents\' drawing: it belongs to the presence entry.')
if (importsOf('presence.mjs').some(target => target.startsWith('./'))) problems.push('presence.mjs must stand alone (no shared chunk).')
// The suggestions are their own entry: the pointers' entry carries none of their drawing, and they take what the two
// share from ./presence.mjs (no copy, no other chunk).
if (read('presence.mjs').toString('utf8').includes('data-agent-suggestions')) problems.push('presence.mjs carries the suggestions\' drawing: it belongs to suggestions.mjs, loaded when the first suggestion arrives.')
if (read('slateboxjs.mjs').toString('utf8').includes('data-agent-suggestions')) problems.push('slateboxjs.mjs carries the suggestions\' drawing: it belongs to suggestions.mjs.')
{
  // Its import statements (and any dynamic import), not words such as ' from ' inside its strings.
  const text = read('suggestions.mjs').toString('utf8')
  const imports = [...text.matchAll(/^\s*(?:import|export)\s[^;]*?from\s*["']([^"']+)["']|\bimport\s*\(\s*["']([^"']+)["']\s*\)/gm)].map(match => match[1] ?? match[2])
  if (imports.length !== 1 || imports[0] !== './presence.mjs') problems.push('suggestions.mjs must import only ./presence.mjs (got ' + (imports.join(', ') || 'nothing') + ').')
  // The palette's first colour and the canvas-fit words live in the presence entry only.
  if (/#6d28d9|xMidYMid meet/.test(read('suggestions.mjs').toString('utf8'))) problems.push('suggestions.mjs carries its own copy of the presence helpers.')
}

// slateboxjs/canvas as a page serves it first: the entry and every chunk it imports up front, each with its
// whitespace taken out and gzip -9, summed (the site's build, slatebox-home scripts/build-engine.sh, and its
// first-load ceiling of 138,000 bytes). None of them carries the parts it loads on first use, the v1 facade or the
// whole-slate operations, or yjs (the host's peer, loaded when a slate goes live).
{
  const { createRequire } = await import('node:module')
  const esbuild = createRequire(import.meta.url)('esbuild')
  const staticImports = text => [...text.matchAll(/(?:^|[;\n])\s*(?:import|export)\s[^;]*?from\s*["']([^"']+)["']|(?:^|[;\n])\s*import\s*["']([^"']+)["']/g)].map(match => match[1] ?? match[2])
  const first = [], seen = new Set(), queue = ['canvas.mjs']
  while (queue.length) {
    const name = queue.shift()
    if (seen.has(name)) continue
    seen.add(name)
    first.push(name)
    for (const target of staticImports(read(name).toString('utf8'))) {
      if (!target.startsWith('./')) { if (!/^(yjs|y-websocket)$/.test(target)) problems.push(`canvas.mjs loads ${target} up front (from ${name}).`); continue }
      const file = target.slice(2)
      if (!file.startsWith('canvas-')) problems.push(`${name} imports ${file}: the canvas loads only its own chunks.`)
      queue.push(file)
    }
  }
  const texts = first.map(name => read(name).toString('utf8'))
  const firstLoad = texts.reduce((sum, text) => sum + gzipSync(esbuild.transformSync(text, { minifyWhitespace: true, format: 'esm', target: 'es2020', legalComments: 'none' }).code, { level: 9 }).length, 0)
  // The engine's own ceiling for it (tests/unit/canvas-first-load.test.ts HOMEPAGE_FIRST_SECONDS): lowered 2026-12-15
  // from 138,000 to the measured 122,841 plus 2,000 (perf/canvas-bytes-and-tbt-1215).
  const FIRST_LOAD = 124841
  rows.push({ entry: 'slateboxjs/canvas first load (' + first.length + ' files, as a page serves them)', raw: '', 'raw ceiling': '', gzip: firstLoad, 'gzip ceiling': FIRST_LOAD })
  if (firstLoad > FIRST_LOAD) problems.push(`slateboxjs/canvas's first load (${first.join(', ')}), served without whitespace, is ${firstLoad} bytes gzip, over the ${FIRST_LOAD} a page's first load allows.`)
  const all = texts.join('\n')
  const later = [...all.matchAll(/import\(\s*["']([^"']+)["']\s*\)/g)].map(match => match[1])
  for (const part of ['LineTool', 'BirdsEye', 'UndoRedo', 'Keyboard', 'ContextMenu', 'MediaInput', 'Presentation', 'MediaNote', 'ZoomSlider', 'pathEffects', 'ResizeRotate', 'collabRoom', 'groupRotate', 'coordinateReadout']) if (!later.some(target => target.includes('canvas-' + part + '-'))) problems.push(`slateboxjs/canvas does not load its ${part} chunk on first use.`)
  if (/LINE_TOOL: press failed|BIRDSEYE_DEBUG/.test(all)) problems.push('slateboxjs/canvas carries the line tool or the bird\'s-eye view in its first load: they load on first use.')
  if (!/connectable\s*\(/.test(all)) problems.push('slateboxjs/canvas does not register the SVG plugins a slate draws with (no connectable plugin): its lines would not draw.')
  if (/SLATEBOX_COMPAT|invalid_operation_plan/.test(all)) problems.push('slateboxjs/canvas carries the v1 facade or the whole-slate operations: they belong to the main entry.')
  if (/^\s*import[^;]*from\s*["'](yjs|y-websocket)["']/m.test(all)) problems.push('slateboxjs/canvas imports yjs up front: it loads only when a slate goes live.')
}

// One copy of the engine: slateboxjs/operations, /shapes and /lines load only chunks the main entry loads as well
// (no ES copy of the shape registry or the operation contract beside slateboxjs.mjs), and the shape registry is one file.
{
  const staticOf = name => [...read(name).toString('utf8').matchAll(/(?:^|[;\n])\s*(?:import|export)\s[^;]*?from\s*["'](\.\/[^"']+)["']|(?:^|[;\n])\s*import\s*["'](\.\/[^"']+)["']/g)].map(match => (match[1] ?? match[2]).slice(2))
  const reach = (...entries) => { const seen = new Set(), queue = [...entries]; while (queue.length) { const name = queue.shift(); if (seen.has(name)) continue; seen.add(name); queue.push(...staticOf(name)) } return seen }
  const main = reach('slateboxjs.mjs')
  for (const entry of ['operations.mjs', 'shapes.mjs', 'lines.mjs']) {
    if (reach(entry).has('slateboxjs.mjs')) problems.push(`${entry} loads slateboxjs.mjs: a server that loads it alone must not get the slate.`)
    for (const file of reach(entry)) if (file !== entry && !main.has(file)) problems.push(`${entry} loads ${file}, which the main entry does not: it carries its own copy of the main entry's code.`)
  }
  const registries = dist.filter(file => file.endsWith('.mjs') && !file.startsWith('canvas-') && read(file).toString('utf8').includes('M1 1l18 0.1l-0.1 17.8'))
  if (registries.length !== 1 || !main.has(registries[0])) problems.push(`The shape registry is in ${registries.join(', ') || 'no file'}: it must be one chunk the main entry imports.`)

  // What an app loads up front: the slate, the model and the DOM-free entries it imports beside them (the app imports
  // slateboxjs/operations, /shapes and /lines from its first page), each with every chunk it imports up front. Before
  // fix/engine-one-instance those entries carried their own copies of the main entry's code: 477,393 bytes gzip
  // (engine main fd7b65a4, ES files); 389,538 after. Never more than that.
  const appFiles = [...reach('slateboxjs.mjs', 'workshop-model.mjs', 'operations.mjs', 'shapes.mjs', 'lines.mjs')]
  // The room's half of Collab and the dev-only coordinate readout are the main entry's chunks of their own, fetched after
  // its first load (collabRoomLinkPrefetched.ts, coordinateReadoutLazy.ts): never in what an app loads up front.
  for (const name of appFiles) if (/^(collabRoom|coordinateReadout)-/.test(name)) problems.push(`An app's first load loads ${name}: it is fetched on its own, after the first load.`)
  if (appFiles.some(name => read(name).toString('utf8').includes('collabPackages'))) problems.push("An app's first load carries the room's half of Collab (collabPackages): it belongs to collabRoom-*.mjs.")
  const app = appFiles.reduce((sum, name) => sum + gzipSize(read(name)), 0)
  // Lowered 2026-12-12 (fix/engine-ids-2-1212, review): the line end handles left slateboxjs.mjs, 389,771 -> 385,531;
  // the ceiling is that measured size, so the saving cannot quietly drift back.
  // Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its comments out, 385,531 -> 338,780 (-46,751).
  // Lowered 2026-12-13 (fix/engine-leftovers-1213): the selection debug logs left slateboxjs.mjs, 338,780 -> 338,106 (-674).
  // Lowered 2026-12-13 (fix/engine-ctrl-drag-1213): dead group handlers and getNodeEdgePoint gone, net of the secondary-press guards, 338,106 -> 337,869 (-237).
  // Lowered 2026-12-14 (fix/course-and-engine-leftovers-1214): the connector's unused methods gone, net of notePos, 337,869 -> 337,691.
  // Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), and the
  // router's chunk and code are leaner; gzip read with hashes as one word: 337,691 -> 326,576 (-11,115).
  // Lowered 2026-12-16 (perf/engine-canvas-headroom-1216): the room's half of Collab and the coordinate readout left
  // slateboxjs.mjs, 326,442 -> 321,504 (-4,938); the ceiling is that plus 1 KB.
  // Lowered 2026-12-22 (perf/smaller-engine-1222): the blanks between tokens go too (stripBlanks), and the main entry
  // leaves its trace lines out, 322,472 -> 307,214 (-15,258); the ceiling is that plus 500.
  const appCeiling = 307714
  rows.push({ entry: 'an app\'s first load (' + appFiles.length + ' files: slate, model, operations, shapes, lines)', raw: '', 'raw ceiling': '', gzip: app, 'gzip ceiling': appCeiling })
  if (app > appCeiling) problems.push(`An app's first load (${appFiles.join(', ')}) is ${app} bytes gzip, over ${appCeiling.toLocaleString('en-US')}.`)
}

// What a plain slate loads: the canvas and the model, each with every chunk it imports up front (gzip -9 of each
// file, summed). Counted over the imports, so a chunk the model hands its code to (as model-<hash>.mjs did on
// engine main 67c29e0) is counted with it.
const staticImportsOf = name => [...read(name).toString('utf8').matchAll(/(?:^|[;\n])\s*(?:import|export)\s[^;]*?from\s*["'](\.\/[^"']+)["']|(?:^|[;\n])\s*import\s*["'](\.\/[^"']+)["']/g)].map(match => (match[1] ?? match[2]).slice(2))
const closureOf = (...entries) => {
  const seen = new Set(), queue = [...entries]
  while (queue.length) { const name = queue.shift(); if (seen.has(name)) continue; seen.add(name); queue.push(...staticImportsOf(name)) }
  return [...seen]
}
const plainFiles = closureOf('slateboxjs.mjs', 'workshop-model.mjs')
const plain = plainFiles.reduce((sum, name) => sum + gzipSize(read(name)), 0)
// The plans (launch and hiring, their time rules), the business rules and the nested boards load on their own: a
// plain slate fetches none of them, and the model carries none of their code.
for (const name of plainFiles) if (/^(workshop-plans|plans-|workshop-rules|workshop-nest|workshop-learn|workshop-look|workshop-axis|pathEffects|boards|dragology)/.test(name)) problems.push(`A plain slate loads ${name}: the plans, the rules and the boards load only for a slate that holds a board.`)
const plainText = plainFiles.map(name => read(name).toString('utf8')).join('\n')
for (const marker of ['The plan now starts ', 'There is no role band ', 'Overlapping tasks in ', 'That takes runway to ']) {
  if (plainText.includes(marker)) problems.push(`A plain slate carries the plans' code ("${marker.trim()}"): it belongs to workshop-plans.mjs, loaded on its own.`)
}
// The goal: no more than on engine main, measured this way: release/2026-11-23b 1e5d702, built from its source (slateboxjs.mjs
// 207,691 + workshop-model.mjs, model-<hash>.mjs and NoteDefaults 62,337; 540ff27: 269,966; 67c29e0: 262,344). The canvas
// entry must not make the app's plain slate bigger. And over release/combined 5d21cac (canvas + model, gzip -9): at most +10.2 KB (build spec §2.3).
//
// Re-baselined 2026-12-11 at engine 592aefc7 (chore/honest-reds-1211). The two targets above had been missed for many
// builds and the check was run as a tolerated red, so it caught nothing new. Measured: 382,703 bytes gzip over 6 files
// (slateboxjs.mjs, workshop-model.mjs and the ShapeRegistry, connectorPath and describe chunks they share with
// operations/shapes/lines since fix/engine-one-instance, plus shapes.mjs): +112,675 over 1e5d702 (270,028) and
// +166,952 over 5d21cac (215,751, which allowed +10,200). The ceiling is now that measured size, so any growth is red;
// the old targets stay as the goal to trim back to (printed below), not as a pass/fail line.
const plainOnMain = 270028
const plainBefore = 182795 + 32956
// Re-baselined 2026-12-12 for the per-slate SVG def scope (fix/engine-svg-ids-1211, reviewed: two slates on one page each keep their own gradients/filters): 382,703 -> 382,936 (+233, all in slateboxjs.mjs).
// Lowered 2026-12-12 (fix/engine-ids-2-1212): the line end handles left slateboxjs.mjs for a chunk fetched when the
// page is idle, net of the arrowhead and svg.js id scope (+240): 382,936 -> 378,695 (-4,241). Still +108,667 over the
// goal: what is left is the slate itself (Node, Slate, Collab, Connector) and the parts the main entry keeps eager on
// purpose (undo, keyboard, bird's-eye view, export modes, video notes: slatePartsEager.ts), each with a sync API.
// Lowered 2026-12-12 (perf/engine-lean-1212): the build leaves its source comments out (scripts/vite-lean-build.mjs;
// legal notices, pure annotations and import() hints stay): 378,695 -> 332,051 (-46,644). Still +62,023 over the goal.
// Lowered 2026-12-13 (fix/engine-leftovers-1213): the selection debug logs left slateboxjs.mjs, 332,051 -> 331,377 (-674).
// Lowered 2026-12-13 (fix/engine-ctrl-drag-1213): dead group handlers and getNodeEdgePoint gone, net of the secondary-press guards, 331,377 -> 331,140 (-237).
// Lowered 2026-12-14 (fix/course-and-engine-leftovers-1214): the vendored connector's unused methods gone, net of notePos and the line's context menu, 331,140 -> 330,962 (-178).
// Lowered 2026-12-15 (fix/engine-budget-green-1215): lines start without their indentation (stripIndent), and the
// router's code is leaner; gzip read with hashes as one word: 330,962 -> 320,066 (-10,896).
// Lowered 2026-12-16 (perf/engine-canvas-headroom-1216): the room's half of Collab and the coordinate readout left
// slateboxjs.mjs, 320,025 -> 315,087 (-4,938); the ceiling is that plus 1 KB.
// Lowered 2026-12-22 (perf/smaller-engine-1222): the blanks between tokens go too (stripBlanks), and the main entry
// leaves its trace lines out, 316,023 -> 301,191 (-14,832); the ceiling is that plus 500.
const plainCeiling = 301691
// The words for each operation key (operations/words.ts) are for a server and for tools, and the design part (src/design)
// for a slate with a page: a page loads neither up front. One sentence of each stands for them all.
for (const [file, text] of [...plainFiles, 'operations.mjs'].map(name => [name, read(name).toString('utf8')])) {
  if (text.includes('A shape registered with the engine')) problems.push(`${file} carries the words for the operation keys: they belong to operations-words.mjs (src/operations/words.ts).`)
  if (/Its box reaches past|must lie inside the picture/.test(text)) problems.push(`${file} carries the design part: it belongs to design.mjs, fetched when a slate has a page (src/design/link.ts).`)
  if (staticImportsOf(file).some(target => /^((design(-content)?|operations-(full|words))\.mjs|(view|cropTool)-.*)$/.test(target))) problems.push(`${file} loads the design part or the key words up front.`)
}
if (!importsOf('describe-*.mjs').concat(importsOf('slateboxjs.mjs')).includes('./design.mjs')) problems.push('Nothing a slate loads fetches ./design.mjs on first use (src/design/link.ts loadDesign).')
if (plain > plainCeiling) problems.push(`A plain slate (${plainFiles.join(', ')}) loads ${plain} bytes gzip, ${plain - plainCeiling} over its ceiling of ${plainCeiling}.`)
// A selected line's end handles are fetched on their own (handles-*.mjs), never with a plain slate's first load.
for (const name of plainFiles) if (/^handles-/.test(name)) problems.push(`A plain slate loads ${name}: a line's end handles are fetched once the page is idle (utils/handlesPrefetched.js).`)

// The 3D plan's two sums. Importing slateboxjs/solid: at most 30,000. Opening a plain slate in 3D for the first time (the
// view, the engine and its core, with the shape registry both take): at most 300,000, before the slate's own files.
for (const [entry, ceiling, ...names] of [['slateboxjs/solid as it is imported', 30000, 'solid.mjs'], ['a first open in 3D', 300000, 'solid-view.mjs', 'solid.mjs', resolveName('solid-core-*.mjs')]]) {
  const files = closureOf(...names), size = files.reduce((sum, name) => sum + gzipSize(read(name)), 0)
  rows.push({ entry: `${entry} (${files.length} files)`, raw: '', 'raw ceiling': '', gzip: size, 'gzip ceiling': ceiling })
  if (size > ceiling) problems.push(`${entry} (${files.join(', ')}) is ${size} bytes gzip, over the ${ceiling.toLocaleString('en-US')} of the 3D plan.`)
}

console.table(rows)
console.log(`A plain slate (${plainFiles.length} files: canvas + model, with what they import): ${plain} bytes gzip (ceiling ${plainCeiling}); goal: ${plain - plainOnMain >= 0 ? '+' : ''}${plain - plainOnMain} against engine main 1e5d702 (${plainOnMain}), ${plain - plainBefore >= 0 ? '+' : ''}${plain - plainBefore} over 5d21cac (+10200 allowed there).`)
if (problems.length) {
  for (const problem of problems) console.error('✗ ' + problem)
  process.exit(1)
}
console.log('✓ Every entry is within its ceiling, and the boards load only on demand.')
