# Changelog

## [Unreleased]

### Added

- The studio look for boards, kept on the board (`Workshop.look: 'studio'`; `studioBoard(board)` marks a new one): a heading as wide
  as its column with its count beside the name, plain cards in their column's own paper with an edge that stands 3:1 off the column
  (`studioPaper`), kit headings that reach the end of their column, and a launch plan's name beside a bar too short for it. A full
  column's count stands out dark. A timeline, an estimate and a spectrum have larger words, no empty middle and a pale paper under
  the line and its tray. On a map each step stands on its heading's own pale paper, a flow's pieces are cards, and a row of steps is
  only as tall as its fullest step. Where cards wait in a tray beside three columns or more (a poll, a scale, a prediction, a flow),
  the tray lies under the columns as one row (`WorkshopLanePlace.head`: how wide its heading is). A rule beside the title stands
  there whole or not at all. On a phone a question and a name take the screen's own width, so no board is made small to fit its
  question; a map's steps go one under the other with the ways out of a choice side by side; and a line writes as many of its values
  as leave each other room, its two end words apart. Every control is still there (the color button stands in the strip under the heading), and a board
  without the mark is drawn as it was, note for note. The look loads with the rulebook: a host that draws a marked board loads
  `slateboxjs/workshops/behaviour` first, as for a board with rules, and a slate without a board never fetches it.
- What a note is made of (`solid: { form }`: `glossy`, `glass`, `metal`, `glow`) is seen in `slateboxjs/solid/view` as soon as it is
  chosen, not only while presenting: `Solid.surface`, `ViewPart.surface`. One sees through glass, other glass too, its words stay
  readable, and it is chosen, pressed and dragged like any note. A lamp (`glow`) casts light in place of a shadow. What draws them
  is a file of its own (`solid-surfaces-*`), fetched by the first note that has a surface; a slate without one is drawn as before,
  to the pixel. GLB and USDZ files carry the surface as metalness, roughness, opacity and emission. STL, 3MF, STEP, OBJ, DXF and SVG
  files are the same bytes with it and without it, and `checkSolids` names the notes whose surface such a file leaves out
  (`colors_may_drop`). The picture drawn without a graphics card shows them in a simple way.
- `SolidView.setCover(pixels)`: how much of the view's foot a card of the page's covers. A chosen note comes out from under it.
- While presenting, words on a note of glass are drawn after the glass. They used to be under it and could hardly be read.
- `slateboxjs/solid`: a slate's notes as solids with thickness, holes and a real size, checked, and written as STEP, DXF,
  SVG, 3MF, STL, GLB, OBJ and USDZ. It needs no DOM, so it runs in a worker or on a server.
- A note drawn as a cylinder or a box (three outlines: a front, and what is over and beside it) stands as one, in
  `slateboxjs/solid`, in the view and in every file: `Solid.body`, `ViewPart.body`, and `shape` and `stands` on a checked part. A
  cylinder is as wide as the short side of its drawing, and as high as it is drawn or as its thickness says. On a slate with a
  real size it keeps the outline, and so does one with a hole or a note with words that goes past its foot, or one that lies on
  its own group's note, unless `solid: { form }` says one of the new words `cylinder` and `box`. `slab` is the flat outline, and
  `drum` stays a look for a talk, so the files of slates with a real size stay as they were. `checkSolids` says first
  (`shape_chosen`) where a chosen body takes the place of the outline. A height
  given by hand, and a first real size (`rescaleOperations`), write down the body that stands.
  In the view its words lie on its top, clear of what lies there (its icon, a note), and a note gets its top as its height
  when it is let go with its middle over the body, or where a hand points at it. Under a raised body with room it stays below.
  The words of a drawn box lie in the middle of its top while nothing else is there.
- `slateboxjs/solid/view`: the same slate in 3D on a page (`mountSolidView`), to turn, choose, move and make thicker, with
  teammates' pointers and an agent's suggestions. It presents too: `prepare`, `cast` and `shot` lift the notes off the slate,
  each in a body of its own (a cylinder as a drum, a drawing in relief, a picture as a card), and set them down on the flat
  slate again. A shot may go round and under the slate and bring its own light and space; notes have their words on both sides,
  and lines and words with nothing under them get paler or darker where such a space would hide them.
  A page that plays by a clock of its own gives `shot` a `clock` (how long the move has been on its way), so any moment of it is one
  picture however it is come to, and a `sway` for the camera, and asks for each frame with `invalidate()`.
  For such a page `scenes()` has `timed()`, a file of its own: a cast may then say what `comes` inside a shot (a note appears, gets
  up, comes into the light, or is moved there by hand) and whose words the page writes itself (`quiet`), and lights are seen: a
  glow, a shaft that falls through a hole, a beam that sweeps over the slate. It says where a place on the slate is on the screen
  and how high a note is, and calls the page after each frame, for what is drawn over it.
  A board lies as a plate under its name: a host says where it draws one with a `box` (`x`, `y`, `width`, `height`) on
  `creative` or `boards.<id>`, which is not stored.
  A note that is dragged moves over the floor and keeps its height. Only when the floor is seen nearly edge-on (tilted 78
  degrees or more) does a hand that goes up or down raise or lower it, with its height and a line to the floor beside it, and
  across it moves along the screen. A note is drawn as high as its number, whatever stands beside it, but for a small step
  (at most 8 units over what it is painted over, 32 in a pile) where two tops would lie in one plane.
  With `grid: true` there are quiet lines to work against: on the floor and on the two walls behind the notes, with heights
  in the slate's own unit and a sign for x, y and z (`setGrid` turns them on and off). Seen low from a side, the wall comes to
  the note that is chosen or in the hand, so the numbers are that note's own; with none chosen there are none. A
  presentation, a picture and a file never have any.
  Letting a note go changes no other note: what lies under it, or was under it, keeps the height and the thickness it showed,
  written as its own numbers in the same step. (A larger note pushed under small ones at their height carries them, and they
  come down when it is pulled away.) A finger that lies on a note moves it, also close to its arrows, and two fingers
  never change a note. With layers apart, no other layer moves either. Of two notes as high as each other, the
  one painted later is seen where they share a place, and one in somebody's hand before all; what stands before them hides
  them both. That goes for see-through notes, too: the one in front shows whole, without the rims and words of one under it.
- Notes keep `solidKind`, `solidThickness`, `solidDepth`, `solidBase` and `solidForm`, and a slate keeps `space3d`; plans carry
  them as `solid` and `space3d`. The 2D canvas draws as before. Nothing of 3D is fetched by a page that does not import it,
  but for a small file that comes with a live room, which keeps an undo from taking these fields away.
- `events.onFontStandIn({ family, drawnIn, notes })`: a font could not be had (no internet, or a font the host does not
  serve), and these notes are drawn in `drawnIn`. A host can say so.
- `globalThis.SLATEBOX_FONTS = (family) => address`: a host serves its own fonts. The engine asks it for the stylesheet of a
  family the page does not declare, and asks no one else; null means the host does not have it. Without it, Google Fonts
  is asked, as before.
- `DEFAULT_FONTS` (`slateboxjs/operations`) can be added to: an instance that serves more fonts pushes their names as it
  starts, and every plan, read and description after that takes them.
- Notes can store page details: the size of a page in px, inches or millimeters, its set and its look, and for a note on
  it which page it is on, what it is called, how its picture is cropped, how its words fit and which colors and fonts of
  the look it wears. Two plan keys set them, `page` and `design`.
- Pages on the canvas. A note dropped on a page joins it, and one dropped off it leaves. Moving, copying or deleting a page
  takes its notes along in one step, by hand and in a plan, locked notes too. Notes on a page keep the order they were
  stacked in, and the page's edge cuts what hangs over it, on the canvas and in every export; while a note is picked, its
  hidden part shows faintly. Dragging a note on a page shows its margins, its safe lines, equal gaps and the distances. A
  page's name and size are over its corner for people who can edit, and in no export. Resizing a page by hand changes its
  size. The code is fetched with the first page; `exportPNG` and `exportSVGFile` wait for it, and a host that calls
  `exportSVG` right after a load awaits `slate.pagesReady` first.
- `slateboxjs/design`: `checkPage` (overlaps, words that do not fit, contrast, safe lines, empty parts, photo sharpness),
  `wear` and `restyle`. A slate with no page never loads it. A page that applies a plan awaits `designReady(plan)` first.
- A picture on a page can be cropped in its frame, whatever the frame's shape: double-click it (or press Enter), drag to
  move it, scroll or pinch to zoom, turn it with the knob, `h` and `v` to flip it. Enter or a press elsewhere keeps the
  crop, Escape puts it back. A host opens it with `openCrop`, works it from its own controls (`events.onPictureCrop`), and
  puts another picture in a frame with `pictureFrameAt` and `swapPicture`. An empty picture slot shows a quiet mark that no
  export and no viewer sees.
- Words on a page fit their box as `design.fit` says: grow, shrink, fill or fixed. Where they break is stored in the same
  step as the edit, so they break there after a reload, on another machine and in an export. Opening a slate writes nothing.
- `slateboxjs/design/content`: `layWords`, `wordsChange`, `coverCrop` and the rest of that work without a screen, for a
  server with fonts of its own.

### Changed

- A font the page does not declare is asked for after a note is drawn in it, or changed to it. Before, that took
  `slate.loadAllFonts()` or the inline editor.
- A note's words name their own font first and then the font most like it that every computer has (Arial, Georgia or
  Courier New), and are measured in that same list. When their font cannot be had, the drawing and its exports name the
  font on the screen. The note keeps the font it was given. A `fontFamily` list that brings its own fallbacks is drawn in
  those.
- A font that could not be had is asked for again by the next slate made in the page and by `slate.loadAllFonts()`. Every
  note drawn without it is drawn in it when it comes.
- A note changed to a font that is not here yet keeps its words until the font comes (3 seconds at most), then changes
  once.
- `slateboxjs/operations` in a browser bundle no longer carries the words that describe each key (`description` is
  undefined there). A server still has them from the start; a page that shows them imports `slateboxjs/operations/words`
  and calls `describeKeys`.
- With a script tag, the engine's note class is `window.SlateNode`. It was `window.Node`, which took the place of the
  browser's own and broke text on a path.
- `slateboxjs/canvas` fetches Optimize Layout the first time it is asked for, so the notes move a moment later.

