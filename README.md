# SlateboxJS

**Give your agent a canvas people can edit.** SlateboxJS is the MIT-licensed SVG canvas engine behind [Slatebox](https://github.com/Slatebox/slatebox), the open-source team canvas where people and agents edit the same slate, live.

[![GitHub stars](https://img.shields.io/github/stars/Slatebox/slateboxjs?label=stars&logo=github&color=2f5d50)](https://github.com/Slatebox/slateboxjs)
[![npm](https://img.shields.io/npm/v/slateboxjs)](https://www.npmjs.com/package/slateboxjs)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![CI](https://github.com/Slatebox/slateboxjs/actions/workflows/ci.yml/badge.svg)](https://github.com/Slatebox/slateboxjs/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/Slatebox/slateboxjs/badge)](https://scorecard.dev/viewer/?uri=github.com/Slatebox/slateboxjs)

<p align="center">
  <a href="https://app.slatebox.com/new?ref=github-engine"><img src="https://raw.githubusercontent.com/Slatebox/slatebox/main/.github/assets/readme/hero.gif" width="800" alt="Claude Code, connected over MCP, draws a checkout architecture on a team slate drawn by SlateboxJS, and a teammate keeps it. Then a board's rule refuses a move with its reason, for the agent and people alike."></a>
  <br><sub>Claude Code draws on a Slatebox slate over MCP, and a teammate keeps it. Every note, line and board here is drawn by SlateboxJS. A real run on app.slatebox.com, sped up.</sub>
</p>

**If SlateboxJS is useful to you or your agent, please [star this repo](https://github.com/Slatebox/slateboxjs).** A star helps other people, and the agents they ask, find it.

## Install

| What | How |
| --- | --- |
| **The engine, in your app** | `npm install slateboxjs` ([Quick Start](#quick-start)) |
| **A canvas your agent can use now** | Add `https://app.slatebox.com/mcp` as a remote MCP server in Claude, Claude Code, Cursor, Codex, ChatGPT or VS Code ([one line per client](https://github.com/Slatebox/slatebox#connect-your-agent)) |
| **The whole app on your own server** | `npx slatebox install` ([self-host](https://github.com/Slatebox/slatebox#self-host-in-one-command)) |

## For agents: slate operations

`slateboxjs/operations` is the plan format agents use to edit a slate. It has no DOM, so the same plan means the same thing on a server, in the browser and in the Slatebox MCP server.

| Export | What it does |
| --- | --- |
| `validatePlan` | Checks a plan of operations against the contract and the limits, with a reason for each refusal |
| `normalizePlan` | Repairs the few slips in a model's plan whose meaning is not in doubt, and lists them |
| `applyPlanToJSON` | Applies a plan to a stored slate with no browser, and reports what each operation changed |
| `readSlate` | Reads a slate's notes and lines with every key a plan can set, selected by ids, area, group or text, and paged |
| `summarizeSlate` | Gives the compact read a model works from: ids and geometry for every note and line |
| `SLATE_OPERATION_KINDS` | Lists every operation a plan may use |

```js
import { validatePlan, applyPlanToJSON } from 'slateboxjs/operations'
```

## Describe a drawing, get an SVG

`slateboxjs/draw` turns plain words into a full-color SVG that has been checked and is safe to embed. It works with any model: you pass a function that asks yours, and the library writes the prompt, finds the drawing in the answer, checks it, and asks once more if it was not good enough. No icon service and no key of ours.

```js
import { drawSvg, drawingPlan } from 'slateboxjs/draw'
import { SlateOperations } from 'slateboxjs'

const drawing = await drawSvg({
  describe: 'a rocket over a city at night',
  palette: ['#1b1f4b', '#e4564f', '#ffd27a'],            // optional: your slate's colors
  generate: (prompt) => askYourModel(prompt),            // any model: text in, text out
})
if (drawing.ok) SlateOperations.applySlateOperations(slate, drawingPlan(drawing, { x: 80, y: 80, width: 360 }))
else console.warn(drawing.problems.map((problem) => problem.message))
```

The drawing lands as a real note: people move, resize, connect, copy, export and undo it like any other. `drawing.svg` is also a complete file you can put in a page or save.

| Export | What it does |
| --- | --- |
| `drawSvg` | Asks your model for a drawing, checks it, and tries once more with the reasons if it fails. Pass `change: svg` to change a drawing in words |
| `readDrawing` | The checks alone, for an answer you already have: safe markup, a usable frame that is filled, no missing parts, a title for screen readers |
| `drawPrompt` | The prompt alone, as `{ system, user }`, when you call the model yourself |
| `drawingPlan`, `redrawPlan` | The operation plan that puts a drawing on a slate, or replaces one that is there |
| `drawingColors`, `recolorDrawing` | Reads a drawing's colors and swaps them, with no model |

A model's answer is treated as hostile. Scripts, event attributes, styles, embedded pages, pictures, outside addresses, entities and patterns that multiply are refused, and the canvas checks the markup again when it draws it.

## What it is

SlateboxJS is the modern Slatebox diagramming engine (version 4; see [CHANGELOG.md](CHANGELOG.md)). It is a ground-up TypeScript and SVG.js rewrite with draggable nodes, an infinite pan/zoom canvas, connectors, groups, collaboration, presentation, serialization, export, and a compatibility facade for applications built against SlateboxJS 2.x. It is also an open-source alternative to whiteboard tools such as Miro ([compare](https://slatebox.com/compare/open-source-miro-alternative/)).

<p align="center">
  <img src=".github/assets/readme/mind-map.png" width="860" alt="A mind map drawn by SlateboxJS: 'Launch day: version 2 goes live' with branches for the countdown, the signals, who owns what and what could break, each leading to connected notes.">
  <br><sub>A slate drawn by SlateboxJS. See it live, with a team and agents, at <a href="https://app.slatebox.com/new?ref=github-engine">app.slatebox.com/new</a> (no account needed).</sub>
</p>

Architecture: a living map of this engine and the Slatebox app, kept up to date from the code by Slatebox itself: https://app.slatebox.com/p/XNtJmu7gb4SDvKv9hpsSyHnh

Guides and reference: [docs.slatebox.com](https://docs.slatebox.com). Questions: [Slatebox support](https://support.slatebox.com).

SlateboxJS has lived at this repo since 2012; the original Raphael-era engine is preserved on the `legacy` branch and the `legacy-v1` tag.

## Features

- **Modern Architecture**: Built with TypeScript, svg.js, and Vite
- **Self-Contained**: All plugins bundled (svg.connectable.js vendored in-tree — no external dependencies beyond npm) 
- **Draggable Nodes**: Full drag-and-drop support using svg.draggable.js
- **Pan & Zoom Canvas**: Mouse wheel zoom, drag to pan, with zoom controls
- **Resize & Rotate Nodes**: Interactive resize handles and rotation controls
- **Shapes**: 15 built-in shapes (rectangles, rounded rectangles, ellipses, circles, stars,
  triangles, polygons, trapezium, parallelogram, arrows, diamond and sticky note) plus your own
  shapes from SVG paths (`slateboxjs/shapes`)
- **Boards and smart components**: native workshop boards (retro, kanban, launch plan,
  pipeline, budget, nest, snap grid and more) whose drag rules are data (`slateboxjs/workshops`)
- **Collaboration and presentation**: live editing over Yjs, presence, comments and
  presentation decks
- **Freehand ink**: a pen with stylus pressure, a highlighter and an eraser (`startInkTool`);
  strokes are ordinary notes, and `tidyInk` turns drawn boxes, ovals, triangles, diamonds and
  lines into real shapes
- **Slate operations**: a validated plan format agents and apps use to edit a slate
  (`slateboxjs/operations`)
- **Responsive Design**: SVG-based with responsive viewbox support
- **External Integration**: Complete invoker contract for external tool integration
- **Node Management**: Comprehensive node creation, modification, and removal
- **Customizable**: Extensive styling and behavior options
- **Performance Optimized**: Uses modern web standards and efficient rendering

## Quick Start

### Installation

```bash
npm install slateboxjs
```

### Basic Usage

```html
<!DOCTYPE html>
<html>
<head>
    <title>SlateboxJS Demo</title>
</head>
<body>
    <div id="slate-container" style="width: 100%; height: 100vh;"></div>
    
    <!-- A bundler such as Vite resolves these imports, the stylesheet included. -->
    <script type="module">
        import SlateboxJS from 'slateboxjs'
        import 'slateboxjs/style.css'
        
        // Create a new slate
        const slate = SlateboxJS('#slate-container', {
            viewPort: {
                originalWidth: 800,
                originalHeight: 600
            },
            panZoom: {
                enabled: true,
                minZoom: 0.1,
                maxZoom: 5
            }
        })
        
        // Add a draggable node
        const node = slate.addNode({
            id: 'node1',
            x: 100,
            y: 100,
            width: 120,
            height: 80,
            text: 'Hello World',
            backgroundColor: '#4ecdc4',
            shape: 'rectangle'
        })
        
        // Click to select — enables resize/rotate handles automatically
        // Shift+click to multi-select, drag on canvas to marquee-select
    </script>
</body>
</html>
```

### A page that only draws slates: `slateboxjs/canvas`

```js
import { Slate } from 'slateboxjs/canvas'
```

The same `Slate`, as a smaller first load, for a page that draws slates rather than hosting an editor (an embed,
a published slate, a replay). It leaves out the v1 facade (`Slatebox`), the whole-slate operations and the other
classes the main entry exports. Its line tool (`startLineFrom`) loads the first time a line is drawn, and its
bird's-eye view only for a slate created with `birdsEye: { enabled: true }`, after which `slate.birdsEye` is set.
`npm run check:budget` holds its first load to 138,000 bytes gzip (whitespace taken out, as a page serves it).

### Migrating an existing SlateboxJS 2.x application

Version 3 retains the historical named `Slatebox` namespace as a migration layer. Existing code can keep its constructor and serialized-data shapes while the host moves to the modern engine:

```js
import { Slatebox } from 'slateboxjs'
import 'slateboxjs/style.css'

const slate = await new Slatebox.slate(options, events).init()
const node = new Slatebox.node({
  id: 'welcome',
  xPos: 100,
  yPos: 100,
  text: 'Welcome!',
})

slate.nodes.add(node)
const persisted = slate.exportJSON()
```

The facade maps the 2.x runtime namespace, constructors, event packages, `xPos`/`yPos` serialization, node relationships, collaboration calls, and commonly used utilities onto version 3. New integrations should prefer the typed `SlateboxJS`, `Slate`, and `Node` APIs. See [`docs/drop-in-contract.md`](docs/drop-in-contract.md) for the audited compatibility surface and [`docs/meteor-swap.md`](docs/meteor-swap.md) for the host migration procedure.

## API Reference

### Slate Class

The main class for creating and managing the drawing canvas.

```typescript
const slate = new Slate(element, options)
```

#### Constructor Parameters

- `element`: `string | HTMLElement` - The DOM element or selector where the slate will be created
- `options`: `SlateOptions` - Configuration options for the slate

#### Slate Methods

**Node Management:**
- `addNode(options)` - Add a new node to the slate
- `removeNode(id)` - Remove a node by ID
- `getNode(id)` - Get a node by ID
- `getAllNodes()` - Get all nodes in the slate

**Pan/Zoom Controls:**
- `enablePanZoom()` - Enable pan and zoom functionality
- `disablePanZoom()` - Disable pan and zoom
- `enablePan()` - Enable panning only
- `disablePan()` - Disable panning
- `enableZoom()` - Enable zooming only
- `disableZoom()` - Disable zooming
- `pan(point)` - Pan to a specific point
- `panBy(delta)` - Pan by a relative amount
- `zoom(level)` - Zoom to a specific level
- `zoomBy(factor)` - Zoom by a relative factor
- `zoomIn()` - Zoom in one step
- `zoomOut()` - Zoom out one step
- `zoomAtPoint(level, point)` - Zoom to a specific level at a point
- `resetPanZoom()` - Reset both pan and zoom
- `resetZoom()` - Reset zoom only
- `resetPan()` - Reset pan only
- `fitToContent()` - Fit content to visible area
- `centerContent()` - Center content in view
- `getZoom()` - Get current zoom level
- `getPan()` - Get current pan position
- `resizePanZoom()` - Refresh pan/zoom after resize

### Node Class

Represents a draggable node on the slate.

#### Node Properties

```typescript
interface NodeOptions {
  id: string
  x?: number              // X position (default: 50)
  y?: number              // Y position (default: 50)
  width?: number          // Width (default: 100)
  height?: number         // Height (default: 60)
  text?: string           // Display text (default: 'Node')
  fontSize?: number       // Font size (default: 14)
  fontFamily?: string     // Font family (default: 'Arial, sans-serif')
  fontColor?: string      // Text color (default: '#000000')
  backgroundColor?: string // Background color (default: '#f0f0f0')
  borderColor?: string    // Border color (default: '#cccccc')
  borderWidth?: number    // Border width (default: 1)
  allowDrag?: boolean     // Enable dragging (default: true)
  isLocked?: boolean      // Lock the node (default: false)
  shape?: 'rectangle' | 'circle' | 'ellipse' // Node shape
  resizeRotate?: {        // Resize/rotate options
    resizeEnabled?: boolean
    rotateEnabled?: boolean
    preserveAspectRatio?: boolean
    aroundCenter?: boolean
    grid?: number
    degree?: number
  }
}
```

#### Node Methods

**Basic Operations:**
- `position(x, y, callback?, easing?, duration?)` - Move the node
- `setText(text)` - Update node text
- `setSize(width, height)` - Update node dimensions
- `setColors(backgroundColor?, borderColor?)` - Update node colors
- `lock()` - Lock the node (disable dragging)
- `unlock()` - Unlock the node (enable dragging)
- `toFront()` - Bring node to front
- `toBack()` - Send node to back
- `remove()` - Remove the node

**Resize/Rotate Operations:**
- `enableResizeRotate()` - Enable both resize and rotate
- `disableResizeRotate()` - Disable both resize and rotate
- `enableResize()` - Enable resize only
- `disableResize()` - Disable resize
- `enableRotate()` - Enable rotate only
- `disableRotate()` - Disable rotate
- `isResizeRotateEnabled()` - Check if resize/rotate is enabled
- `setRotation(angle)` - Set rotation angle
- `getRotation()` - Get current rotation angle

### Pan/Zoom Options

```typescript
interface PanZoomOptions {
  enabled?: boolean              // Enable/disable pan/zoom (default: true)
  panEnabled?: boolean           // Enable panning (default: true)
  zoomEnabled?: boolean          // Enable zooming (default: true)
  controlIconsEnabled?: boolean  // Show zoom slider controls (default: true)
  zoomControls?: boolean         // Zoom control buttons (default: false)
  dblClickZoomEnabled?: boolean  // Double-click to zoom (default: true)
  mouseWheelZoomEnabled?: boolean // Mouse wheel zoom (default: true)
  zoomScaleSensitivity?: number  // Zoom sensitivity (default: 0.2)
  minZoom?: number              // Minimum zoom level (default: 0.1)
  maxZoom?: number              // Maximum zoom level (default: 10)
  fit?: boolean                 // Fit to content initially (default: false)
  center?: boolean              // Center content initially (default: false)
  onPan?: (event) => void       // Pan event callback
  onZoom?: (event) => void      // Zoom event callback
}
```

### Connection Options

```typescript
interface ConnectorOptions {
  enabled?: boolean              // Enable connections (default: true)
  lineColor?: string             // Default line color
  lineWidth?: number             // Default line width
  showParentArrow?: boolean      // Show arrow at parent end
  showChildArrow?: boolean       // Show arrow at child end
}

// Create a connection between two nodes
slate.nodes.one('node1')?.connector?.connectTo(
  slate.nodes.one('node2'),
  { lineColor: '#ff6b6b', lineWidth: 3 }
)
```

### Slate style

A slate can wear a style: `slate.options.style = { id, overrides?, v }` is a record of which style it wears. The look
itself is written into the slate (its background, its notes' fills, fonts and shapes, and the style's art as real
notes, each marked with `options.styleRole`), so what the canvas draws is what a presentation shows. The host owns the
styles; the engine checks the record (`update_slate { style }`). The old theme system (`applyTheme`, `Theme`) is gone.

### Serialization

```typescript
// Export to JSON
const json = slate.exportJSON()

// Import from JSON
await slate.loadJSON(json)

// Snapshot for undo/redo
const snap = slate.snapshot()
```

### Invoker Contract

SlateboxJS implements the complete host-integration invoker contract. All audited `onXXXX` methods used by the Slatebox application are supported:

```javascript
// External tools can invoke these methods
slate.invoker.onNodeAdded({ data: { nodeOptions: {...} } })
slate.invoker.onNodePositioned({ data: { id: 'node1', location: { x: 200, y: 150 } } })
slate.invoker.onNodeDeleted({ data: { id: 'node1' } })
slate.invoker.onNodeResized({ data: { id: 'node1', width: 200, height: 100 } })
slate.invoker.onNodeRotated({ data: { id: 'node1', rotate: { rotationAngle: 45 } } })
// ... and many more
```

## Examples

### Creating Nodes with Pan/Zoom

```javascript
// Create slate with pan/zoom
const slate = SlateboxJS('#canvas', {
  panZoom: {
    enabled: true,
    controlIconsEnabled: true,
    minZoom: 0.1,
    maxZoom: 10
  }
})

// Add resizable/rotatable node
const node = slate.addNode({
  id: 'interactive-node',
  x: 200,
  y: 200,
  width: 150,
  height: 100,
  text: 'Resize & Rotate Me!',
  backgroundColor: '#ff6b6b',
  resizeRotate: {
    resizeEnabled: true,
    rotateEnabled: true,
    preserveAspectRatio: false,
    grid: 10 // Snap to 10px grid
  }
})

// Enable interactions
node.enableResizeRotate()
```

### Advanced Canvas Controls

```javascript
// Pan to specific location
slate.pan({ x: 100, y: 100 })

// Zoom to specific level at point
slate.zoomAtPoint(2.0, { x: 400, y: 300 })

// Animate pan with easing
slate.getAllNodes().forEach((node, index) => {
  setTimeout(() => {
    node.position(index * 100, 200, undefined, 'ease-out', 500)
  }, index * 100)
})

// Listen for pan/zoom events
slate.panZoom.options.onZoom = (zoom) => {
  console.log('Current zoom level:', zoom)
}

slate.panZoom.options.onPan = (pan) => {
  console.log('Current pan position:', pan)
}
```

### Keyboard Shortcuts

```javascript
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey) {
    switch(e.key) {
      case '+':
        e.preventDefault()
        slate.zoomIn()
        break
      case '-':
        e.preventDefault()
        slate.zoomOut()
        break
      case '0':
        e.preventDefault()
        slate.resetZoom()
        break
    }
  }
})
```

## Testing

```bash
# Run all unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Run a single test file
npx vitest run tests/unit/Node.test.ts

# Run end-to-end tests
npm run test:e2e

# Build and pack this checkout, install it into the canonical Meteor 3.5 app,
# boot the app, and run strict two-client persistence/collaboration tests
npm run test:app

# Verify the published-package shape in a fresh TypeScript consumer
npm run verify:package

# Run all tests (unit + e2e)
npm run test:all
```

## Development

### Building from Source

```bash
# Clone the repository
git clone https://github.com/Slatebox/slateboxjs.git
cd slateboxjs

# Install dependencies
npm install

# Build the library (ESM + CJS + types + CSS)
npm run build

# Development server with hot reload
npm run dev

# TypeScript type checking
npx tsc --noEmit

# Run all unit tests
npm test
```

### Build Output

| Artifact | Format | Path |
|---|---|---|
| ESM bundle | ES Module | `dist/slateboxjs.mjs` |
| CJS bundle | CommonJS | `dist/slateboxjs.js` |
| TypeScript types | `.d.ts` | `dist/index.d.ts` |
| Styles | CSS | `dist/slateboxjs.css` |

### Project Structure

```
slateboxjs/
├── src/
│   ├── core/
│   │   ├── Slate.ts              # Main slate orchestrator
│   │   ├── Node.ts               # Node class (shape + text or SVG content)
│   │   ├── NodesManager.ts       # Node collection CRUD
│   │   ├── Invoker.ts            # External integration contract
│   │   ├── PanZoom.ts            # Pan/zoom functionality
│   │   ├── ResizeRotate.ts       # Resize/rotate handles
│   │   ├── Connector.ts          # Node connections/lines
│   │   ├── MultiSelection.ts     # Shift-click + drag-select
│   │   ├── Keyboard.ts           # Keyboard shortcuts
│   │   ├── BirdsEye.ts           # Mini-map overview
│   │   ├── Grid.ts               # Snap-to-grid and grid rendering
│   │   ├── Editor.ts             # Inline text editing
│   │   ├── UndoRedo.ts           # Snapshot-based undo/redo
│   │   ├── Serialization.ts      # JSON save/load
│   │   ├── Export.ts             # SVG/PNG/PDF export
│   │   ├── ShapeRegistry.ts      # Shape type definitions
│   │   ├── Relationship.ts       # Node relationship management
│   │   ├── Relationships.ts      # Association collection
│   │   ├── Collab.ts             # Real-time collaboration
│   │   ├── Comments.ts           # Annotation/comment system
│   │   ├── Filters.ts            # SVG filters (drop-shadow, blur)
│   │   ├── FontLoader.ts         # External font loading
│   │   ├── Images.ts             # Image node support
│   │   ├── Layout.ts             # Layout algorithms
│   │   ├── Links.ts              # URL/click-through links
│   │   ├── Menu.ts               # Context menu
│   │   ├── Presentation.ts       # Step-by-step presentation
│   │   ├── ZoomSlider.ts         # Zoom level slider UI
│   │   └── compat.ts             # v1 API compatibility shim
│   ├── styles/
│   │   └── slateboxjs.css        # Core styles
│   └── index.ts                  # Main entry point
├── tests/
│   ├── unit/                     # 22 files, 840+ unit tests
│   └── e2e/                      # 10 spec files, 56 e2e tests
├── dist/                         # Built library files
├── index.html                    # Basic demo
├── advanced-demo.html            # Advanced feature demo
├── example.html                  # Simple usage example
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── playwright.config.ts
└── README.md
```

## Configuration

### Slate Options

```typescript
interface SlateOptions {
  name?: string
  description?: string
  followMe?: boolean
  mindMapMode?: boolean
  autoResizeNodesBasedOnText?: boolean
  viewPort?: {
    originalWidth?: number
    originalHeight?: number
    showGrid?: boolean
    snapToObjects?: boolean
  }
  containerStyle?: {
    backgroundColor?: string
    backgroundImage?: string
    // ... more style options
  }
  panZoom?: PanZoomOptions
  connector?: ConnectorOptions
  keyboard?: { enabled?: boolean }
  grid?: { enabled?: boolean; size?: number }
  birdsEye?: { enabled?: boolean }
  multiSelection?: { enabled?: boolean }
  undoRedo?: { enabled?: boolean; maxHistory?: number }
  collab?: { enabled?: boolean; roomName?: string }
  events?: {
    onNodeClick?: (node) => void
    onNodeDblClick?: (node) => void
    onSelectionChanged?: (nodes) => void
    onTakeSnapshot?: (action) => void
    // ... more event hooks
  }
}
```

### Fonts

A note's `fontFamily` can be any family. One the page declares (its own `@font-face`) or the device has is used as it is.
Any other is asked for once a note is drawn in it, from Google Fonts, and the words are measured again when it arrives.
To serve fonts yourself, answer with the address of a stylesheet that declares the family, or null; then nobody else is
asked:

```js
globalThis.SLATEBOX_FONTS = (family) => (MY_FONTS.has(family) ? `/fonts/${encodeURIComponent(family)}.css` : null)
```

A font that cannot be had is drawn, measured and exported in the most similar font every computer has, and
`events.onFontStandIn({ family, drawnIn, notes })` says so. The note keeps the font it was given. A `fontFamily` list such
as `Poppins, 'Courier New', monospace` is drawn in its own fallbacks instead. The next slate made in the page, or
`slate.loadAllFonts()`, asks for the font again.

## Interactive Features

### Mouse/Touch Controls

- **Pan**: Click and drag on empty canvas area, two-finger drag on trackpad
- **Zoom**: Mouse wheel, Ctrl+scroll on trackpad, pinch on touch devices
- **Node Drag**: Click and drag any unlocked node
- **Node Resize**: Select node, then drag corner handles
- **Node Rotate**: Select node, then drag green rotation handle
- **Multi-Select**: Shift+click nodes or click-drag on empty canvas
- **Double-click**: Quick zoom (if enabled)
- **Undo/Redo**: Ctrl+Z / Ctrl+Y
- **Delete**: Delete or Backspace key on selected nodes
- **Copy**: Ctrl+C on selected nodes (if multi-selection enabled)

### Freehand ink

```javascript
import { startInkTool, tidyInk } from 'slateboxjs'

// Pen, highlighter or eraser. A press on the drawing now draws; Escape stops.
const ink = startInkTool(slate, { tool: 'pen', color: '#1f2937', size: 3 })
ink?.update({ tool: 'highlighter' })
ink?.stop()

// Turn strokes that look like shapes into those shapes (one undo step).
const { tidied } = tidyInk(slate)
```

A stroke is a note whose outline is the stroke, so saving, live collaboration, undo, export and
delete work as for any note. With a stylus, the pen is wider where you press harder, and fingers
pan and pinch once a pen has drawn. `events.onInkToolChanged` reports the tool (or `null` when off).

### Visual Feedback

- **Hover Effects**: Nodes and controls highlight on hover
- **Selection Indicators**: Blue dashed border around selected nodes
- **Resize Handles**: Blue corner and edge handles for resizing
- **Rotation Handle**: Green circular handle for rotation
- **Zoom Controls**: Top-right corner zoom in/out buttons
- **Grid Snapping**: Optional snap-to-grid during resize/move

## Performance

- **Optimized Rendering**: Uses SVG hardware acceleration
- **Efficient Updates**: Only re-renders changed elements
- **Memory Management**: Proper cleanup on node removal
- **Large Diagrams**: Pan/zoom enables handling of large content
- **Smooth Animations**: CSS transitions and requestAnimationFrame

## Contributing

Contributions are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md) for setup, tests, and how pull
requests land. Good places to start are issues labeled
[`good first issue`](https://github.com/Slatebox/slateboxjs/labels/good%20first%20issue). Commit messages follow
[Conventional Commits](https://www.conventionalcommits.org/), the same rules as the
[Slatebox app](https://github.com/Slatebox/slatebox/blob/main/CONTRIBUTING.md). Report security
problems privately: see [SECURITY.md](SECURITY.md).

## Versions and releases

SlateboxJS is versioned on its own, separately from the Slatebox app, with
[Semantic Versioning](https://semver.org/). Releases are published to npm as
[`slateboxjs`](https://www.npmjs.com/package/slateboxjs) and described in
[CHANGELOG.md](CHANGELOG.md). Releases from 3.1.3 on are tagged `vX.Y.Z` in this repository. The Slatebox app and the self-host
image build on a pinned engine commit. How a release is cut: [docs/releasing.md](docs/releasing.md).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built on top of [svg.js](https://svgjs.dev/) and its ecosystem
- Pan/zoom powered by [@svgdotjs/svg.panzoom.js](https://github.com/svgdotjs/svg.panzoom.js)
- Resize/rotate using [@svgdotjs/svg.select.js](https://github.com/svgdotjs/svg.select.js) and [@svgdotjs/svg.resize.js](https://github.com/svgdotjs/svg.resize.js)
- Inspired by the original SlateboxJS library
- Uses [Vite](https://vitejs.dev/) for modern build tooling

## Collaboration Setup (Collab.ts)

SlateboxJS supports real-time collaboration via [Yjs](https://yjs.dev/) and [y-websocket](https://github.com/yjs/y-websocket). The `Collab` module requires these peer dependencies:

```bash
npm install yjs y-websocket
```

### Starting a local collab server

For local development and tests, `tests/collab-server-standalone.cjs` is a small, unauthenticated y-websocket relay (the standard Yjs sync and awareness protocol, no persistence). Playwright starts it for you (`playwright.config.ts`), or run it yourself:

```bash
PORT=1234 node tests/collab-server-standalone.cjs
```

Then connect from your application:

```ts
import { SlateboxJS } from 'slateboxjs';
const slate = SlateboxJS('#container');
await slate.collab.init({
  wsUrl: 'ws://localhost:1234',
  roomName: 'my-room',
  userName: 'Alice'
});
// isConnected will update via WebSocket status event
```

In production, Slatebox runs its relay from [Slatebox/y-websocket](https://github.com/Slatebox/y-websocket), a fork that checks a room-bound, role-scoped, expiring token on every connection.

### Running collab e2e tests

```bash
npx playwright test tests/e2e/collab.spec.ts --project=chromium
```

Playwright starts the dev server and the standalone relay first.

## Support

- Questions and ideas: [Slatebox support](https://support.slatebox.com), our [GitHub Discussions](https://github.com/Slatebox/slatebox/discussions).
- Guides and reference: [docs.slatebox.com](https://docs.slatebox.com).
- Bugs in the engine: [open an issue](https://github.com/Slatebox/slateboxjs/issues/new/choose).
- Security problems: privately, see [SECURITY.md](SECURITY.md).

More in [SUPPORT.md](SUPPORT.md).

## Declarative dragging

For custom interactions, import the complete Dragology 0.2.0 public API from
`slateboxjs/dragology`. Install React and React DOM 18 or 19 alongside
SlateboxJS. The file build includes the Dragology runtime, its operators,
debug views, JSX attributes, and TypeScript declarations. The ordinary
SVG.js canvas entry and the DOM-free `slateboxjs/workshops/model` entry load
independently.

A controlled renderer takes a model, a rendering function, and the possible
future states for a dragged object. A second view can show a candidate before
the owner commits a move. For example, two Friday scheduling choices can share
one feature token:

```tsx
import { useState } from 'react'
import { DraggableRenderer, translate, type Draggable } from 'slateboxjs/dragology'

type Plan = { friday: boolean }
const schedule: Draggable<Plan> = ({ state, d }) => (
  <g>
    <text x="6" y="18">Backlog</text>
    <text x="170" y="18">Friday</text>
    <g id="release" transform={translate(state.friday ? 170 : 6, 30)}
       dragologyOnDrag={() => d.closest([{ friday: false }, { friday: true }]).withFloating()}>
      <rect width="118" height="38" fill="#f5cb79" />
      <text x="8" y="25">Search update</text>
    </g>
  </g>
)

function ReleasePlan() {
  const [plan, commit] = useState<Plan>({ friday: false })
  const [candidate, preview] = useState<Plan | null>(null)
  const shown = candidate ?? plan
  return <>
    <DraggableRenderer width={320} height={80} draggable={schedule} state={plan}
      onDragState={preview} onDropState={commit}
      onDragStatus={status => { if (status.type === 'idle') preview(null) }} />
    <output>{shown.friday ? 'Friday is full' : 'One Friday slot open'}</output>
    <button onClick={() => commit({ friday: !plan.friday })}>
      {plan.friday ? 'Return to backlog' : 'Schedule for Friday'}
    </button>
  </>
}
```

For validated, serializable rules supplied by an agent, use
`WorkshopBoard` from `slateboxjs/workshops`. Its `onPreview(candidate)`
updates linked views during a gesture, `onPreview(null)` clears a preview,
and `onChange(committed)` records a legal decision. Escape, a cancelled
pointer, or losing window focus clears the gesture. Keyboard moves use the
same rule model. Set `readOnly` for observers to disable pointer and keyboard
moves, including a pending drag when permission changes. Keep the previous immutable model to support undo.
`workshopToSlate(committed)` materializes the decision in a native SlateboxJS
canvas. Agent-authored models are data. Render functions and custom operators
are supplied by the host application.

Dragology is MIT licensed, © 2025 Dragology contributors. See
[upstream source](https://github.com/declarative-dragging/dragology/tree/v0.2.0),
[the license](licenses/Dragology-MIT.txt), and the bundled dependency notices
in `dist/workshops-LICENSE.txt`.

### Listening room

Import `ListeningRoomBoard` from `slateboxjs/workshops` and give it a controlled
`value`, starting with `listeningRoom`. Save the immutable model from
`onChange(next)` to keep the mix and the host's material names. During dragging
the horn, captions and optionally enabled audio follow the candidate mix. Escape
cancels it. Arrow keys adjust the focused horn by one percent. Home and End
select the two sculptures. `readOnly` keeps the saved mix available for playback.
The DOM-free `slateboxjs/workshops/model` exports `ListeningRoomModel`,
`normalizeListeningRoom(raw)` and `listeningRoomCaption(value)`.

### Release planning

`releasePlan` is an editable example of the version-1 workshop format. A
`kind: 'release-plan'` workshop orders its lanes by release date, earliest
first. A lane's optional `capacity` is a budget in effort points. Each card
has positive integer `points`, an optional `dependsOn` list of prerequisite
card IDs and its scheduled `laneId`. Use a final lane without a capacity
for an unscheduled backlog.

`moveWorkshopCard(plan, featureId, targetLaneId)` computes one atomic
decision. Moving a feature earlier brings any late prerequisites. Deferring
a prerequisite moves affected dependents to the later release. A point-budget
or allowed-window violation makes the whole move unavailable. Validation
rejects cycles, unknown IDs, backward dependencies and overspent budgets.

`WorkshopBoard` uses Dragology to preview the candidate schedule while the
pointer is held. A dependency list and capacity meters reflect that future
without saving it. The keyboard controls preview, apply or cancel the same
choices. On commit the board calls `onChange(next, {cardId, laneId})`; a
shared host can send the small intent to its server and run the reducer
against the current revision. Use `readOnly` for observers. Private controlled
boards can undo their last move while it is still current. Shared hosts
supply `onUndo` and `canUndo` for revision-checked history.

`ReleasePlanReadout` accepts a committed `value` and optional `preview`
for a separate display. Persist the validated model to retain authorship
and rules. `workshopToSlate` exports its current windows, point totals,
features and dependency arrows for editing or native presentation.

### Launch plans, pipelines and budgets

`slateboxjs/boards` draws and plays a `launch-plan`, `pipeline` or `budget`
workshop on the canvas: `attachWorkshop(slate, board, { kit: kitFor(board.kind) })`.
Load it only for a slate that holds one of these boards. **It needs React 18
or 19**: the kits describe their geometry to Dragology with React elements
(nothing is mounted, so React DOM is not used). React is an optional peer of
SlateboxJS because the canvas and `slateboxjs/workshops/model` do not use it;
install it when you import `slateboxjs/boards` or `slateboxjs/dragology`.
Without its kit, such a board can still be shown with `readOnly: true`: its
lanes and cards are drawn as plain notes and cannot be played.

The rules of these boards (their checks, moves, edits and sentences) are not
in `slateboxjs/workshops/model`, so a slate without one never downloads them.
They plug into the model's one gate (`validateWorkshop`, `applyWorkshopEdits`)
when they load: in a browser with the kits (`await import('slateboxjs/boards')`),
on a server with `import 'slateboxjs/workshops/rules'`, which also exports
them (`sampleLaunchPlan`, `scheduleLaunch`, `pipelineForecast`,
`budgetCommitted`, `readNoteNumbers`…). It is the same code in both places.
Until a kind's rules have loaded, `validateWorkshop` refuses a board of that
kind ("The launch plan rules have not loaded…"); `workshopRulesLoaded(kind)`
says whether they have.

---

**SlateboxJS**: the MIT diagramming engine for Slatebox and embeddable web applications.
