// Brand files. Usage: node scripts/brand.js [root]   (pnpm brand)
// 1. Draws the dummy school logo to content/brand/logo.png (512x512, transparent) ONLY if that file is missing.
// 2. Derives the header logo, favicon, touch icon and sharing image in public/brand from logo.png alone.
// To use a school's logo, replace content/brand/logo.png and run this again.
import { access, mkdir, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import sharp from 'sharp'

const root = resolve(process.argv[2] ?? fileURLToPath(new URL('..', import.meta.url)))
const source = join(root, 'content/brand/logo.png')
const output = join(root, 'public/brand')

// The initials are drawn as strokes on a 4x6 grid, so the result does not depend on the fonts installed.
const GLYPHS = {
  A: 'M0 6 2 0 4 6M.8 4H3.2', B: 'M0 0V6H3L4 5V4L3 3H0M3 3L4 2V1L3 0H0', C: 'M4 1 3 0H1L0 1V5L1 6H3L4 5', D: 'M0 0V6H2L4 4V2L2 0Z',
  E: 'M4 0H0V6H4M0 3H3', F: 'M4 0H0V6M0 3H3', G: 'M4 1 3 0H1L0 1V5L1 6H3L4 5V3H2', H: 'M0 0V6M4 0V6M0 3H4', I: 'M1 0H3M2 0V6M1 6H3',
  J: 'M4 0V5L3 6H1L0 5', K: 'M0 0V6M4 0 0 3 4 6', L: 'M0 0V6H4', M: 'M0 6V0L2 3 4 0V6', N: 'M0 6V0L4 6V0', O: 'M1 0H3L4 1V5L3 6H1L0 5V1Z',
  P: 'M0 6V0H3L4 1V2L3 3H0', Q: 'M1 0H3L4 1V5L3 6H1L0 5V1ZM2.5 4.5 4 6', R: 'M0 6V0H3L4 1V2L3 3H0M2 3 4 6',
  S: 'M4 1 3 0H1L0 1V2L1 3H3L4 4V5L3 6H1L0 5', T: 'M0 0H4M2 0V6', U: 'M0 0V5L1 6H3L4 5V0', V: 'M0 0 2 6 4 0', W: 'M0 0 1 6 2 2 3 6 4 0',
  X: 'M0 0 4 6M4 0 0 6', Y: 'M0 0 2 3 4 0M2 3V6', Z: 'M0 0H4L0 6H4',
}

/** Up to three initials of the school's English name; other scripts have no glyphs and are skipped. */
export function initials(name) {
  return name.split(/\s+/).map((word) => word.charAt(0).toUpperCase()).filter((c) => c in GLYPHS).slice(0, 3)
}

/** A shield with an open book and the initials. */
export function dummyLogo(name) {
  const letters = initials(name)
  const scale = 12
  const step = 6 * scale
  const left = 256 - (letters.length * step - 2 * scale) / 2
  const text = letters
    .map((c, i) => `<path transform="translate(${left + i * step} 300) scale(${scale})" d="${GLYPHS[c]}" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>`)
    .join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <path d="M256 16 464 84V264C464 384 376 456 256 496 136 456 48 384 48 264V84Z" fill="#183c7d" stroke="#f59e0b" stroke-width="20" stroke-linejoin="round"/>
  <path d="M250 154C214 128 170 124 126 134V238C170 228 214 232 250 258ZM262 154C298 128 342 124 386 134V238C342 228 298 232 262 258Z" fill="#fff"/>
  ${text}
</svg>`
}

const exists = (file) => access(file).then(() => true, () => false)
const clear = { r: 0, g: 0, b: 0, alpha: 0 }

/** logo.png fitted into a `size` square; a wide logo is padded, never cropped. */
const fit = (size) => sharp(source).resize(size, size, { fit: 'contain', background: clear })

/** logo.png centred on a white canvas. */
async function onWhite(width, height, size) {
  const logo = await fit(size).png().toBuffer()

  return sharp({ create: { width, height, channels: 4, background: '#ffffff' } }).composite([{ input: logo }]).flatten({ background: '#ffffff' })
}

export async function brand() {
  if (!(await exists(source))) {
    const { default: settings } = await import(pathToFileURL(join(root, 'src/data/settings.js')).href)
    const english = settings.default_language === 'en' ? settings.site_name : (settings.site_name_2nd ?? '')
    await mkdir(join(root, 'content/brand'), { recursive: true })
    await writeFile(source, await sharp(Buffer.from(dummyLogo(english))).png().toBuffer())
  }
  await mkdir(output, { recursive: true })
  await fit(96).png().toFile(join(output, 'logo-header.png'))
  await fit(48).png().toFile(join(output, 'favicon.png'))
  await (await onWhite(180, 180, 152)).png().toFile(join(output, 'apple-touch-icon.png'))
  await (await onWhite(1200, 630, 440)).png().toFile(join(output, 'share.png'))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await brand()
  console.log('brand: ok')
}