- Guides while a note, or several, is turned by its rotate button, in the look of the drag guides: a dashed line through its
  middle at 0, 45, 90 degrees and so on (with Shift at each 15), one on both notes where it is parallel or square to
  another turned note in view, and one where an edge lines up. With `viewPort.snapToObjects` a pointer at speed is held
  within 3 degrees of them; going slowly reaches every degree, and Alt or `viewPort.alignmentGuides: false` turns them off.
- Two clicks or taps on the rotate button set a note to 0 degrees, as one undo step. Several notes turned as one are turned
  back as one, so a row is a row again; notes tilted one by one are set upright where they stand. The 0 key does it too
  (as Home does), and a selection's button now takes the arrow keys as one note's does.

### Fixed

- On a phone the years or months of a time line no longer lie over each other: where they have no room, every second, third or
  fourth is written, and every mark stays.
- On a phone narrower than 390 the name of a time line, and of its tray, no longer lies over its counter, and the counter stays on
  the board.
- The "?" key says so when the words for the keys can't be fetched, for instance without a network. It said nothing.
- 3D: a solid that lies wholly in a pocket stands on the pocket's floor, and both are as drawn. The pocket was measured from the top of
  that solid, so in the files it came out too shallow or was missing, and the solid was cut shorter.
- Words typed in a note and what the press that closed the field went on to do (a drag, a resize, a line, a stroke) are two steps for Undo,
  in the order they happened. The field's own loss of focus ended the press's undo step, so the words waited and went back with the drag.
- Moving the slate (two fingers, one finger on the bare canvas, the middle button) leaves an open text field open, so a phone keeps its
  keyboard.
- What is typed in a note is kept when the next press is on another note, a line or a handle. Those presses are cancelled, since a
  drag may begin with them, so the text field kept its focus and stayed open, and its words reached nobody. Any press on the slate
  outside the field now closes it first (`Editor.startInline`). What a host puts around the slate goes by the browser's own focus.
- A change to a board that arrived while one of its rule controls was pressed left every control on that board dead until it was drawn anew.
  The press now goes on with the control as it stands.
- An `update_nodes` that gives a note another size and place at once (a photo put in a circle) puts it there at once. Its size
  used to change at the old corner and its place slid after it, so for a moment every page showed the note where it is not
  stored. A note that only moves still glides.
- A host step refused for now (`HostStepOutcome` with `keep: true`) stays in the undo history: the next undo takes the step before
  it, and the refused one can be undone later. The same for redo. One that answers without `keep` leaves the history, as before.
- A host step can be undone after the connection went: what it needs is fetched early (`undoRedo.hostSteps()`), and where it
  could not be, the step stays and `onUndoRedo` hears `reason: "not-loaded"`.
- A note whose fill is a first slate's text of several colors with an angle before them (`90-#ffffff-#dbeafe`) is drawn at
  that angle, as Slatebox 1 drew it: counterclockwise from left to right, so 90 runs from the bottom up. It was drawn from
  black to its last color. All of its colors show, each at its own place where it says one (`#00ff00:20`), on the canvas, in
  exports, in the overview map and in 3D. What is stored stays as it is. A host reads such a fill with `olderFill`
  (`slateboxjs/operations`).
- A size that is meant stands: on a slate with a real size, or for a note given solid values (kind, thickness, depth, base),
  its words do not change its width and height on a load, an undo or redo, a copy or a teammate's page (a wall 8 deep with a
  name became 38 after an undo). Typing grows such a note only on a slate without a real size. Other notes grow as before.
- Undo and redo take back this person's own step only, also when others change the slate at that very moment: what the
  room, an agent or a host still draws is laid first, what arrives while the undo is drawn is laid before the room is told,
  and what the person changes themselves after pressing stays on top of it. An undo that changes nothing sends nothing.
- What is changed in the first moment of a slate, before its live room is asked for, reaches everyone who has the slate
  open, once. An undo in that moment takes back its own step only, and a redo brings it back.
- Copies of notes that were a group (Ctrl/Cmd+D, Ctrl/Cmd+V, `duplicateSelection`, `duplicate_nodes`) are a group of their
  own; they were in the group of the notes they came from. A copy of one note of a group is in none.
- A board's card let go is seen where it lands. The last card of a column went behind the board's columns until something
  else on the board was drawn again.
- Bottom-aligned words with their own line height that must shrink to fit a custom shape stay on the shape's bottom edge
  again, and no longer reach past the shape.
- The dots round a note that add a connected note no longer stay behind while the note turns or is resized. They go with the
  first real move (a press or a click on the rotate button leaves them alone), no other note shows its own meanwhile, and
  they come back when it is over, each beside its own side. The engine's own buttons over the note do the same. When a
  teammate or an agent turns the note, its frame now turns along too. When they turn or move it while someone holds its
  rotate button, the note, its frame and what takes its presses stay together; they came apart for good. The same goes for
  a note deselected before the button is let go.
- Several notes turned as one reach everybody with their angles. Teammates saw them move and stay upright until they opened
  the slate again.
- A click on the rotate button no longer turns the note by a degree. A teammate's turn past 180 degrees goes the short way.
- A locked note shows no resize or rotate handles when it is selected again, and could be turned and resized by them.
- Someone who opens a slate in a room keeps the notes a host saved after the room's last undo. They were gone from that
  person's screen, and from the slate at their next save, when the host stored the slate without its undo marker
  (`options.collabBaseline`). It takes a host that answers `onStoredNotes`; an undo says which notes it takes away
  (`removed` on `onSlateReplaced`), and a host that sends a whole slate of its own should say so too.
- A host can put an earlier version of a slate back while people have it open: `options.collabBaseline.all` on the document
  it stores says which restore it is, and `seen` how far the room went then. What the room held before is not drawn over the
  version, and what people do after is there for everyone, whatever their computers' clocks say. A page that was open before
  it keeps its edits, and its undo does not take the version away. `slate.collab.roomTime()` gives what a host's save is to
  say for `seen`; a host that kept it says it to a page that opens the slate with `slate.collab.sawTime()`, so that what
  the page writes is later even if the relay has dropped the room. The marker's `k` is `restored_` and its time.
- An undo, a redo or a style says what it changed itself, out of all the slate it holds: `did` on `onSlateReplaced`, by
  name (the notes added and removed, the options and lines of a note, the slate's options). A host counts those as its
  person's own change. Where a version was put back, a page that has it draws just those from a page that was open before:
  a note deleted by mistake and brought back there is back for everyone. A host that replaces the slate as a step of its
  person's own gets them from `slate.undoRedo.changesSince(before)`, with `before` from `slate.undoRedo.beforeRemote()`.
- Joining a room takes one round trip for its code, not three. What draws teammates' pointers comes with it, so
  `slate.collab.renderCursor()` is there once a room is joined.
- A note with very long text opens at once. Each line that was added measured the whole text again, so 9,000 characters
  took over a second to draw, and several seconds on a page. What is drawn is the same.
- A font is taken as here only when the page declares it, the device has it, or its file has arrived. Browsers answer
  `document.fonts.check()` with yes for a family nobody has, so such a font was never fetched.
- Words drawn before their font arrived are measured again in their own weight, style and script once it has.
- A font whose name has a word starting with a digit (Baloo 2, Source Serif 4) is drawn and measured in that font.
- `slate.png()` draws words in the page's own web fonts. A picture made from an SVG cannot see them, so they came out in a
  stand-in unless the host passed `embedFonts`.
- The overview map draws what a plan, another person or undo did: notes added, taken away, moved or recolored. It showed
  only the changes made by hand on that canvas.

## [4.3.2] — 2026-12-25

4.3.0 and 4.3.1 were never on npm. This version brings all of theirs to it; both are described below.

### Security

- **Security fixes: update as soon as you can.**

### Fixed

- With a live provider of your own (`collab.init({ WebsocketProvider })`) that has no `sync` event, what people change reaches
  the others. `synced` counts as well, and either event may come with nothing beside it, which means yes. With a provider that
  says neither, the page waits until something comes from the room, and 5 seconds more.

### What you may notice, coming from 4.2

- Live editing with `y-websocket`: two pages see each other's changes once a relay has answered. Two tabs of one browser with
  no server running, or a relay that only passes messages on, are not enough anymore: until the relay's first answer a page
  keeps its changes to itself, since the room may hold newer words. Your save callbacks get them all the while.
- Escape while typing keeps the words. It used to drop them.
- An icon (`svgContent`) uses only its own gradients, symbols and other parts, none from elsewhere on the page.
- A drawing with more than 100,000 elements is not drawn. What is stored stays.
- The static `Node.drawToolIcon()` is gone. It was in the types, never in the documentation.

## [4.3.1] — 2026-12-23

### Added

- `onWordsSeen` in a slate's events: tells the engine that a person had certain words of a note before, so that work they did
  offline is not taken for older than what the live room still says.
- `onStoredNotes` and `onTakenAway` in a slate's events: the notes the server has just handed over, and those this person
  deleted before the page was drawn (offline). A note whose page closed too early is kept, a deleted one is not. The app
  release that ships with this version answers all three; without the answers, such a note goes as before.

### Changed

- Escape keeps the words you typed. A note made from another note that you never used goes away.
- Escape in a note's text keeps what was typed, as Enter does; undo brings the old words back, and an emptied box leaves them as they were. A note made for the edit
  (`startInline({ fresh: true })`, and the notes the connect dots make) goes away when it is left empty with Escape,
  unless someone else has written in it or drawn a line to it. The note it was made from is selected again, with the keyboard focus for
  a keyboard user.
- An edit left as it opened (Enter, Escape or a press elsewhere) saves nothing, so it never puts old words back over someone else's newer ones. Enter and Escape that belong to an
  input method (Japanese, Chinese, Korean) no longer close the editor.
- An icon (`svgContent`) uses only its own gradients, symbols and other parts. One that pointed at a part of another note, or
  of the page around the slate, no longer shows that part: put the part inside the icon.
- An SVG picture held in its own address appears a moment after the rest of the slate; `loadJSON()` waits for it.
- A drawing or an SVG picture has at most 100,000 elements, and with the pictures it holds at most 250,000 parts (its tags, attributes and
  style declarations, about ten times the busiest drawing we know); a larger one is not drawn, and what is stored stays.

### Fixed

- What you change right after a slate is drawn, before its live connection is there, is kept more often and reaches
  your teammates sooner. A note they deleted stays deleted, and words of theirs that you had not seen are kept. On a slate
  that was changed in a page with an earlier version, a note added that early can still go missing.
- The same goes for a note added on a page that closed before its live connection was there.
- A plan drawn with `applySlateOperations` is one undo step, also when it takes notes away and makes them again. One Undo
  used to stop in the middle of such a plan, with only some of the notes there.
- Fitting a slate to the view, and every exported picture, take in the words on lines: words on a line that curved round
  beside the notes were cut off at the edge. `slate.lineWords()` gives a host those boxes.
- `slateLineLayout` keeps an arrowhead on its line: when a right-angled line went round to another side of a note, a
  picture drawn without a canvas showed the arrowhead loose at the note's corner. The canvas itself drew it right.
- An arrowhead points at its note on short lines too. Where a line's last run was shorter than its arrowhead (a thick line,
  or notes close together), the arrowhead could turn round and point away from the note, on the canvas and in pictures.
  The arrowhead at the end of a quadratic curve aims along the curve again, so it reaches its note, and a picture drawn
  without a canvas puts a short curve's arrowheads where the canvas does.
