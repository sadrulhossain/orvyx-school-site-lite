import { expect, test } from '@playwright/test'

// Every exported page, both languages: it loads, has no form, and its download links serve real PDFs. HTTP only.
test('every route in the sitemap loads without a form, and every PDF link works', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname)
  const downloads = new Set<string>()
  const links = new Set<string>()

  for (const prefix of ['', '/en']) {
    for (const path of ['/about/governing-body/', '/messages/principal/', '/faculty/', '/academic/secondary/', '/calendar/', '/syllabus/', '/admission/']) {
      expect(paths).toContain(`${prefix}${path}`)
    }
  }
  for (const path of paths) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    const html = await response.text()
    expect(html, path).not.toMatch(/<(form|input|textarea|select)[\s>]/)
    for (const match of html.matchAll(/href="([^"]+\.pdf)"/g)) downloads.add(match[1]!)
    // Links to pages of this site (not files, not other hosts).
    for (const match of html.matchAll(/<a [^>]*href="(\/[^"#?]*\/)"/g)) links.add(match[1]!)
  }

  for (const link of links) expect((await request.get(link)).status(), link).toBe(200)
  expect(downloads.size).toBe(5)
  for (const file of downloads) {
    const response = await request.get(file)
    expect(response.status(), file).toBe(200)
    expect((await response.body()).subarray(0, 5).toString(), file).toBe('%PDF-')
  }
})

test('no page scrolls sideways on a 360px phone', async ({ page, request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  await page.setViewportSize({ width: 360, height: 740 })
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(match[1]!).pathname
    await page.goto(path)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(360)
  }
})
