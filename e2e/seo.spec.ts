import { expect, test } from '@playwright/test'

// SEO and locale checks on the static output served by the nginx preview. HTTP only: no browser needed.
const pathOf = (url: string) => new URL(url).pathname

test('sitemap lists every page in both locales with hreflang alternates', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => pathOf(m[1]!))

  expect(locs).toContain('/')
  expect(locs).toContain('/en/')
  expect(locs).toContain('/about/')
  expect(locs).toContain('/en/gallery/')
  expect(xml).toContain('hreflang="en"')
  expect(new Set(locs).size).toBe(locs.length)
})

test('robots.txt points at the sitemap', async ({ request }) => {
  const body = await (await request.get('/robots.txt')).text()
  expect(body).toMatch(/Allow: \//)
  expect(body).toMatch(/Sitemap: .*\/sitemap\.xml/)
})

test('home: canonical, hreflang, School JSON-LD', async ({ request }) => {
  const html = await (await request.get('/')).text()
  expect(html).toContain('<html lang="bn"')
  expect(html).toMatch(/rel="canonical" href="[^"]+\/"/)
  for (const code of ['en', 'bn', 'x-default']) expect(html).toMatch(new RegExp(`hrefLang="${code}"`, 'i'))
  const ld = html.match(/application\/ld\+json">([^<]+)</)?.[1]
  expect(JSON.parse(ld!)['@type']).toBe('School')
})

test('second locale: lang, canonical and a switcher link to the same page', async ({ request }) => {
  const second = await (await request.get('/en/about/')).text()
  expect(second).toContain('<html lang="en"')
  expect(pathOf(second.match(/rel="canonical" href="([^"]+)"/)![1]!)).toBe('/en/about/')

  const first = await (await request.get('/about/')).text()
  expect(first).toMatch(/href="\/en\/about\/"[^>]*lang="en"|lang="en"[^>]*href="\/en\/about\/"/)
})

test('unknown pages answer 404 with the 404 page', async ({ request }) => {
  for (const url of ['/nope/', '/en/nope/', '/messages/librarian/']) {
    const response = await request.get(url)
    expect(response.status(), url).toBe(404)
    expect(await response.text()).toContain('404')
  }
})

test('every page in the sitemap has a title, description, canonical and hreflang for both languages', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = pathOf(match[1]!)
    const html = await (await request.get(path)).text()
    expect(html, path).toContain(`<html lang="${path.startsWith('/en/') ? 'en' : 'bn'}"`)
    expect(html, path).toMatch(/<title>[^<]+<\/title>/)
    expect(html, path).toMatch(/<meta name="description" content="[^"]+"/)
    expect(pathOf(html.match(/rel="canonical" href="([^"]+)"/)![1]!), path).toBe(path)
    for (const code of ['en', 'bn', 'x-default']) expect(html, path).toMatch(new RegExp(`hrefLang="${code}"`, 'i'))
  }
})