- A note moved again while it glides goes where the newest move puts it: an arrow key or an instant move is no longer undone
  by the glide, and a note caught by the hand on its way follows the hand. The callbacks of `node.position()` and
  `slate.applyLayout()` run once the note is at rest, also when another move replaced the one they were given to.
- A note that glides away from under the pointer (a card making room in its lane) takes its connection dots off the slate:
  for a moment they stayed where the note had been, and a press there started a line instead of taking the note.
- Slates open more reliably.
- Two icons on a slate whose own parts have the same names (a gradient called `a` in both) no longer take each other's colors.

## [4.3.0] — 2026-12-22

### Security

- **Security fixes: update as soon as you can.**

### Added

- `loadGuard`, exported from the main entry, says which load handling this engine has.

### Changed

- The built files (dist/) no longer carry the engine's trace lines (NODE_DEBUG, DRAG_DEBUG and the like): the main
  entry now leaves them out, as the canvas entry already did. `globalThis.SLATEBOX_DEBUG = true` prints them only in
  the source and dev builds. Warnings and errors stay. slateboxjs.mjs is about 850 bytes smaller gzipped.
- The hashed file names in dist/ now change whenever their bytes do: the pass that takes the blanks out of the main
  and canvas entries runs after the names are chosen, so it now counts in every chunk's hash. A file that kept an
  older name with new bytes could be skipped by an upload or kept by a long-lived cache.

### Fixed

- A drawing replaced by a photo stays replaced after Undo and Redo, and after the slate is opened again.
- Changes kept together with "Keep all" are taken back by one Undo, and every note goes back exactly where it was.
- Slates open more reliably.
- A double-tap on a note opens it for editing on a phone or tablet also when the taps rest on the glass for a moment or
  the page is busy, and two separate taps or clicks on a busy page are no longer taken for one double-tap: the engine
  goes by when the finger, pen or mouse touched and lifted, not by when its own code ran.
- Photos, gradients, shadows, glows and arrowheads are drawn, on the slate and in its exports, when a note holding an
  older drawing with a `<defs>` of its own comes before them. Nothing stored changes: a slate that did not show them
  shows them when it is opened.
- Words sit where they belong in Safari (on iPhone, iPad and Mac): top-aligned words no longer rise through the top of
  their note and centered ones no longer sit high, on the slate and in its PNG, PDF and SVG exports. Each drawn line now
  carries its text's baseline itself, which Safari needs; Chrome and Edge draw exactly as before, and nothing stored
  changes.
- A note with its own line height (`lineHeight`, as infographic titles and numbers have) no longer grows taller when a
  slate is opened, so opening such a slate no longer saves it. Its words are measured as their line height sets them,
  and never shorter than the ink of their letters, so descenders and accents stay inside the note. Typing still grows the
  note a line at a time, and a note stored taller keeps its height. Every other note is measured exactly as before.

## [4.2.1] — 2026-12-22

### Security

- **Security fixes: update as soon as you can.**

### Fixed

- A picture keeps its proportions on every note: a wide SVG picture is drawn, a picture on a circle is round inside its
  note, and a note given a new shape keeps its picture.

## [4.2.0] — 2026-12-20

### Security

- **Security fixes: update as soon as you can.** They cover a note's older drawings (`svgContent`), its links and its stored
  values. One visible change: a CSS `@keyframes` animation inside an older drawing stands still.
- Artwork filters are held to values a browser draws quickly: `stdDeviation` 0 to 50, `numOctaves` 0 to 4,
  `baseFrequency` 0 to 1, and at most `ARTWORK_LIMITS.maxFilterElements` (32) filter elements per artwork. Larger
  values are refused with a message, as every other artwork refusal is.
- A note's drag and resize ghost never draws its stored markup as it is: an artwork note's is rebuilt from its
  sanitized tree (`artworkMarkup`), and legacy `svgContent` that holds a script, an event attribute,
  `foreignObject`, animation, an entity or a `javascript:` address is not drawn (in the ghost or on the note).

### Added

- Alignment guides while notes are dragged (owner: "the guiding dashed lines that show alignment while dragging ...
  this used to be there", v1's `gridLines.js`). Thin dashed lines show where a dragged note, or a whole dragged
  selection, lines up with a nearby note's left, center or right (top, middle or bottom); rotated notes count by
  their bounding boxes. With snap to objects on (`viewPort.snapToObjects`) the drag snaps to a guide within 6 screen
  pixels (10 for a finger) at any zoom, and a guide in reach wins over the grid on its axis; with it off a guide shows
  only once the notes are aligned. Holding Alt (Option) holds the snap and the guides off for that move. Lines are one
  screen pixel wide at any zoom, local only (never broadcast, saved or undone), and gone on release; none on a
  view-only slate or in a presentation. `viewPort.alignmentGuides: false` turns them off. The code is its own chunk
  (core/alignGuides.ts), fetched on a note's first drag: the old snap-to-neighbors scan moved into it, so the canvas
  first load is 229 bytes smaller.
- `camera.bounds(box | null)` keeps the view inside a box (world units) while a host lets people explore, for
  example a course stop: every pan and zoom (wheel, drag, pinch, touch, the zoom calls) stops at the box's edges, and
  zooming out stops at the whole box. `null` restores free movement; `camera.bounds()` reads the box. The camera's own
  flights are not held. `viewboxWithin(vb, box, view, side?)` is the maths behind it. A slate that never sets a box
  is unchanged.
- `slate.claimArrowKeys(handler | null)` lets a host take the arrow keys over from the canvas (a presenter's Next and
  Back). The handler gets each arrow first; returning true keeps the key from the canvas (no focus walk, no nudge),
  anything else leaves it to the canvas as before. A selected governed note's own keys still come first.

### Changed

- Smaller first loads, nothing a slate does changes. slateboxjs/canvas fetches a group selection's rotate knob on the
  first group selection, and the knob's drawing with a selected note's handles. Both entries fetch the coordinate
  readout (the top-level `showCoordinates` option) only for a slate that turns it on. The main entry fetches the
  room's half of collaboration once the page is idle, or at `collab.init()` if that comes first, as slateboxjs/canvas
  already did. Gzip of the files a page loads first, whitespace taken out: slateboxjs/canvas 3,477 bytes smaller,
  slateboxjs 4,584 bytes smaller.
- A large slate loads in time that grows with its size, not its square. A sliced still (`renderStill` with `slice`)
  loads its slices as pieces of one load (`loadJSON`'s new `partial` option, then `Slate.settleLoad` once), keeps no
  undo history (a still is read-only: no snapshot, no baseline), and places each note once (the slices after the
  notes pass `linesOnly`). Every load now puts the lines under the notes once, as it ends, instead of once per line
  and once per note placed; a note's defs are found by the page's id index; arrowheads find the canvas's `<defs>`
  once. Measured in jsdom: a 2,000-note still in slices of 24 draws in about 2 seconds (before, 500, 1,000 and 2,000
  notes together did not finish in 10 minutes); 400 notes went from 4.8 s to about 0.3 s. The per-note creation debug logs are gone (about ten console lines per note).

- Editing inside a group (owner report on an infographic copy, 2026-12-07). A double-click on a grouped note with
  words enters the group and opens that note's editor in one gesture; on a note with no words (an icon, a badge) it
  enters the group on that note. A slow second click on a member of a selected group, or Enter on the selected
  group, enters it on that member (Enter picks the note last under the pointer, else the first with words). Escape
  steps back one level at a time (editor, note, group, nothing). The entered group is outlined (a dashed
  `.sb-entered-group` rectangle, 1.5 screen px) and `events.onGroupEntered(groupId | null)` tells the host on the
  way in and out (local to the viewer, never sent to the room). The facade gains `getEnteredGroupId()` and
  `exitGroup()`. A read-only slate never enters a group.
- Plug dots: a member of a group shows them only once its group is entered, an infographic's page never does
  (`capabilitiesOf` answers `canConnect: false` for it, selected or not), and every dot is 9 screen px on an 18 px
  hit circle (a touch keeps its 14 px reach), 12 screen px out from the middle of its edge at every zoom (they were 16
  canvas units, 35 above the note, so they grew with the zoom and sat on the next row). A zoom re-sizes the dots
  shown. The ghost a hovered dot shows (`plugPreview.ts`) arrives when a note first draws its dots, not with the
  canvas first load.
- TypeScript: `ValueSpec` (operations keys) gains a `custom` member. A consumer that switches over `ValueSpec.type`
  exhaustively needs a `custom` case; this is why the next release is a major.

### Fixed

- A shape with a shadow, a glow or any effect is drawn whole in Firefox, and its shadow whole in Safari. The filter sat on
  the shape's nested `<svg>`, whose filter region Firefox measures in viewBox units and draws in canvas units: a shape
  larger than its viewBox (a 290 px ellipse, a sticky note) was cut off, on the canvas and in exported SVG and PNG files,
  and an SVG file drawn by librsvg was cut the same way. It now sits on a group inside (`core/shapeFilter.ts`);
  `note.backgroundRect.attr("filter")` reads and writes it as before. The canvas in Chromium is unchanged.

## [4.1.0] — 2026-12-03

A minor release: freehand ink, the board card look, connecting lines under the notes, and a phone touch-pan fix.

### Added

- Freehand ink: a pen, a highlighter and an eraser. A stroke is a note whose outline is the stroke, so it is saved,
  shared live, undone (one step per stroke), grouped, exported and deleted like any note, with nothing new in the
  slate format. The pen line is wider where a stylus presses harder; a highlighter is even and see-through.
  - `startInkTool(slate, { tool, color?, size? })` (main entry only) turns the tool on and returns a handle
    (`update`, `stop`). While it is on, a press on the drawing draws instead of selecting, dragging or panning; once a
    pen has drawn, fingers pan and pinch; the eraser (or a pen's eraser end) rubs strokes out; Escape stops it.
    `events.onInkToolChanged` tells the host (`null` when off).
  - `tidyInk(slate, nodes?)` turns pen strokes that look like a box, oval, triangle or diamond into that shape, ready
    to type in, and straightens a nearly straight line, as one undo step. Handwriting and squiggles are left alone.
  - No-DOM helpers, also in `slateboxjs/operations`: `INK_TOOLS`, `INK_DEFAULTS`, `readInkValue`, `inkNote`,
    `isInkNote`, `readInk`, `recognizeInk`, `tidyInkOptions` and their types.
  - Operations: `add_nodes` takes `ink` (`{ points, tool?, color?, size? }`), and a new kind `tidy_ink
    { target, ids? }` tidies strokes in place (connectors follow). `readNote` reads ink and the summary marks ink notes.
  - `slateboxjs/canvas` is unchanged: it draws strokes, never authors them.

### Changed

- Board cards wear the card look by default: the sticky note's paper (`#fdeea6`, the sticky preset's Lemon) with
  dark words, a 2px edge in a deeper shade of the fill, rounded corners (10) and a soft drop shadow
  (`DEFAULT_CARD_LOOK`, exported with `cardEdge` from `slateboxjs/workshops/model`). This covers the kits' plain
  cards (a pipeline's deals, a budget's lines, a nested board's and a 2 by 2's ideas) and a board of columns on a
  slate that names no card look (`workshopStyle` with no notes, or no style at all). What a person or host chose is
  kept: a card made from a note, a slate's own first note, a host's named fill, words, type, border and corners, a
  board's appearance, and a kit's own fills (a role, a red lane, a launch plan's bars, a grid sheet's tiles). Lanes,
  captions and the type are unchanged.
- A kit board's plain cards (a pipeline's deals, a budget's lines, a 2 by 2's ideas) follow the slate's own notes as a
  board of columns does (`style.card`: their fill, words, type, edge and shadow), then the host's colors, then the
  card look. A slate of blue notes gets blue deals, not Lemon ones.
- A board made before the card look keeps its look: a host passes `plainCards: true` in the board's style (or to
  `workshopStyle`, `workshopCardLook`, `drawSlateBoards` and `renderStill` in `slateboxjs/boards/still`) and its cards
  are drawn exactly as before (no card edge, no shadow). The app passes it for slates made before 2026-12-01.
