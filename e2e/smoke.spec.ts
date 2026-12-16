import { expect, test } from '@playwright/test'

// Smoke tests against the nginx preview of ./out (no screenshots). Bangla is served at the root, English under /en/.
const notFoundBn = 'পাতাটি পাওয়া যায়নি'

test('home loads with a heading, navigation and a visible hero image', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'প্রধান মেনু' })).toBeVisible()
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
  await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached()

  const hero = page.locator('#hero img')
  await expect(hero).toBeVisible()
  expect(await hero.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
})

test('language switch goes to the same page in the other language and back', async ({ page }) => {
  await page.goto('/about/')
  const heading = await page.getByRole('heading', { level: 1 }).textContent()

  await page.locator('header a[lang="en"]:visible').click()
  await expect(page).toHaveURL(/\/en\/about\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(heading!)

  await page.locator('header a[lang="bn"]:visible').click()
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
  await page.goto('/gallery/')
  await page.locator('#gallery button').first().click()
  const dialog = page.locator('dialog')
  await expect(dialog).toBeVisible()
  await page.getByRole('button', { name: 'বন্ধ করুন' }).click()
  await expect(dialog).toBeHidden()
})
