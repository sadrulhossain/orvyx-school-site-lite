import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// WCAG 2.1 A/AA scan of every public page in both languages, against the nginx preview of ./out (no screenshots).
const paths = ['/', '/about/', '/about/governing-body/', '/about/recognition/', '/messages/', '/messages/principal/', '/faculty/', '/staff/', '/academic/', '/academic/primary/', '/academic/routines/', '/calendar/', '/syllabus/', '/admission/', '/notices/', '/notices/exam/', '/notices/admission-open/', '/news/', '/news/cultural/', '/news/sports-day/', '/clubs/', '/clubs/science/', '/achievements/', '/results/', '/gallery/sports/', '/alumni/', '/gallery/', '/contact/', '/privacy/', '/terms/', '/missing-page/']
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']

const summary = (violations: Awaited<ReturnType<AxeBuilder['analyze']>>['violations']) =>
  violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)

for (const prefix of ['', '/en']) {
  for (const path of paths) {
    const url = prefix ? `${prefix}${path}` : path

    test(`axe: ${url}`, async ({ page }) => {
      await page.goto(url)
      await expect(page.locator('h1').first()).toBeVisible()

      expect(summary((await new AxeBuilder({ page }).withTags(tags).analyze()).violations)).toEqual([])
    })
  }
}

test('axe: gallery lightbox open', async ({ page }) => {
  await page.goto('/gallery/sports/')
  await page.locator('main button[aria-haspopup="dialog"]').first().click()
  await expect(page.locator('dialog')).toBeVisible()

  expect(summary((await new AxeBuilder({ page }).withTags(tags).analyze()).violations)).toEqual([])
})