- `cardEdge` is the lightest shade of a light fill, from 62% down, that stands at least 3:1 off the fill (WCAG's
  non-text contrast): Lemon's edge is `#90885f` (3.06:1 on the paper, 3.58:1 on white; was `#9d9467`, 2.6:1 on the
  paper). A dark fill's edge is 62% of it, as before.
- A card takes the shadow of the slate's note it follows (`postItNote`, `dropShadow`).

### Fixed

- One engine per page. Meteor (and any resolver without `exports` support) read the subpath stubs, which were
  CommonJS, so an app shipped `operations.cjs`, `shapes.cjs`, `lines.cjs` and a `ShapeRegistry` chunk beside
  `slateboxjs.mjs`: two copies of the operation contract and the shape registry (about 69 KB brotli on the app's first
  page), and two registries. Each subpath stub is now a directory whose `package.json` names the ES file as `module`
  (the CommonJS file stays `main`, for a server). `slateboxjs/operations`, `/shapes` and `/lines` are built with the
  main entry, so their ES files import the chunks the main entry loads instead of carrying copies; their CommonJS
  twins still stand alone, so a server that requires `slateboxjs/operations` gets no DOM code. An app's first load
  (slate, model, operations, shapes, lines) drops from 477,393 to 389,538 bytes gzip. The main UMD file
  (`slateboxjs.js`) is built on its own (`vite.umd.config.ts`).
- Two copies of the package (ES and CommonJS, or two installs) share one set of registries: the workshop rules, the
  rulebook and the named shapes live on `globalThis[Symbol.for('slateboxjs.workshops.registry@4')]`. Rules loaded
  through `slateboxjs/workshops/rules` are no longer "not loaded" in the other copy, and a shape registered through
  one copy draws through the other. (`slateboxjs/canvas`, a page's only engine, keeps its shapes to itself.)
- A right click on a note no longer counts as the first or second click of a double click: a left click and then a
  right click within 400 ms opened the note's text editor. Only the primary button clicks; the right click opens the
  context menu, and the note still drags.

- Connecting lines paint under the notes. A fresh open drew a slate's lines over its notes, because the lines group
  was created after the notes had loaded. The canvas now keeps one order, back to front: background, frames, lines,
  notes and board cards, handles; it is restored after load, undo, redo, a sync from the room, a drag or a note sent
  back. Presentation and SVG export keep it.
- On a phone, a finger keeps panning when the note under it is redrawn mid-gesture (a late room sync after a reload,
  or a collaborator's edit). The touch pan now also follows the finger on the element it started on.
- A note whose shape is redrawn (a budget board widening a column) keeps its shape effect, such as a card's shadow.
- A rounded rectangle picked in the app (the note toolbar, Add, the shape pane) has exact 10px corners too. Those
  pickers store their icon's path scaled to the note ("M7 4a3 3 0 0 0-3 3v10…" at any scale, as arcs or as the cubics
  Add converts them to), not `"roundedrectangle"`, so 4.0.1's fix never reached them and a wide note's corners still
  stretched into long ellipses, live while resizing and on every reload. `resolveShapePath` now recognizes that outline
  (`isPickerRoundedRect`) and draws it as `"roundedrectangle"`: on the canvas, while resizing, in the minimap, the
  plug preview and the SVG export. Notes already saved this way are fixed when drawn; their stored shape is unchanged.

### Performance

- The card look (`cardEdge`, `DEFAULT_CARD_LOOK`) leaves the first-load `slateboxjs/canvas` bundle; only the boards
  and the workshop model import it. The rule that rests shadows while the view moves is one line of
  `slateboxjs.css` (`svg[data-sb-moving]`), so a host without the stylesheet keeps its shadows and an export taken
  mid-pan shows them.
- Past 40 shadowed shapes (`SHADOWS_REST_FROM`), the shadows are set aside while the view pans or zooms (wheel, drag,
  pinch) and come back 180ms after it rests. A CSS drop-shadow on every card made each frame of a pan repaint them
  all: with 400 shadowed cards in Chromium, the 95th-percentile frame was 17ms against 9ms without. (A shared SVG
  `<filter>` referenced by url was slower still, 25ms, so the shadows stay CSS.) An export taken mid-pan keeps them.

## [4.0.1] — 2026-11-30

A patch release: no code changes. The npm page now says what the engine is.

### Changed

- The package description and keywords name Slatebox, the open-source whiteboard the engine powers,
  live collaboration over Yjs and the plan format agents edit slates with; the homepage is
  docs.slatebox.com. Keywords add diagram, mind-map, whiteboard, flowchart, presentation,
  collaboration, yjs, svg.js, typescript and open-source.
- Development dependencies patched for advisories (rollup, postcss, nanoid, source-map-js, vite).
  The published bundle is unchanged in behavior.

## [4.0.0] — 2026-11-30

A major release: the theme system is removed (a slate's style replaces it) and Node 22 or later is
required. Rounded rectangles have exact 10px corners at every size. Published to npm from GitHub
Actions with npm provenance (Trusted Publishing), from tag `v4.0.0`.

### Added

- A slate background can be a gradient at an angle or a picture. `update_slate { background }` takes
  `{color, gradient: {type, colors, direction?, angle?}}` (angle 0 to 359, linear) or
  `{color, picture: {url, fit?: cover|contain|repeat, dim?: 0..0.8}}`; a picture is an https address or a path this
  app stored (never http, data: or `//`). Stored as `backgroundGradientAngle`, `backgroundImage`, `backgroundSize` and
  `backgroundDim`; `readSlate().background` reads them back. The canvas centers a picture, covers, fits or tiles it,
  and lays the background color over it by `dim` so notes stay readable; the address is always quoted in `url()`.
  SVG export draws a gradient at its angle. A slate that wears a style keeps the background in its record
  (`overrides.bg` and `overrides.background: {gradient} | {picture}`), which `checkStyle` accepts.

- A slate wears a style: `update_slate { style: {id, overrides?: {bg, palette, fonts}, v} }` (or `null` to take it off)
  records which style the slate wears, checked by `checkStyle`, stored as `options.style`, serialized and read back
  (`readSlate().style`, `toSlateDocument`). The look itself is real slate content: the background, the notes' fields
  and the style's art as notes marked `options.styleRole` (read as the `styleRole` note field). The styles' faces
  Anton, Space Grotesk, Fraunces and Inter join `DEFAULT_FONTS`. SVG export draws the slate's own background (color or
  gradient) as `rect[data-background]` unless `noBackground`, so a dark styled slate exports dark.

### Changed

- Node 22 or later is now required (`engines.node` is `>=22.0.0`). **Breaking** for consumers still on Node 18
  or 20.

### Removed

- The theme system: `Theme` (and `window.Theme`), `applyTheme`, `slate.applyTheme()`, `buildNodeStyleFromTheme`, the
  `ThemeStyle`/`ThemeDefinition` types, the `themeId`/`basedOnThemeId`/`syncWithTheme`/`eligibleForThemeCompilation`
  slate options and the `onSlateThemeChanged` package. A slate's style (above) replaces it; the app styles a slate by
  writing its notes, so no engine theme runs at draw time. **Breaking:** 3.1.3 (on npm) still has the theme API, so
  the release that carries this removal is a major version.

- Moving a card anyway: a drop the rules refuse on a lane board or a map is offered as "Move anyway" / "Cancel" with
  the rule's sentence (`confirmOverride`, `overrideBy` on `attachWorkshop`; `WorkshopChangeEvent.override`). Confirmed,
  the card moves marked with who and when (`WorkshopCard.override`, shown on the card as "Moved anyway by Sam ·
  23 Nov"); a board's rulebook never refuses it going back where it came from, and the host's Undo (the board it
  replaced) puts it back in one step. Dragged back by hand on a map or past a lane's own limit, it is asked again. `workshopOverrideCandidate`,
  `workshopHardLimit`, `workshopStampOverrides`, `workshopOverrideLine`; `move_card` takes `override: true` and a
  refusal says `overridable`; `checkWorkshopMove` answers `refused.overridable`.

- Moving a card anyway on every smart component, with what it means on each board so its numbers stay true: a
  pipeline's deal may skip stages, leave Won or fill a stage past its limit (the forecast counts it where it is;
  `pipelineStageOver`, the caption says "over its limit of 3", drawn in red); a budget's line item may go to a team
  without the money (`budgetOver`, "over budget by $120k", in red; an over team gives no money away); a launch or
  hiring plan's task may move past a lock, a freeze, an overlap, a slip that stops, the line or the runway floor, or
  start before what it waits on ends (`set_task` with `override: true`, a lag below 0, never before the plan's first
  day; the finish, critical path and runway are worked out again; `brokenWaits` is drawn as a red dashed line); a
  nested board's card may go under a parent its rules forbid (`nest_card` with `override: true`; `checkNestMove`
  answers `overridable`). The mark records what else changed (`WorkshopOverride.was`: lag, duration, parentId) so one
  Undo puts it back. Kits offer the edit on a refused drop or grip (`refusalAt` / grip `override`;
  `WorkshopOverrideAsk.to`, "to start day 14"), and onChange hears `{ override: true, edits: [that edit] }`. A refusal
  says `overridable` whenever the same edit with override would be made. Keyboard: Left and Right toward a lane that
  refuses the card ask about that lane; a lane it may never go to is said aloud and passed over, never skipped in
  silence. Hard limits stay refused: release plans, startup experiences, a won deal with no amount, a start before
  the plan's first day, a card under itself or nested in the tray, counts and ranges.

