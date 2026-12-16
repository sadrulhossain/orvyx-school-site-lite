import { expect, test } from '@playwright/test'

// The home page of the sample school: every section in the order of sections.js, and the hero slider.
const ORDER = ['hero', 'quickActions', 'notices', 'messages', 'about', 'news', 'clubs', 'achievements', 'gallery', 'alumni', 'tiles', 'location']

for (const url of ['/', '/en/']) {
  test(`home sections are in order: ${url}`, async ({ page }) => {
    await page.goto(url)
    expect(await page.locator('main > section').evaluateAll((sections) => sections.map((s) => s.id))).toEqual(ORDER)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('#gallery li')).toHaveCount(8)
  })
}

const position = (track: Element) => track.scrollLeft

test('slider advances, and stays still once paused', async ({ page }) => {
  await page.clock.install()
  await page.goto('/')
  const track = page.locator('#hero ul')
  const pause = page.getByRole('button', { name: 'স্লাইড থামান' })
  await expect(pause).toBeVisible()
  expect(await track.evaluate(position)).toBe(0)
  await page.clock.runFor(6500)
  await expect.poll(() => track.evaluate(position)).toBeGreaterThan(0)

  await pause.click()
  await page.waitForTimeout(1000)
  const stopped = await track.evaluate(position)
  await page.clock.runFor(20000)
  await page.waitForTimeout(500)
  expect(await track.evaluate(position)).toBe(stopped)
})

test('slider does not move by itself for visitors who prefer reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.clock.install()
  await page.goto('/')
  await page.clock.runFor(20000)
  expect(await page.locator('#hero ul').evaluate(position)).toBe(0)
  await expect(page.getByRole('button', { name: 'স্লাইড থামান' })).toHaveCount(0)
})
