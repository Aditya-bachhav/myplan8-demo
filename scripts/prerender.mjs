import { readFile, writeFile } from 'node:fs/promises'
import { searchPolicy, socialMetadata } from './seo.mjs'

process.env.NODE_ENV = 'production'
const { render } = await import('../.prerender/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')
const policy = searchPolicy(process.env)
const title = template.match(/<title>([^<]+)<\/title>/)?.[1]
const description = template.match(/<meta name="description" content="([^"]+)"/)?.[1]
const mount = '<div id="root"></div>'
const robotsTag = /<meta name="robots" content="[^"]+"\s*\/>/
if (!title || !description || !template.includes(mount) || !robotsTag.test(template)) {
  throw new Error('Missing title, description, robots directive or React root in the Vite HTML template.')
}

// React 19 emits image preload hints before the page. Keep those resources outside the hydration root.
const content = render()
const hints = content.match(/^(?:<link [^>]*>)+/)?.[0] || ''
const body = content.slice(hints.length)
if (!body.includes('<h1') || !body.includes('<main')) throw new Error('Homepage did not render.')
const metadata = socialMetadata(policy, title, description)
const html = template
  .replace(robotsTag, '<meta name="robots" content="' + policy.directive + '" />')
  .replace('</head>', () => '  ' + metadata + '\n    ' + hints + '\n  </head>')
  .replace(mount, () => '<div id="root">' + body + '</div>')

await writeFile('dist/index.html', html)
await writeFile('dist/robots.txt', policy.robots)
if (policy.sitemap) await writeFile('dist/sitemap.xml', policy.sitemap)
console.log('Prerendered homepage · ' + (policy.canonical ?? 'noindex'))
