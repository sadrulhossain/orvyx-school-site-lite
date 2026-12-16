// getContent(locale): the validated content of src/data/*.js, resolved for one locale.
// Data is parsed once at import time, so invalid data fails the build (scripts/validate-data.js reports it earlier, with paths).
import { secondLocale } from '../lib/i18n'
import manifest from '../generated/images.json'
import { parseContent } from './schema.js'
import about from './about.js'
import academics from './academics.js'
import achievements from './achievements.js'
import admission from './admission.js'
import alumni from './alumni.js'
import clubs from './clubs.js'
import downloads from './downloads.js'
import gallery from './gallery.js'
import navigation from './navigation.js'
import news from './news.js'
import notices from './notices.js'
import people from './people.js'
import results from './results.js'
import sections from './sections.js'
import settings from './settings.js'
import slides from './slides.js'

const data = parseContent({ settings, sections, navigation, slides, notices, news, people, about, clubs, achievements, academics, results, gallery, alumni, admission, downloads })

/**
 * Picks `x_2nd` over `x` for the second locale when it is non-empty; otherwise the default text stays. `_2nd` keys are dropped.
 * @template T
 * @param {T} value
 * @param {boolean} useSecond
 * @returns {T}
 */
function localize(value, useSecond) {
  if (Array.isArray(value)) return /** @type {any} */ (value.map((item) => localize(item, useSecond)))
  if (value && typeof value === 'object') {
    /** @type {Record<string, unknown>} */
    const out = {}
    for (const [key, item] of Object.entries(value)) {
      if (key.endsWith('_2nd')) continue
      const alt = /** @type {Record<string, unknown>} */ (value)[`${key}_2nd`]
      out[key] = useSecond && typeof alt === 'string' && alt.trim() !== '' ? alt : localize(item, useSecond)
    }

    return /** @type {any} */ (out)
  }

  return value
}

/**
 * An image file name from the data (content/images/hero.jpg) as the manifest entry scripts/images.js wrote for it.
 * Throws, naming the file, when the pipeline has not produced it.
 * @param {string} name
 */
function entry(name) {
  const found = /** @type {Record<string, { src: string, width: number, height: number, variants: Record<string, string> }>} */ (manifest)[name]
  if (!found) throw new Error(`Image "${name}" is not in the manifest: add it to content/images and run pnpm images`)

  return found
}

/** The Media the views take: plain src, WebP widths for srcset and the intrinsic size. */
const media = (/** @type {string | null} */ name) => {
  if (!name) return null
  const { src, width, height, variants } = entry(name)

  return { url: src, webp: variants, width, height }
}

/** Plain URL of an image for places that take a string (logo, favicon, social card): the widest generated variant. */
const widest = (/** @type {string | null} */ name) => {
  if (!name) return null
  const { src, variants } = entry(name)
  const widths = Object.keys(variants).map(Number)

  return widths.length ? /** @type {string} */ (variants[String(Math.max(...widths))]) : src
}

/** @param {any} row */
const withImage = (row) => ({ ...row, image: media(row.image) })

/**
 * @param {string} locale
 * @returns {import('../lib/content').Content}
 */
export function getContent(locale) {
  const l = /** @type {any} */ (localize(data, locale === secondLocale))

  return {
    ...l,
    settings: { ...l.settings, logo: widest(l.settings.logo), favicon: widest(l.settings.favicon), seo: { ...l.settings.seo, og_image: widest(l.settings.seo.og_image) } },
    // Visible sections in display order.
    sections: l.sections
      .map((/** @type {any} */ s, /** @type {number} */ i) => ({ id: i + 1, key: s.key, title: s.heading, content: s.text ?? null, image: media(s.image), sort_order: s.order, is_visible: s.visible }))
      .filter((/** @type {any} */ s) => s.is_visible)
      .sort((/** @type {any} */ a, /** @type {any} */ b) => a.sort_order - b.sort_order),
    slides: l.slides.map(withImage),
    news: l.news.map(withImage),
    clubs: l.clubs.map(withImage),
    gallery: {
      albums: l.gallery.albums.map((/** @type {any} */ a) => ({ ...a, photos: a.photos.map(withImage) })),
      videos: l.gallery.videos.map((/** @type {any} */ v) => ({ ...v, poster: media(v.poster) })),
    },
  }
}