- After a move made anyway (review of 2026-11-23): a list of edits reports every move it made anyway, by edit, even
  when a later edit of the list moves the card on (`WorkshopEditReport.overrides`: index, card, lane, lane it came
  from, sentence), so a host's confirmation gate can't be stepped around in one batch. An ordinary edit keeps a card's
  mark while the card still stands past a rule (`workshopShedMark`; `BusinessBoardRules.pastRule`, a plan's late task
  or one that starts before what it waits on ends): a late task can be nudged earlier or moved to another team. A
  team over its money may lower an item's cost (never raise it), and its refusals say "Design is over budget by
  $120k.". A refusal that may be made anyway gives the sentence the mark would keep, naming every rule the move
  breaks (`timeProblems`, `planProblems`: a plan's task and what waits on it; a pipeline's stage skipped and full), and
  `WorkshopChangeEvent.reason` carries it to the host so a server can ask again when its board would break another.
  A budget's header says "1 team over budget"; its caption and a pipeline's put "over …" on a line of their own, and
  a marked card is a line taller. A hiring plan's dialog names the day the hire starts work (`overrideWords`, kit
  `taskWords`); a hard line spans to a task moved past it; a bar slid past the board's side asks instead of becoming
  a note; a drag far before the plan's first day asks for the first day. Keys: Cancel, then the same arrow again,
  passes over the lane declined. A card going back where it came from by an ordinary edit is held to the rules as
  they are now (only the lock it returns to and a slip that stops are not asked). The mark's date is the viewer's day.
- **First-class undo and redo.** `slate.undo()`, `slate.redo()`, `canUndo()`, `canRedo()`, `undoRedoState()`
  (`{ canUndo, canRedo, undoLabel, redoLabel }`) and `onUndoRedo(listener)` on the engine's slate and on the v1
  facade alike, plus the host event `onUndoRedoChanged(state, outcome)`, for a host's own Undo and Redo controls.
  Each undo or redo tells its listeners what it did (`{ action, done, skipped, message }`).
- **A host's own steps in the same history** (`slate.recordHostStep({ label, undo, redo })`): a board's change
  saved on the host's server is undone and redone by the host, between the drawing's steps. A host step that
  cannot be undone answers `{ ok: false, message }`: the message is told, and the step is not offered for redo.
- `slate.othersChange(change)` draws someone else's change (an agent's saved run) without making it a step of
  this person's, taking it into their history so no undo of theirs takes it away; `slate.ownStep(change)` draws
  a change of this person's own that the server already holds (a Keep, an import) as one step.
  `applySlateOperations(…, { as: "own" | "others" })`; a run drawn with `send: false` is "others" by default.

### Fixed

