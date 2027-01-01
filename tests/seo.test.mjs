import { test } from 'node:test'
import assert from 'node:assert/strict'
import { searchPolicy, socialMetadata } from '../scripts/seo.mjs'

const production = {
  VERCEL_ENV: 'production',
  VERCEL_PROJECT_PRODUCTION_URL: 'finance.example.org',
  VERCEL_URL: 'commit-preview.example.org',
}

test('production uses a stable canonical, one sitemap entry and absolute share images', () => {
  const policy = searchPolicy(production)
  assert.equal(policy.canonical, 'https://finance.example.org/')
  assert.equal(policy.image, policy.canonical + 'preview.jpg')
  assert.match(policy.directive, /^index, follow/)
  assert.match(policy.robots, /Sitemap: https:\/\/finance\.example\.org\/sitemap\.xml/)
  assert.deepEqual(policy.sitemap.match(/<loc>.*?<\/loc>/g), ['<loc>https://finance.example.org/</loc>'])

  const head = socialMetadata(policy, 'Myplan8 concept', 'An independent design by Arceaus.')
  assert.ok(head.includes('rel="canonical" href="' + policy.canonical + '"'))
  assert.ok(head.includes('property="og:image" content="' + policy.image + '"'))
  assert.ok(head.includes('name="twitter:image" content="' + policy.image + '"'))
  assert.ok(!head.includes('commit-preview'))
  const schema = JSON.parse(head.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
  assert.equal(schema.url, policy.canonical)
  assert.equal(schema.author.name, 'Arceaus')
  assert.equal(schema.about.name, 'Myplan8')
})

test('local, development, preview and other targets always carry noindex', () => {
  for (const VERCEL_ENV of [undefined, 'development', 'preview', 'staging']) {
    const policy = searchPolicy({ ...production, VERCEL_ENV, NODE_ENV: 'production' })
    assert.match(policy.directive, /^noindex/)
    assert.equal(policy.canonical, undefined)
    assert.equal(policy.sitemap, undefined)
    assert.doesNotMatch(policy.robots, /Sitemap:|Disallow: \//)
    assert.doesNotMatch(socialMetadata(policy, 'Demo', 'Description'), /rel="canonical"|og:url|application\/ld\+json/)
  }
  assert.match(searchPolicy({}).directive, /^noindex/)
})

test('a custom domain overrides the default and never turns on preview indexing', () => {
  const env = { ...production, VITE_SITE_URL: 'https://custom.example.org/' }
  assert.equal(searchPolicy(env).canonical, env.VITE_SITE_URL)
  assert.match(searchPolicy({ ...env, VERCEL_ENV: 'preview' }).directive, /^noindex/)
})

test('missing or malformed production origins fail instead of publishing incorrect URLs', () => {
  assert.throws(() => searchPolicy({ VERCEL_ENV: 'production' }))
  for (const value of ['https://example.org/bad', 'http://example.org', 'https://user@example.org', 'https://example.org/?q=1']) {
    assert.throws(() => searchPolicy({ ...production, VITE_SITE_URL: value }))
  }
})
