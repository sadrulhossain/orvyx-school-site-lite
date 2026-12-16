import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Every route of both languages in a real browser: no script error, no request to another host, no serious axe finding.
test('every route renders cleanly and passes axe', async ({ page, request, baseURL }) => {
  test.setTimeout(10 * 60_000)
  const xml = await (await request.get('/sitemap.xml')).text()
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(`${page.url()}: ${error.message}`))
  // The preview is plain HTTP on a non-local host name, so Chromium reports the ignored COOP header; live sites use HTTPS.
  page.on('console', (message) => message.type() === 'error' && !message.text().startsWith('The Cross-Origin-Opener-Policy header has been ignored') && errors.push(`${page.url()}: ${message.text()}`))
  page.on('request', (r) => {
    if (r.url().startsWith('http') && new URL(r.url()).host !== new URL(baseURL!).host) errors.push(`${page.url()}: requests ${r.url()}`)
  })

  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(match[1]!).pathname
    await page.goto(path)
    await expect(page.locator('h1'), path).toHaveCount(1)
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect.soft(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`), path).toEqual([])
  }
  expect(errors).toEqual([])
})