- A rounded rectangle's corners are exact at every size: each is a quarter circle of 10px (`ROUNDED_RECT_RADIUS`,
  clamped to half the shorter side), drawn as arcs in the note's own pixel space when it is drawn, resized, grown to
  fit its text, previewed and shown in the minimap, so a wide note's corners are no longer long ellipses and its border
  is no longer thicker on the short sides. A 100 x 60 note looks as before. `ShapeDefinition.pathAt(width, height)` lets
  a registered shape draw itself at a note's size; `roundedRectPath(width, height, radius?)` and `shapePathAt(def,
  width, height)` are exported from `ShapeRegistry`.
- Undo with a workshop card selected kept it selected on its new copy again: a whole-slate replace (`NodesManager.clear()`)
  puts a selected note's outline, plugs and cog away but leaves the selection for `notifyNotesReplaced` to drop, after
  the workshop has read it (it was deselected mid-replace, and the host was told nothing was selected).
- A launch plan's held or refused grip keeps its words above every note: a selection outline drawn after them (the
  grip, selected where it glides back) no longer covers them.
- On a phone a launch plan's arrow turns in the gap between rows and comes down into its task's bar, clear of the start
  grip, so a tap along it selects the link instead of grabbing the grip.
- A board with no header controls (a budget, a release plan, a decision board) reserves no room for them: its lane
  names keep the column's width and height (13px or more on a phone) and its captions ("$200 · 1 placement") one line
  above the first card.
- Ctrl+Shift+Z redid nothing where the browser reports the capital letter (Windows, Linux, Firefox): the key is
  read in either case, and by its place on a keyboard whose letters are not Latin.
- A drag, a resize or a rotation held still for longer than the burst's pause became several undo steps: a press
  on the canvas is one step, recorded when the pointer is let go.
- Undoing the first rotation of a note left it rotated: a record shared the note's `rotate` with the live note.
  Records are plain copies, and a restore draws from a copy of its record.
- A run someone else saved (an agent's edit, another page's import), drawn on this canvas, became a step of this
  person's own: their next undo took the agent's work away for everyone.
- A step of this person's that someone else has since changed entirely is passed over by undo and redo, which say
  so ("Someone else changed that since, so there was nothing of yours to take back there.").
- A lane's rename is no longer an empty step of the drawing's history: the host records it with the board's
  other changes.

### Added

- `slateboxjs/canvas` fetches the undo history and the keyboard as a slate starts, and the right-click menu and the
  video-address paste only for a slate that can be edited, so first-class undo and the media notes leave its canvas
  chunk within its ceiling (624,946 / 171,208 bytes against 640,000 / 174,000). A host's `onUndoRedo` given before the
  history arrives hears it when it does. The main entry is unchanged: every part is there at once.
- `slateboxjs/canvas`: the canvas alone (`Slate`, and what agents show), for a page that draws slates. It registers
  the same SVG.js plugins as the main entry and draws a slate exactly as it does. Its first load is 124,479 bytes
  gzip served without whitespace (the main entry: 153,230), held to 138,000 by `npm run check:budget`. Its line tool
  loads on the first `startLineFrom`, and its bird's-eye view only for a slate that asks for it. The main entry is
  unchanged: every part is there at once (`src/core/mainParts.ts`).

### Changed

- Every library entry says a slate holds up to 8 boards side by side (`multiPerSlate: true`; its first limit is
  "Up to 8 boards on one slate, side by side; past that, it opens on a new slate." in place of "One board per
  slate for now…"), as the app now puts many boards on one slate (boards S4a).
- A whole-board save that changes the board's kind is refused in words that hold for a slate of many boards:
  "This board is a lane workshop, and it stays one. Put another kind of workshop on a board of its own." (was
  "This slate holds a …, and it stays one. Start a new slate for another kind of workshop.").

### Added

- **Groundwork for many boards on one slate** (nothing changes for a slate of one board). `attachWorkshop`
  takes `scope` (notes named `<scope>:<name>`; `main` or none keeps today's names) and `avoid` (boxes a
  note put beside the board stays clear of); `workshopNodeIds.of(scope)`, `workshopToSlate({ scope })`,
  `workshopPresentationScenes(board, { scope })`, `workshopBoardScope`, `workshopScopedId`; `workshopReserve`
  (the room a board needs) and `workshopFreeSpot`; `catalogFits(id, { many: true, boards })` with
  `maxBoardsPerSlate` (8). An undo that brings back a note takes the card only off the board that took it.
- **A card's line joins notes and cards on its own board** (many boards on one slate). A line drawn between two
  boards' cards is refused with that sentence (said once, by the board at the line's start), and a note joined to
  one board's card stays a note when dropped on another board, saying the same. A note with a line ending free on
  the canvas keeps it on any board, scoped or not.
- **A camera that flies** (`slate.camera`, also on the v1 facade as `slate.camera`). `flyTo(target, opts)`
  eases the viewbox to a box, a set of notes or a camera state: `arc: 'prezi'` interpolates the zoom
  in log space with a pull-back that grows with the distance (zoom out, travel, zoom in), `'direct'`
  glides, `'cut'` jumps; `roll` rotates a roll host (`configure({ rollHost, hostSide, viewport })`)
  with the screen offset mapped through the roll; `reduced: true` cuts level; `signal` or a newer
  flight aborts one (its promise rejects with an AbortError). Pure helpers `cameraFor`,
  `cameraBetween`, `viewboxFor` and `flightDuration` are exported. Nothing is saved or sent: the
  viewbox only. Used by the app's styled presentations.
- **`imageFit: 'cover'`**: a note's picture crops to fill its shape (a masked photo, a blob) instead
  of letterboxing. The option is saved with the note; the default stays `contain`.
- **`textInset`** (`{ left, right, top, bottom }`, shares of the note's box, each 0 to 0.45): a
  custom shape's inner safe area for text, applied inside the shape's text area (`textBox`) when it has one. Wrapping, the auto-fit and the text's centre use the inner
  box, so a chevron's notch or a bubble's tail never clips a label. A camera frame with roll is now
  fitted by its rotated extent, so a landed roll never cuts a corner note.
- **Impact × effort, the reorg & hiring sandbox and goals & owners** (`slateboxjs/workshops/nestPlus`, loaded with
  the nested boards). A `matrix` layout (`nest.axes`, `score_card`, rule `quadrant`), yes/no fields (`add_field`
  `flag`) with rules `parent` and `contains`, and owners (`nest.owners`, `card.owner`, `add_owner`, `set_owner` with
  `carry`) with rule `sameOwnerAs` (`mode` `warn` | `ask` | `carry`; a server carry that differs from the page's is
  refused). The nest kit draws the square (a phone keeps it square) and a row of teams to drop cards on. Catalogue:
  `impact-effort`, `reorg-sandbox`, `goals-owners`, each with rule phrases first. See docs/native-workshops.md.
  A whole save of these boards is made again exactly as shown: a card given a team before it had one, a card added
  and scored at once, and a card added under a card whose team changes in the same save. `contains` holds a team
  to it only when the change leaves it short (a manager with no one under them yet is added before their designer), and
  `sameOwnerAs` only a change of place or team.
- **A card's line may end free on the canvas** (owner 2026-11-22: a note with a line ending on empty
  canvas was refused by a plain lane, "should not be restricted"). A note becomes a card whatever its
  lines: a free-ended line comes with it and keeps its point (`WorkshopLine.targetPoint`, held by the
  card), drawn and saved like any card line, and goes back to the drawing with the note. A card's line
  end let go on empty canvas now stays free there (one change), and can be moved or joined to a note
  later. Business boards still take no lines.
- **Line ends on cards (line editing with connected cards).** A pinned line end travels with the
  card and back (`WorkshopLine.sourceAnchor` / `targetAnchor`, spots in 0..1 on the note's edge),
  and pinning a card's line end is saved with the board. Moving an end of a card's line is one
  change keeping the line's id (to the drawing when no card is left at either end).
- **Content never refuses a trade.** A card's words are kept verbatim, markup included (control
  characters go); a picture held in the page goes with the card for the host to store; a note whose
  id a card cannot have gives the card a fresh id and comes back under its own (`card.noteId`,
  `workshopNoteIdOf`). Lines may name older notes. The 24-card cap now says it is the board's size
  limit. A trade record to a note carries the note's lines (`NoteTrade.lines`), and a record kept
  under another key names its note (`NoteTrade.id`).
- **Any note becomes a card.** A lane no longer refuses a note for its words, look, shape, picture
  or link: an empty note is an empty card (cards may have no words; `add_card` without words and
  `rename_card` to nothing make one), long words are cut to 80 characters on the card and kept whole
  for the note, and a picture (web address) and a link are kept (`card.asNote.image`,
  `card.asNote.link`). New helpers `workshopCardLabelOf`, `workshopKeepsPicture`, `workshopKeepsLink`.
  Only the board's own rules and someone else's change refuse a trade (see docs/native-workshops.md).
- **Cards keep their lines (connected cards).** A note joined to other notes by lines now becomes a
  card when it is dropped on a lane, and keeps its lines; a card dropped on the canvas becomes a
  note with them. On a board of plain lanes cards have their connector plugs like any note: lines
  are drawn from a card to a note, from a note to a card and between cards, and are restyled or
  taken away like any line. A card's lines are the board's: `Workshop.lines` (validated, up to 96,
  ends named by card id or note id), held on screen by the card's note so the drawing never saves
  them. New change shapes `{ line: { set } }` and `{ line: { remove } }`, `noteToCard.lines`; model
  helpers `workshopCardLines`, `workshopLinesOf`, `workshopLineRefusal`, `workshopWithLine`,
  `workshopWithoutLine`, `workshopNewLine`, `workshopRenamedLines`, `workshopWithoutCardLines`; edit
  kinds `connect_cards`, `disconnect_cards`, `connect_note`, `disconnect_note`, and `remove_card`
  takes the card's lines; drag-policy hook `onLine`. The drawing no longer saves a connector whose
  other end is a note a host draws, and removing a note takes every line to it whatever the line's
  id. The lane no longer refuses a note for its lines ("A note joined to other notes by lines stays
  a note" is gone).

- **Agents on the canvas** (`slateboxjs/presence`). `createAgentPresence(slate).set(records)`
  draws each agent run as a hexagon with a pointer, a named tag and its plan, above the notes. It
  is its own entry, so a slate no agent works on never loads it; the canvas entry keeps only the
  small text helpers (`AGENT_PALETTE`, `agentStepText`, `agentChecklist`, `visibleAgents`). The
  pointer rests inside a corner of the note it works on, and the tag goes on the side that stays
  in view and off the note's words (`agentTagSide`, `agentAnchor`).
- **Business boards: a launch plan, a sales pipeline and a budget.** Three new workshop kinds
  (`kind: 'launch-plan' | 'pipeline' | 'budget'`), drawn as native notes by `attachWorkshop`.
  A launch plan schedules tasks (`duration`, `lag`, `dependsOn`) in team lanes, derives every start
  (`scheduleLaunch`), finds the critical path and keeps every task ending by `launch.day`. A
  pipeline moves deals forward one stage at a time (back to any open stage), wins only a priced deal
  from the stage before Won, holds stage capacities and forecasts Σ amount × chance against
  `forecast.target`. A budget splits `budget.total` between teams (`allocation`, `floor`, `cap`):
  it always balances, and a team's line items must fit what it was given. The rules are pure
  functions in `slateboxjs/workshops/rules` (`validate*`, `plan*Move`, `*Refusal`, `*Caption`,
  `*Limits`, `sample*`, `readNoteNumbers`), not in the model a plain slate loads: they plug into
  the model's gate when they load (a server imports `slateboxjs/workshops/rules`, a browser gets
  them with the kits from `slateboxjs/boards`, the same code), and until then the gate refuses
  these boards (`workshopRulesLoaded(kind)`). They are shared with the server through `validateWorkshop` and
  `applyWorkshopEdits`, which gains `set_task`, `link_tasks`, `unlink_tasks`, `set_launch_day`,
  `set_amount`, `set_target` and `shift_budget` (`add_card` takes `duration`, `lag`, `waitsOn`,
  `amount`); a refused numeric edit returns `limits`. `WORKSHOP_BOARD_KINDS` names every kind for a
  schema. Notes trade with cards on these boards too: the days or amount written on a note
  (`readNoteNumbers`: "Copy 3d", "$45k", "€1.2M") become the card's, and a card leaves as
  "Copy · 3 days".
- **`slateboxjs/boards`: what a slate needs to draw and play a business board, loaded only for
  one.** `kitFor(kind)` gives `attachWorkshop` its `kit` option: where every note goes (desktop and
  a narrow phone arrangement, `boardLayoutFor(width)`), a board layer (`createBoardLayer`: day grid,
  arrows that unlink on click, critical path, launch-day line, forecast bar, budget fills and the
  reason a held handle stopped, under the board's notes), Dragology specs run headless (bars slide,
  stretch and link; deals and line items go to the nearest legal stage; budget dividers move money
  with `varyFunc`), 44px handle notes and arrow-key edits. Every change commits through
  `applyWorkshopEdits` and reaches `onChange` with `change.edits`, so a server applies it to its
  own board and two people changing different tasks or deals both keep their change.
  `attachWorkshop` refuses a business board given no kit. `npm run check:budget` holds the built
  entries to their size ceilings and checks the boards and Dragology stay out of the eager entries.
- **Notes and cards trade places by being dropped.** On a board of plain lanes, an ordinary note
  dropped on a lane (or nudged onto one with the arrow keys) becomes a card there under the lane's
  rules, keeping its words, look and id; a lane that refuses it sends it back and says why. A card
  dropped on empty canvas, or staged past the first or last lane from the keyboard and committed
  with Enter, becomes an ordinary note saved with the drawing. Each is one undo step that undoes
  both the board and the drawing. A note keeps its lines either way (see connected cards). New change
  shapes `{ cardId, laneId, noteToCard }` and `{ cardId, cardToNote }`; model helpers
  `workshopTakesNotes`, `workshopNoteCandidate`, `workshopNoteRefusal`, `workshopCardAsNote`,
  `workshopCardAsNoteRefusal`, `workshopCardLookOf`; drag-policy hooks `onFreeMove`, `onFreeDrop`,
  `undoState` and `onUndoRestore`; `slate.beginHostStep()` / `endHostStep()`.
  Several notes carried together onto a lane become cards there as one step, or all go back with
  the reason (`onFreeGroupDrop`); a note whose words are typed on a lane is dropped there
  (`onFreeTextCommit`). A card keeps what its note had that a card does not show (`card.asNote`:
  line breaks, shape, size, picture, link) and gives it back on the way out. An
  undone trade says where the card goes back (`noteToCard.before`). `onChange` may answer a trade
  with `'taken'` (someone else made it first): this person's copy of the note goes and nothing is
  brought back; a refused trade never takes away a card the host has drawn since.
  `board.toCanvas(cardId)` takes a card off the lanes as a note beside the board.
  A trade is the server's to decide, and the room follows it. The host tells the slate the trades
  its server stored with `slate.settleTrades(trades, revision)`. Each entry is the newest trade of
  a note: `{ r, as: 'card' | 'note', note? }`. The host also puts the stored slate's trades on the
  document it loads (`options.collabTrades`).
  - While the room has not been told of a note's trade, nothing it says about that note is applied,
    on load or live. The stored slate, or the trade itself, decides what the note is.
  - The page that made the trade tells the room once it is saved. If that page went away first,
    any client that has the room tells it a moment later, in one step: the note's packages go, the
    note as drawn goes in, and an `onNoteTraded` record is written. That record survives undo
    replacements.
  - `slate.tradesThrough()` gives the revision the screen has drawn trades through, for the host's
    drawing save.
  - `slate.keepTrade(id)` draws a note as the server has it, after this person lost a same-trade race.
  - The room's half of a trade is marked (`traded: r`). A screen that drew the note from the
    server's record (the trade itself, or the stored slate it loaded) takes the half's copy when it
    arrives, so a move or edit the trader made before its answer came back reaches everyone.
  - An undo's replacement names the notes whose trade its writer still had on its way (`held`).
    Every other screen, and the next to load, keeps those notes as they are until that trade's own
    half arrives: an undo whose trade never reached the server no longer takes the note away.
  - A screen that handed its host a change in the 5 s before it rebuilds from someone else's undo
    hands the host the slate again (`onSlateReplaced` `superseded`), so a save made without that
    undo does not stay the stored slate.
- **A host can keep provisional notes out of exports.** A drag policy may give a note
  `exportable: false` (the default stays `true`, so a workshop's cards still export). SVG and PNG
  exports then leave that note out, with every line drawn to or from it, and frame the picture to
  the notes that remain; the canvas itself is untouched. Slatebox uses it for a conversation's
  preview, which is shown on the canvas but is not yet part of the diagram.
- **A workshop proposal looks provisional.** While `preview(candidate)` shows a proposal, each
  card it adds, moves or renames and each lane it adds or changes is outlined dashed and tagged
  `data-workshop-proposed`; `preview(null)` brings back the committed look.
- **A host can draw its own selection toolbar.** With `contextToolbar: 'host'` the engine draws no
  pill (delete, connect, settings) above a selected note or line; connecting stays on the connect
  dots and a selected line keeps its start/end lock toggles on the canvas. The new
  `events.onSelectionFrame(frame)` says what is selected (`kind`: `node`, `nodes`, `line` or
  `none`, with `ids` and, for a line, `line: { nodeId, associationId, childId }`) and where it is
  on screen (`rect`, in client pixels, rotation included). A line's frame also carries `avoid`:
  the screen boxes of the notes at its two ends, so a host bar over the line can stay off them. `topClearance` is the room above
  `rect.top` taken by the rotate handle and the top connect dot. It fires on every selection
  change, once with `moving: true` when a drag, resize, rotate, pan or zoom starts, and with
  `moving: false` and the new place when it ends. `getSelectionFrame()`, `getSelectedLine()` and
  `removeSelectedLine()` are on the Slate and on the v1 facade. Hosts without the option keep the
  pill.
- **Dashed and dotted lines.** An association's `lineDash` (`solid`, `dashed`, `dotted`) is set with
  `onLinePropertiesChanged { prop: 'lineDash' }`, scales with the line's width, and is saved,
  synced and undone like every other line style.
- **Bold note text.** A note's `fontWeight: 'bold'` is set with `onNodeTextChanged`, drawn on the
  canvas and in the inline editor, and is saved, synced and undone like the other text styles.

### Changed
- **Cards look like notes.** A card is drawn with an ordinary note's fill (`#f0f0f0`, now
  `DEFAULT_NOTE_STYLE.backgroundColor`) or the host's `style.backgroundColor`, instead of a card
  fill of its own; a card made from a note keeps that note's look (`card.look`).

