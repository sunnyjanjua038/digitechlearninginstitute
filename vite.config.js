import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Make `npm run preview` behave like the production host (Vercel): serve the
 * pre-rendered dist/<route>/index.html for each page, and dist/404.html with a
 * 404 status for anything else. The dev server is unaffected.
 */
function prerenderedPreview() {
  return {
    name: 'prerendered-preview',
    configurePreviewServer(server) {
      const outDir = join(server.config.root, server.config.build.outDir)
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next()
        const path = decodeURIComponent((req.url || '/').split('?')[0])
        if (/\.[a-z0-9]+$/i.test(path)) return next() // assets, sitemap.xml, robots.txt

        const clean = path.replace(/\/+$/, '')
        const page = join(outDir, clean, 'index.html')
        const notFound = join(outDir, '404.html')
        const file = existsSync(page) ? page : existsSync(notFound) ? notFound : null
        if (!file) return next()

        res.statusCode = file === page ? 200 : 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(readFileSync(file))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerenderedPreview()],
})
