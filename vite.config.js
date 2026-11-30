import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { pages, renderPage } from './seo-pages.js'

// Après le build, écrit dist/<chemin>/index.html pour chaque page détaillée (voir seo-pages.js)
function seoPages() {
  let outDir
  return {
    name: 'seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const html = readFileSync(resolve(outDir, 'index.html'), 'utf8')
      for (const page of pages) {
        const file = resolve(outDir, `.${page.path}/index.html`)
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, renderPage(html, page))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoPages()],
})