### Fixed

- **A note a lane refuses takes its outline back with it.** A selected note dropped on a lane that
  refuses it glides back to where its drag began; its selection outline, handles and plugs used to
  stay where it was let go, round empty lane (an empty dashed box). They are drawn again where the
  note comes to rest.

## [3.1.3] — 2026-11-20

Published to npm from bcb99a86.

### Added

- **Workshops can run as native notes on a live slate.** `attachWorkshop(slate, workshop, options)`
  (from `slateboxjs/workshops/model`, plain JavaScript) draws a workshop model onto a Slate the host
  already has: lanes, captions and cards are real notes with the canvas's own pan, zoom, minimap,
  selection and inline editing. A card dragged to a lane it may enter previews the outcome on the
  lane captions and commits through `onChange`; a full or forbidden lane refuses, the card glides
  back and the reason is shown on the lane and given to `onRefuse`. The notes are a drawing of the
  model and are never saved, broadcast or put in undo history. Cards also move from the keyboard
  (Left/Right to stage, Enter, Escape), with the same refusals; a viewer (`isReadOnly`,
  `isCommentOnly`) can move nothing; and with `prefers-reduced-motion` cards are placed without
  gliding. See `docs/native-workshops.md`.
- **Native workshops for narrow screens, in the host's note style.** `attachWorkshop` takes
  `layout: { lanesPerRow }` to wrap lanes into rows and `setLayout()` to change it live (the same
  notes glide to their new places); `bounds` and the new `slate.fitToWidth(region, padding, maxZoom)`
  fit a board to a phone's width. A held card near an edge of the visible canvas pans the canvas, so
  it can be carried by mouse or touch to a lane that started off screen. Left and Right follow
  reading order through wrapped rows and Up and Down the column. `style` draws lanes, captions and
  cards in the host's family, sizes, text colour, border and corner; with none they are drawn as an
  ordinary engine note (`DEFAULT_NOTE_STYLE`). `onSelect` reports the selected card or lane.
  `workshopLanePlaces` gives each lane's place. `slate.onSelectionChange(listener)` hears every
  selection change.
- **Host drag policies.** `slate.setDragPolicy(policy)` lets a host govern chosen notes: refuse a
  drag, watch it, accept or refuse the drop and say where the note settles, and decide per note
  whether it may be resized, rotated, deleted, duplicated, connected, edited or selected. Also
  `slate.hitTestNodes`, `slate.clientToWorld` and `slate.worldToClient`.
- `workshopCandidate`, `workshopDestinations`, `workshopRefusal` and `workshopLaneCaption` in the
  workshop model; `workshopToSlate(model, { native: true })` for the native artwork (its output with
  no options is unchanged); `dragologyCandidates` to let the SVG board's Dragology spec choose the
  candidate on a native slate.

- `workshopToSlate(model, { native: true, beside: ids })` draws the native artwork beside a
  document that already has notes by its names, under other ids (`workshopStandInId` is the rule,
  shared with the live canvas). While a card is held or staged, each lane's `column-<id>` note says
  whether it takes the card in a `data-workshop-drop` attribute (`open`, `over`, `refused`).

### Changed
- **Keys pressed on a control outside the canvas stay with that control.** Delete, Backspace, the
  arrow keys and Escape act on the canvas only when focus is inside it or nowhere on the page; a
  Ctrl/Cmd shortcut still reaches it from a toolbar button beside the canvas, and nothing does from
  inside a dialog, menu or list. Before, Backspace pressed in a dialog deleted the selected note,
  and an arrow on a host button nudged it (or staged a workshop card's move). A press on the canvas
  now takes keyboard focus from the control last used beside it, so the keys that follow go to the
  note just pressed.
- **One finger on empty canvas pans it** on a touch screen (two fingers still pinch, a finger on a
  note still moves the note, and a mouse still draws the selection rectangle). Hosts hear the usual
  `panStart`, `panning` and `panEnd` events.
- A native workshop no longer refuses a slate whose own document has a note called `lane-<id>` or
  `card-<id>` (`attachWorkshop` threw; a document loaded later left the workshop without that note).
  The document's note stays as it is and the workshop draws its own under another id.
- Native workshop notes default to the engine's own note style (14px, black text, a light grey
  one-pixel border, square corners) instead of a look of their own; a host passes `style` for
  anything else. `workshopToSlate` with no options is unchanged.
- A station map's native connectors join one station's zone to the next instead of its header, so
  a line no longer runs over a token or a caption.
- A connected note is ready to name the moment it is created. Clicking or tapping
  a connector, dragging one into open space, or activating a keyboard direction
  button now selects the new note and opens its editor with the caret in it, so
  the next thing typed is its name. Enter commits; Escape or clicking away with
  nothing typed leaves the note blank, as before. Notes that arrive any other way
  (`addNode`, `loadJSON`, collaborators, paste, duplicate, undo/redo) never open
  an editor, and nothing is broadcast until a name is committed.
- When that new note lands outside the view, the view now moves only as far as
  the note needs (with a little air around it) instead of centring on it, so the
  note it was created from stays in sight on a small or embedded canvas. A note
  already in view leaves the view where it was.
- Typing with exactly one note selected edits it: the editor opens with the caret
  after the existing text and the character is appended. Read-only and
  comment-only viewers, locked notes, comments, artwork and multi-selections are
  unaffected, Ctrl/Cmd shortcuts are unchanged, and `?` remains the shortcuts
  reference. Enter still opens the editor with the text selected.
- The new note is announced to screen readers once, with a prompt to type its
  name, instead of as "selected" followed by "added". After Enter or Escape,
  keyboard focus returns to the note when the edit began from the keyboard.
- A press inside an open note editor now places the caret instead of starting a
  drag of the note underneath (which closed the editor), and a right-click or
  long-press there shows the browser's text menu, not the note menu.
- A control that can do nothing is no longer drawn. The gear on a selected
  note's toolbar only asks the host for its note menu, so it appears only when
  the host supplies `events.onMenuRequested`; the gear on a selected connector's
  toolbar appears only when the host supplies `events.onLineMenuRequested`.
  Delete and the connect plug are the engine's own and stay. Hosts that supply
  the callbacks see the same toolbars as before. Because the connector gear is
  also what reveals the per-endpoint lock toggles, a page with no line menu no
  longer shows those toggles; endpoints can still be pinned by dragging them.
- `Editor.startInline()` accepts `{ caret, insert, heldKey, preventScroll,
  returnFocus }`, returns whether it opened, and takes focus synchronously.

### Fixed

- **Work done after an undo is no longer blanked or lost when the slate is reloaded or someone
  joins.** A client rebuilt the slate from its room in the order Yjs delivered the packages (one
  writer at a time, not the order they were written) and all in one go, before the notes they
  were for had been drawn. After an undo the room holds a whole-slate replacement, so a reload
  rebuilt everything from it: a note added after the undo lost its name and its line, a delete
  replayed onto a note not yet drawn threw and stopped the rest of the room from being applied,
  and the next edit stored the damaged slate over the good document. Now:
  - packages are stamped with a clock that is never behind anything their writer has seen, and a
    room is applied in that order, one package after the other, each waiting until the notes
    before it are drawn and any document load has finished; one package that fails no longer
    stops the ones after it;
  - a document stored after an undo records which replacement it holds
    (`options.collabBaseline`), and a client that loads it keeps the stored document instead of
    rebuilding the slate from the room's copy;
  - a replacement received live is applied, then everything else the room holds is applied on
    top of it, so a person who was working (or offline) while someone else undid keeps what the
    undo had not seen; when two people undo at the same moment everyone ends on the later one;
  - `beginRemoteApply`/`endRemoteApply` nest, so a document load started by a package from the
    room stays silent towards the host until it has finished;
  - a name given to a note that is not drawn yet is kept, and a note removed before it was drawn
    is never drawn.
