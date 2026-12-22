// The 3D view's page on a port of its own, so that it never meets another dev server:
//   npx --no-install vite --config tests/harness/solid-view/vite.config.ts
//   → http://localhost:5461/tests/harness/solid-view/index.html
import { defineConfig } from 'vite'
import { tmpdir } from 'os'
import { resolve } from 'path'

const root = resolve(__dirname, '../../..')
export default defineConfig({
  root,
  cacheDir: resolve(tmpdir(), 'slatebox-solid-view-vite'),
  server: { port: Number(process.env.PORT) || 5461, strictPort: true, hmr: false, watch: null, fs: { strict: false } },
  // Every package a page here can ask for, found before the first page opens: one found later reloads the page under a test.
  optimizeDeps: { entries: ['tests/harness/solid-view/index.html', 'src/index.ts', 'src/solid/index.ts', 'src/solid/view/solid-stage.ts'], include: ['three', 'manifold-3d', 'earcut', 'fflate'] },
  resolve: { alias: { '@svgdotjs/svg.js': resolve(root, 'node_modules/@svgdotjs/svg.js') } },
})
