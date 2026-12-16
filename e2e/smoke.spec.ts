import { expect, test } from '@playwright/test'

// Smoke tests against the nginx preview of ./out (no screenshots). Bangla is served at the root, English under /en/.
const notFoundBn = 'পাতাটি পাওয়া যায়নি'

test('home loads with a heading, navigation and a visible hero image', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'প্রধান মেনু' })).toBeVisible()
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
  await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached()

  const hero = page.locator('#hero img').first()
  await expect(hero).toBeVisible()
  expect(await hero.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
})

test('language switch goes to the same page in the other language and back', async ({ page }) => {
  await page.goto('/about/')
  const heading = await page.getByRole('heading', { level: 1 }).textContent()

  await page.locator('a[lang="en"][hreflang="en"]').click()
  await expect(page).toHaveURL(/\/en\/about\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(heading!)

  await page.locator('a[lang="bn"][hreflang="bn"]').click()
  await expect(page).toHaveURL(/:\/\/[^/]+\/about\/$/)
})

test('404 in both languages', async ({ page }) => {
  const missing = await page.goto('/missing-page/')
  expect(missing?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(notFoundBn)

  const second = await page.goto('/en/missing-page/')
  expect(second?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found')
})

test('gallery lightbox opens and closes', async ({ page }) => {
  await page.goto('/gallery/sports/')
  await page.locator('main button[aria-haspopup="dialog"]').first().click()
  const dialog = page.locator('dialog')
  await expect(dialog).toBeVisible()
  await page.getByRole('button', { name: 'বন্ধ করুন' }).click()
  await expect(dialog).toBeHidden()
})

test('menu opens by keyboard, closes on Escape, and no request leaves the site', async ({ page, baseURL }) => {
  const outside: string[] = []
  page.on('request', (request) => {
    if (new URL(request.url()).host !== new URL(baseURL!).host) outside.push(request.url())
  })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  const menu = page.getByRole('navigation', { name: 'প্রধান মেনু' })
  await expect(menu.locator('details')).toHaveCount(6)
  const first = menu.locator('details').first()
  await first.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(first).toHaveAttribute('open', '')
  await page.keyboard.press('Tab')
  await expect(first.getByRole('link').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(first).not.toHaveAttribute('open')
  await expect(first.locator('summary')).toBeFocused()
  expect(outside).toEqual([])
})

test('mobile menu works by touch and the page does not scroll sideways', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 360, height: 740 }, hasTouch: true })
  const page = await context.newPage()
  for (const url of ['/', '/en/']) {
    await page.goto(url)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), url).toBeLessThanOrEqual(360)
  }
  await page.goto('/')
  await page.getByRole('button', { name: 'মেনু' }).tap()
  const group = page.locator('#mobile-menu details').first()
  await group.locator('summary').tap()
  await expect(group.getByRole('link').first()).toBeVisible()
  await context.close()
})