- **Undo takes back only one's own steps.** Undo records are whole slates, so undoing one's last
  step put back the slate from before it and took away a note another person had added since,
  for everyone. Changes received from the room, someone else's undo or redo included, are now
  carried note by note into every undo and redo record (`SlateDelta.ts`,
  `UndoRedo.beforeRemote`/`absorbRemote`). Someone else's undo no longer empties one's own
  history either: one can still undo and redo one's own steps after it.
- **A name half typed when someone else undoes is kept.** Their undo replaces every note, and
  the note being typed into closed its editor and dropped what had been typed. The draft and its
  caret are now taken before any load that replaces the notes and opened again on the note's new
  copy (`Editor.draft`, `Slate.takeInlineDraft`/`resumeInlineDraft`; `startInline` takes `text`
  and `selection`).
- **Two notes deleted one after the other are two undo steps.** A delete is recorded when its key
  press ends; several selected notes deleted by one press are still one step.
- **No selection is kept on notes that undo, redo or a load replaced.** Nothing showed as
  selected, yet Delete still acted on them, and the next selection threw `Cannot read properties
  of null (reading 'screenCTM')` in `updateConnectionHandlePositions`.
- **Typing goes to the note just pressed** when another note, or one of its connector buttons,
  still had keyboard focus (after a connector was dragged onto a note and Escape was pressed).
- **A selected note's connector dots no longer blink when the note is clicked.** A click is a
  drag that never moves: the dots and the resize/rotate outline were put away on the press and
  brought back a moment after the release, and a click on a dot in that moment hit nothing. They
  are now put away on the drag's first move. The end of that click, settled a moment later, no
  longer selects the note again when a connector pressed in that moment has already created and
  selected a connected note.
- The zoom slider's label was up to half a second behind the view (it polled on a timer), so it
  read the old figure after `fitToContent()`. It now follows the canvas's viewBox and is right at
  once.
- The built-in presentation stepped through a host's decoration notes (a workshop's lane columns
  and captions). Notes a drag policy marks `canSelect: false` are never a stop.
- A connector between two governed notes (a station map's lines) could be clicked, selected and
  deleted, and one that crossed a token took the press meant for the token. Such a connector now
  takes no pointer input.
- A held governed note could sit one pointer step behind a pointer that had stopped: the drag was
  followed through svg.draggable, which drops a move when two in a row cover the same distance. It
  is now followed from the browser's own move events.
- A selected card that a workshop moved (a keyboard move, a new model) left its selection outline
  round the slot it came from; and `board.refuse()` took a held card out of the hand.
- `selectNodes` no longer throws when the slate contains a node whose
  `finishCreate()` has not run yet (async creation, collab peer seeds, paste
  cascades): `updateSelectionResizeRotate` called `resizeRotate.isEnabled()`
  unguarded over all nodes, and one half-initialized node killed the whole
  selection pipeline (no handles, stale overlay, dropped state update).
- Rotating a node now rotates the VISIBLE content during the drag, not just
  the dashed selection outline. The live rotate handler only touched the text
  label (or the svgContent `nestedSvg`, which custom-shape nodes do not
  use), so custom shapes (diamond etc.) and image/complex nodes rendered a
  ghost outline mid-drag while the artwork stayed flat. The handler now
  rotates every visible child (artwork nested-svg, svg content, label) by
  the same delta around the same center — a rigid motion of the whole node.
  Plain-rect shapes, whose resize/rotate target IS the visible background
  rect (rotated by svg.resize.js itself), are skipped to avoid double
  rotation; `finalizeInteraction` continues to strip child rotations and
  re-bake the group transform on release.

## [3.1.2] — 2026-09-20

### Fixed
- Rotating or resizing a node no longer dismisses the selection: the trailing
  `click` of a drag is dispatched on the common ancestor of the pointer
  down/up targets, which the canvas-click handler misread as an empty-canvas
  click. Deselect now requires the pointer to go down on blank canvas and to
  travel less than 6 px.
- Selection overlay and plug-dots re-anchor after rotate/resize instead of
  staying at the pre-rotation edge positions.
- Node link badges navigate on a real click (not only synthetic events).

### Added
- Real-input e2e guards for rotate/overlay-follow, connection-handle click,
  marquee/context menu, copy-paste, inline edit, keyboard nudge, undo/redo
  keyboard journey, snap-to-grid, birdseye click-to-jump, and multi-select.

## [3.1.1] — 2026-07-16

### Fixed
- Operation group placement avoids collisions with existing nodes.

## [3.1.0] — 2026-07-16

### Added
- Added the public `SlateOperations` module with typed, validated add, update,
  delete, connect, disconnect, arrange, and slate-level operation plans.
- Added collaboration-aware execution, stable AI summaries, idempotent node ids,
  relative placement, and safeguards against unrequested theme or destructive
  changes.
- Added regression coverage for the Slatebox AI request to place three triangle
  nodes to the right of an existing Welcome node without changing the canvas.

## [3.0.4] — 2026-07-16

### Fixed
- Exported connector paths now retain their connection, source-node, and
  target-node identity so presentation playback can keep the active
  relationship visible while panning and zooming.

## [3.0.3] — 2026-07-15

### Fixed
- Stable compatibility-facade node wrappers now rebind to the live engine node
  after `loadJSON()` replaces instances, so subsequent relationships and moves
  persist against the deserialized slate.

## [3.0.2] — 2026-07-14

### Changed
- Custom vector and SVG-content nodes stretch during ordinary resize; holding Shift preserves their aspect ratio, matching Miro's resize convention.

### Fixed
- Source and target arrowheads remain independently configurable when connector width or color changes rebuild their markers.

## [3.0.0] — 2026-07-14

### Added
- Modern `SlateboxJS`, `Slate`, and `Node` APIs backed by SVG.js.
- Audited `Slatebox.slate`, `Slatebox.node`, `Slatebox.base`, and `Slatebox.utils` compatibility facade for SlateboxJS 2.x hosts.
- Infinite canvas, Miro-style pan/zoom, multi-selection, grouped move/rotate/lock behavior, presentation mode, connector labels and endpoint pinning.
- Yjs/y-websocket collaboration with authenticated host initialization, awareness, echo suppression, and two-client integration coverage.
- Production-slate fixtures and v1 → v3 → v1 serialization round-trip coverage.
- Public stylesheet export at `slateboxjs/style.css`.
- Fresh-consumer package verification through `npm run verify:package`.
- A strict canonical-Meteor-app gate through `npm run test:app`; it packs and installs the current library artifact, boots the app, and exercises real-host collaboration plus persistence.

### Changed
- Package name is `slateboxjs`; version 3 replaces the Raphael-era 2.x engine while retaining the migration facade.
- Connector rendering, custom vector shapes, text fitting, undo/redo, collaboration replay, and app integration now use the SVG.js engine.
- Rectangle, rounded-rectangle, circle, and ellipse nodes now share the SVG path rendering, styling, resize, connector-outline, persistence, collaboration, and undo pipeline used by custom shapes.
- `yjs` and `y-websocket` are optional peer dependencies and remain development dependencies for integration tests.

### Fixed
- Persistence, reload, collaboration, and undo behavior across node movement, text, styles, resize, rotation, ordering, relationships, canvas state, and grouped interactions.
- Connector geometry for rotated/custom shapes, parallel edges, arrowhead trimming, endpoint reconnection, and pinned anchors.
- Host lifecycle leaks by exposing and exercising slate destruction on unmount.
- Undo/redo now publishes an authoritative full-state collaboration baseline, reaches the host save path, supplies usable snapshot callback data, and remains correct for reconnecting peers.

### Migration
- Existing applications may continue using `import { Slatebox } from 'slateboxjs'`; see `docs/drop-in-contract.md` and `docs/meteor-swap.md`.
- Publishing `slateboxjs@3.0.0` remains an explicit release action and is not performed by the build or verification scripts.

## [2.0.0] — 2025-05-31

### Added
- Complete diagramming library with 26 core modules
- Draggable nodes with multiple shapes (rectangle, circle, ellipse)
- Pan/zoom canvas with trackpad support (`@svgdotjs/svg.panzoom.js`)
- Resize/rotate handles (`@svgdotjs/svg.select.js`, `@svgdotjs/svg.resize.js`)
- Node connections/lines with arrows (svg.connectable.js, vendored in-tree)
- Multi-selection (Shift+click, drag-select)
- Keyboard shortcuts (Ctrl+Z undo, Ctrl+Y redo, Delete, etc.)
- Grid overlay with snap-to-grid
- Inline text editing
- Undo/redo via JSON snapshots
- JSON serialization/deserialization for save/load
- SVG/PNG/PDF export
- BirdsEye minimap overview
- Theming system
- Presentation mode

### Changed (v2.0.0 post-release updates)
- **Vendored svg.connectable.js**: The `file:../svg.connectable.js` dependency has been replaced
  with an in-tree vendor copy under `src/vendor/svg-connectable/`. This fixes `npm install`
  for all consumers — the package is now fully self-contained. MIT license preserved.
- **Bug bash**: Fixed 4 critical memory leaks (Slate coordinate polling interval,
  ZoomSlider update interval, BirdsEye document listeners, Node orphaned timeouts).
  Added proper `destroy()` lifecycle methods to all 15 classes that lacked them.
- **Residual fixes**: Filters outline now saves/restores original stroke, Images
  `preserveAspectRatio` parameter is now used, Menu `isOpen` no longer gets stuck,
  Collab `isConnected` flag fixed (removed optimistic set).
- 844 unit tests (up from 840), all 56 e2e tests pass
- yjs and y-websocket added as optional devDependencies for Collab testing
- Real-time collaboration (yjs/y-websocket)
- Context menu, comments, filtering, images, links
- Font loader for custom fonts
- Layout algorithms
- v1 API compatibility shim
- Built with TypeScript, SVG.js 3+, Vite 5

### Fixed
- UndoRedo async restore race condition — `restore()` now properly awaits
  deserialization and keeps `isRestoring` flag active for the full duration
- Connection handle cleanup on node selection changes
- ResizeRotate event listener cleanup
- Various null-safety guards across core modules

### Changed
- All source modules committed to git repository
- Comprehensive unit test coverage (840+ tests)
- Full e2e test suite (56 tests across 10 spec files)
- Updated README with complete API documentation
- Continuous Integration via GitHub Actions
- .gitignore covers build/test artifacts, OS files, environment config
