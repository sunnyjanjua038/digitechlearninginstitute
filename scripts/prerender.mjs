// Build-time pre-rendering.
//
// Runs after `vite build` (client) and `vite build --ssr` (server bundle in
// .ssr/). For every route in src/routes.js it renders the React app to HTML,
// moves that page's <title>/<meta>/<link> tags into <head>, and writes
// dist/<route>/index.html. It also writes dist/404.html (an empty app shell
// the host serves for unknown URLs), sitemap.xml and robots.txt.

import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, '.ssr')

const { render, prerenderRoutes, site } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)

const template = await readFile(join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--app-html--> placeholder inside #root')
}

// The template's own title/description/OG tags are defaults for the 404 shell
// and the dev server. Pre-rendered pages replace them with their own.
const PAGE_HEAD_TAGS = [
  /\s*<title>[\s\S]*?<\/title>/g,
  /\s*<meta\s+name="description"[^>]*>/g,
  /\s*<meta\s+property="og:[^"]*"[^>]*>/g,
  /\s*<meta\s+name="twitter:[^"]*"[^>]*>/g,
  /\s*<link\s+rel="canonical"[^>]*>/g,
]
const stripPageHead = (html) => PAGE_HEAD_TAGS.reduce((out, re) => out.replace(re, ''), html)

// React 19 emits hoisted <title>/<meta>/<link> at the very start of the
// rendered string; peel them off so they can go into <head>.
const HOISTED = /^(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*\/?>|<link\b[^>]*\/?>)/
function splitHead(rendered) {
  let head = ''
  let body = rendered
  let match
  while ((match = body.match(HOISTED))) {
    head += match[0]
    body = body.slice(match[0].length)
  }
  return { head, body }
}

const baseTemplate = stripPageHead(template)

function pageHtml(head, body) {
  return baseTemplate
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<!--app-html-->', body)
}

function outFile(route) {
  return route === '/' ? join(dist, 'index.html') : join(dist, ...route.split('/').filter(Boolean), 'index.html')
}

const failures = []
for (const route of prerenderRoutes) {
  try {
    const { head, body } = splitHead(render(route))
    if (!head.includes('<title>')) throw new Error('page rendered no <title>')
    const file = outFile(route)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, pageHtml(head, body))
  } catch (err) {
    failures.push(`${route}: ${err.message}`)
  }
}
if (failures.length) {
  console.error(`Pre-rendering failed:\n  ${failures.join('\n  ')}`)
  process.exit(1)
}

// 404 fallback: an empty shell. The browser app renders NotFound (or any page
// that exists but was not pre-rendered) client-side; the host returns it with
// a 404 status so search engines do not index it.
await writeFile(
  join(dist, '404.html'),
  template
    .replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>')
    .replace('<!--app-html-->', ''),
)

// sitemap.xml + robots.txt, both built from site.url
const base = site.url.replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${prerenderRoutes
  .map((route) => `  <url><loc>${base}${route}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`)

await rm(ssrDir, { recursive: true, force: true })

console.log(`Pre-rendered ${prerenderRoutes.length} pages, plus 404.html, sitemap.xml and robots.txt.`)
if (base.includes('TODO')) {
  console.warn('Warning: site.url in src/data/site.js is still a placeholder. Canonical links and the sitemap point at it.')
}
