import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const scriptDirectory = dirname(fileURLToPath(import.meta.url))
const projectRoot = resolve(scriptDirectory, '..')
const sandbox = mkdtempSync(join(tmpdir(), 'slateboxjs-package-smoke-'))
const expectedPackage = JSON.parse(
  readFileSync(join(projectRoot, 'package.json'), 'utf8')
)

function run(command, args, cwd = projectRoot) {
  execFileSync(command, args, { cwd, stdio: 'inherit' })
}

try {
  run('npm', ['run', 'build'])

  const packJson = execFileSync(
    'npm',
    ['pack', '--json', '--pack-destination', sandbox],
    { cwd: projectRoot, encoding: 'utf8' }
  )
  const [{ filename, files }] = JSON.parse(packJson)
  const tarball = join(sandbox, filename)
  const paths = new Set(files.map(({ path }) => path))

  for (const required of [
    'LICENSE',
    'README.md',
    'dist/index.d.ts',
    'dist/slateboxjs.mjs',
    'dist/slateboxjs.js',
    'dist/slateboxjs.css',
    'dist/dragology.mjs',
    'dist/dragology.cjs',
    'dist/dragology/index.d.ts',
    'dist/dragology/immer.d.ts',
    'dist/workshops-LICENSE.txt',
    'licenses/Dragology-MIT.txt',
    'dragology/index.js',
    'dist/presence.mjs',
    'dist/presence.cjs',
    'dist/core/AgentPresence.d.ts',
    'presence/index.js',
    'dist/suggestions.mjs',
    'dist/suggestions.cjs',
    'dist/core/AgentSuggestions.d.ts',
    'suggestions/index.js',
    'dist/canvas.mjs',
    'dist/canvas.cjs',
    'dist/canvas.d.ts',
    'canvas/index.js',
    'dist/operations.mjs',
    'dist/operations.cjs',
    'dist/operations/index.d.ts',
    'operations/index.js',
    'dist/solid.mjs',
    'dist/solid.cjs',
    'dist/solid/index.d.ts',
    'dist/solid-view.mjs',
    'dist/solid-view.cjs',
    'dist/solid/view/index.d.ts',
    'dist/manifold.wasm',
    'dist/solid-LICENSE.txt',
    'licenses/manifold-3d-Apache-2.0.txt',
    'licenses/earcut-ISC.txt',
    'licenses/fflate-MIT.txt',
    'licenses/three-MIT.txt',
    'solid/index.js',
    'solid/package.json',
    'solid/view/index.js',
    'solid/view/package.json',
    'dist/operations-full.mjs',
    'dist/operations-words.mjs',
    'dist/operations-words.cjs',
    'operations/words/index.js',
    'operations/words/package.json',
    'dist/design.mjs',
    'dist/design.cjs',
    'dist/design/index.d.ts',
    'design/index.js',
    'design/package.json',
    'dist/design-content.mjs',
    'dist/design-content.cjs',
    'dist/design/content.d.ts',
    'design/content/index.js',
    'design/content/package.json',
    'dist/draw.mjs',
    'dist/draw.cjs',
    'dist/draw/index.d.ts',
    'draw/index.js',
    'draw/package.json',
    'dist/art.mjs',
    'dist/art.cjs',
    'dist/art/index.d.ts',
    'art/index.js',
    'art/package.json',
    'dist/shapes.mjs',
    'dist/shapes.cjs',
    'dist/shapes/index.d.ts',
    'shapes/index.js',
    'dist/lines.mjs',
    'dist/lines.cjs',
    'dist/core/slateLines.d.ts',
    'lines/index.js',
    'dist/boards.mjs',
    'dist/boards.cjs',
    'dist/boards/index.d.ts',
    'boards/index.js',
    'dist/workshop-rules.mjs',
    'dist/workshop-rules.cjs',
    'dist/workshops/rules.d.ts',
    'workshops/rules/index.js',
    'workshops/rules/package.json',
    'workshops/model/index.js',
    'workshops/model/package.json',
    'operations/package.json',
    'shapes/package.json',
    'lines/package.json',
  ]) {
    if (!paths.has(required)) {
      throw new Error(`Packed artifact is missing ${required}`)
    }
  }

  // OpenCascade reads our STEP files back in tests and is never shipped; the libraries 3D is built with are inside the
  // built files, so nobody who installs slateboxjs installs them.
  const stray = [...paths].filter((path) => /occt|opencascade/i.test(path))
  if (stray.length) throw new Error('OpenCascade is in the package: ' + stray.join(', '))
  for (const name of ['occt-wasm', 'gltf-validator', 'three', 'manifold-3d', 'earcut', 'fflate']) {
    if (expectedPackage.dependencies?.[name] || expectedPackage.peerDependencies?.[name]) throw new Error(name + ' must stay a development dependency')
  }

  writeFileSync(
    join(sandbox, 'package.json'),
    JSON.stringify(
      {
        private: true,
        type: 'module',
        dependencies: { slateboxjs: `file:${tarball}` },
        devDependencies: { typescript: '^5.3.3', react: '^18.3.1', 'react-dom': '^18.3.1', '@types/react': '^18.3.0' },
      },
      null,
      2
    )
  )
  writeFileSync(
    join(sandbox, 'tsconfig.json'),
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2020',
          module: 'ESNext',
          moduleResolution: 'Bundler',
          lib: ['ES2020', 'DOM'],
          strict: true,
          noEmit: true,
          skipLibCheck: false,
        },
        include: ['consumer.ts'],
      },
      null,
      2
    )
  )
  writeFileSync(
    join(sandbox, 'consumer.ts'),
    `import SlateboxJS, { Slatebox, utils, type SlateJSON } from 'slateboxjs'
import 'slateboxjs/style.css'
import { createElement } from 'react'
import { WorkshopBoard, type WorkshopBoardProps } from 'slateboxjs/workshops'
import { validateWorkshop, encodeWorkshopFragment } from 'slateboxjs/workshops/model'
import { mountWorkshop } from 'slateboxjs/workshops/mount'
import { applyPlanToJSON, type SlateOperationPlan } from 'slateboxjs/operations'
import { SolidRefusal, loadSolids, type SolidEngine, type SolidModel } from 'slateboxjs/solid'
import { mountSolidView, type SolidView } from 'slateboxjs/solid/view'
import { drawSvg, drawingPlan, type DrawResult } from 'slateboxjs/draw'
import { artPlan, drawArt, type ArtResult } from 'slateboxjs/art'
import { DraggableRenderer, type Draggable, type DragSpecBuilder, produceAmb } from 'slateboxjs/dragology'
import { Slate as CanvasSlate } from 'slateboxjs/canvas'
const readOnly: InstanceType<typeof CanvasSlate> = new CanvasSlate(document.createElement('div'), { enabled: false })
void readOnly.isDrawingLine()
const toStep = async () => { const { checkSolids, resolveSolids, writeSolids } = await loadSolids(), model: SolidModel = resolveSolids({ options: {}, nodes: [] }); if (checkSolids(model, { for: 'cad' }).ok) return (await writeSolids(model, { format: 'step', name: 'Bracket' })).bytes; throw new SolidRefusal([]) }
const show = (engine: SolidEngine): SolidView => mountSolidView(document.createElement('div'), { slate: { options: {}, nodes: [] }, engine, readOnly: true, phone: false, onSelect() {}, onEdit() {}, onOpenIn2D() {}, onProblem() {} })
void [toStep, show]
const drawn: Promise<DrawResult> = drawSvg({ describe: 'a kite', generate: async (prompt) => prompt })
const art: Promise<ArtResult> = drawArt({ describe: 'a kite', kind: 'sticker', colors: [{ name: 'accent', hex: '#cf2a1b' }], generate: async (prompt) => prompt })
void art.then((a) => { if (a.ok) { const plan: SlateOperationPlan = artPlan(a, { x: 0, y: 0 }); void plan } })
void drawn.then((d) => { if (d.ok) { const plan: SlateOperationPlan = drawingPlan(d, { x: 0, y: 0 }); void plan } })
const fieldNotes = validateWorkshop({
  version: 1, title: 'Sound check', lanes: [{id:'notes', label:'Notes'}, {id:'check', label:'Rehearsal', capacity:2}],
  cards: [{id:'cue', label:'Try a headphone cue', laneId:'notes'}]
})
const boardProps: WorkshopBoardProps = {
  fitLanes: true, value: fieldNotes, onPreview: candidate => { void candidate?.cards },
  onChange: committed => { encodeWorkshopFragment(committed) },
}
void createElement(WorkshopBoard, boardProps)
const mounted = mountWorkshop(document.createElement('div'), fieldNotes, { onChange: board => validateWorkshop(board) })
mounted.update(fieldNotes)
mounted.destroy()
const legal = produceAmb({ friday: false }, draft => { draft.friday = true })
const render: Draggable<{friday: boolean}> = () => createElement('g')
void [legal, render, DraggableRenderer]
type Builder = DragSpecBuilder<{friday: boolean}>


const edit: SlateOperationPlan = { message: 'Added', operations: [{ kind: 'add_nodes', count: 1, shape: 'rectangle', ids: ['x1'] }] }
const created: string[] = applyPlanToJSON({ options: {}, nodes: [] }, edit).report.created
void created

const factory: typeof SlateboxJS = SlateboxJS
const id: string = utils.guid()
const legacyNode = new Slatebox.node({ id, text: 'package smoke test' })
const saved: SlateJSON | undefined = undefined

void factory
void legacyNode
void saved
`
  )

  run('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund'], sandbox)
  run('npx', ['tsc', '--noEmit'], sandbox)
  run(
    'node',
    [
      '--input-type=module',
      '--eval',
      "const m = await import('slateboxjs'); if (typeof m.default !== 'function' || typeof m.Slatebox !== 'object') process.exit(1)",
    ],
    sandbox
  )
  run(
    'node',
    [
      '--eval',
      "const m = require('slateboxjs'); if (typeof m.default !== 'function' || typeof m.Slatebox !== 'object') process.exit(1)",
    ],
    sandbox
  )

  // The canvas entry loads in Node without a DOM in both module systems, and exports the canvas.
  const canvasCheck = "if (typeof api.Slate !== 'function' || !Array.isArray(api.AGENT_PALETTE) || typeof api.visibleAgents !== 'function') throw Error('The canvas entry has no Slate or agent helpers')"
  run('node', ['--input-type=module', '--eval', "import * as api from 'slateboxjs/canvas';" + canvasCheck], sandbox)
  run('node', ['--eval', "const api = require('slateboxjs/canvas');" + canvasCheck], sandbox)

  const operationsCheck = "const plan = { message: 'Added', operations: [{ kind: 'add_nodes', count: 1, shape: 'rectangle', ids: ['x1'] }] }; if (typeof document !== 'undefined' || api.applyPlanToJSON({ options: {}, nodes: [] }, plan).report.created[0] !== 'x1') throw Error('Operations entry failed without a DOM')"
  run('node', ['--input-type=module', '--eval', "import * as api from 'slateboxjs/operations';" + operationsCheck], sandbox)
  run('node', ['--eval', "const api = require('slateboxjs/operations');" + operationsCheck], sandbox)
  const shapesCheck = "if (typeof document !== 'undefined' || !api.prepareShape({ name: 'box', d: 'M0 0H10V10H0Z' }).ok) throw Error('Shapes entry failed without a DOM')"
  run('node', ['--input-type=module', '--eval', "import * as api from 'slateboxjs/shapes';" + shapesCheck], sandbox)
  run('node', ['--eval', "const api = require('slateboxjs/shapes');" + shapesCheck], sandbox)
  // slateboxjs/lines: a stored slate's lines without a DOM, in both module systems.
  const linesCheck = "const slate = { nodes: [{ options: { id: 'a', xPos: 0, yPos: 0, width: 100, height: 60 }, relationships: { associations: [{ id: 'a->b', parentId: 'a', childId: 'b', lineType: 'orthogonal' }] } }, { options: { id: 'b', xPos: 300, yPos: 200, width: 100, height: 60 } }] }; const out = api.slateLineLayout(slate); if (typeof document !== 'undefined' || out.lines.length !== 1 || !out.lines[0].d.startsWith('M')) throw Error('Lines entry failed without a DOM')"
  run('node', ['--input-type=module', '--eval', "import * as api from 'slateboxjs/lines';" + linesCheck], sandbox)
  run('node', ['--eval', "const api = require('slateboxjs/lines');" + linesCheck], sandbox)

  // slateboxjs/solid loads without a DOM in both module systems, and makes a file that needs the kernel (a cut across an oval) with the wasm the package ships. The cut takes the oval's right end, so what is left is 19.877 mm across and not 20.
  const solidCheck = "if (typeof document !== 'undefined' || api.formatLength(120, 'mm') !== '120 mm' || typeof api.loadSolids !== 'function') throw Error('Solid entry failed without a DOM'); const wasm = fs.readFileSync(wasmFile); const note = (id, x, more) => ({ options: { id, text: id, x, y: 0, width: 200, height: 100, shape: 'ellipse', backgroundColor: '#336699', ...more }, relationships: { associations: [] } }); const slate = { options: { space3d: { v: 1, mmPerUnit: 0.1 } }, nodes: [note('a', 0), note('b', 180, { width: 60, height: 60, solidKind: 'cut' })] }; api.solidEngine({ kernel: () => api.loadKernel(wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength)) }).write({ slate, format: 'stl', name: 'x' }).then(({ bytes, size }) => { if (bytes.length < 1000 || Math.abs(size.x - 19.877) > 0.001) throw Error('Solid entry made no file with its kernel') })"
  run('node', ['--input-type=module', '--eval', "import * as api from 'slateboxjs/solid'; import fs from 'node:fs'; const wasmFile = new URL(import.meta.resolve('slateboxjs/solid/manifold.wasm'));" + solidCheck], sandbox)
  run('node', ['--eval', "const api = require('slateboxjs/solid'), fs = require('node:fs'), wasmFile = require.resolve('slateboxjs/solid/manifold.wasm');" + solidCheck], sandbox)

  const upstream = await import('dragology')
  const expectedExports = Object.keys(upstream).sort()
  const parity = `const expected = ${JSON.stringify(expectedExports)}; if (JSON.stringify(Object.keys(api).sort()) !== JSON.stringify(expected)) throw Error('Dragology export mismatch'); if (api.runAmb(() => api.amb([1,2])).join() !== '1,2') throw Error('Dragology candidate enumeration failed')`
  run('node', ['--input-type=module', '--eval', "import * as api from 'slateboxjs/dragology';" + parity], sandbox)
  run('node', ['--eval', "const api = require('slateboxjs/dragology');" + parity], sandbox)
  const bundledLicense = readFileSync(join(sandbox, 'node_modules/slateboxjs/dist/workshops-LICENSE.txt'), 'utf8')
  const upstreamLicense = readFileSync(join(projectRoot, 'node_modules/dragology/LICENSE'), 'utf8')
  if (!bundledLicense.includes(upstreamLicense) ||
      readFileSync(join(sandbox, 'node_modules/slateboxjs/licenses/Dragology-MIT.txt'), 'utf8') !== upstreamLicense) {
    throw new Error('Dragology MIT attribution differs from the integrated release')
  }
  const installed = JSON.parse(
    readFileSync(join(sandbox, 'node_modules/slateboxjs/package.json'), 'utf8')
  )
  if (
    installed.name !== expectedPackage.name ||
    installed.version !== expectedPackage.version
  ) {
    throw new Error(
      `Installed unexpected package ${installed.name}@${installed.version}`
    )
  }

  console.log(
    `Verified ${installed.name}@${installed.version}: packed files, fresh install, ESM/CJS entry points, public CSS export, full Dragology export and license parity, the DOM-free operations entry, and strict TypeScript consumer.`
  )
} finally {
  rmSync(sandbox, { recursive: true, force: true })
}
