// Zod schemas for src/data/*.js. Plain JS on purpose: scripts/validate-data.js imports this under Node, no build step.
// `x` is the text in settings.default_language; `x_2nd` is the other language. An empty `x_2nd` falls back to `x` (see index.js).
import { z } from 'zod'

const text = z.string().trim().min(1)
const optionalText = z.string().trim().nullish()
// A file name in content/images (the originals); scripts/images.js turns it into WebP sizes.
const imagePath = z.string().regex(/^[\w.-]+\.(jpe?g|png|webp|svg)$/i, 'use a file name from content/images, for example hero.jpg')
const image = imagePath.nullable()
const hhmm = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'use HH:MM')
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'lower-case words joined by -')
const date = z.iso.date()
const count = z.int().min(0)
/** A path on this site, without the language prefix: "/about/". */
const sitePath = z.string().regex(/^\/([a-z0-9-]+\/)*$/, 'a path such as /about/')

/** `name` and `name_2nd`: the default-language text and its optional other-language text. */
const tr = (name, required = true) => ({ [name]: required ? text : optionalText, [`${name}_2nd`]: optionalText })

/** A list whose `key` values are all different. */
const unique = (item, key, label) => z.array(item).refine((rows) => new Set(rows.map((r) => r[key])).size === rows.length, `duplicate ${label}`)

export const LANGUAGES = ['bn', 'en']
export const SECTION_KEYS = ['hero', 'quickActions', 'notices', 'messages', 'about', 'news', 'clubs', 'achievements', 'gallery', 'alumni', 'tiles', 'location']
export const SOCIAL_NETWORKS = ['facebook', 'instagram', 'x', 'linkedin', 'youtube', 'tiktok']
export const NOTICE_CATEGORIES = ['general', 'academic', 'exam', 'admission']
export const NEWS_CATEGORIES = ['general', 'academic', 'cultural']
export const ROLES = ['chairperson', 'principal', 'assistant_head', 'governing_member', 'faculty', 'staff']
/** These roles have a message page, so they need the short and full texts. */
export const MESSAGE_ROLES = ['chairperson', 'principal', 'assistant_head']
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']

const day = z
  .strictObject({ open: hhmm.nullable(), close: hhmm.nullable(), closed: z.boolean() })
  .refine((d) => d.closed || (d.open !== null && d.close !== null && d.open < d.close), 'an open day needs open < close')

const flags = (...names) => z.strictObject(Object.fromEntries(names.map((n) => [n, z.boolean()])))
const lines = z.array(z.strictObject(tr('text')))
const dated = z.array(z.strictObject({ date, ...tr('title') }))
const figures = z.array(z.strictObject({ ...tr('label'), value: count }))

export const settingsSchema = z.strictObject({
  default_language: z.enum(LANGUAGES),
  ...tr('site_name'),
  ...tr('tagline', false),
  logo: z.literal('content/brand/logo.png'),
  established: z.int().min(1800).max(2100).nullable(),
  school_code: z.string().trim().nullable(),
  hours: z.strictObject(Object.fromEntries(DAYS.map((d) => [d, day]))),
  ...tr('address', false),
  // X is allowed so that a sample number can be written as 01XXX-XXXXXX.
  phone: z.string().regex(/^\+?[\dX\s()-]{6,20}$/, 'digits, spaces, + ( ) -').nullable(),
  whatsapp: z.string().regex(/^\d{7,15}$/, 'digits only, with country code, no +').nullable(),
  email: z.email().nullable(),
  social_links: z.partialRecord(z.enum(SOCIAL_NETWORKS), z.url()),
  map_url: z.url().nullable(),
  map_frame: z.strictObject({ visible: z.boolean(), url: z.url().nullable() }),
  seo: z.strictObject({ ...tr('title'), ...tr('description') }),
  contact: flags('call', 'whatsapp', 'email', 'hours', 'map'),
  quick_actions: flags('notices', 'results', 'admission', 'admission_form', 'contact'),
  credit: z.boolean(),
})

export const sectionsSchema = unique(z.strictObject({ key: z.enum(SECTION_KEYS), visible: z.boolean(), order: count, ...tr('heading'), ...tr('text', false), image }), 'key', 'section key')

export const navigationSchema = unique(z.strictObject({ key: slug, ...tr('label'), items: z.array(z.strictObject({ ...tr('label'), href: sitePath })).min(1) }), 'key', 'menu group').refine((g) => g.length === 6, 'the menu has six groups')

export const slidesSchema = z.array(z.strictObject({ image, ...tr('caption'), link: sitePath.nullable() })).min(3).max(5)

const itemSlug = (categories) => slug.refine((s) => !categories.includes(s), 'this name is used by a category page')

export const noticesSchema = unique(z.strictObject({ slug: itemSlug(NOTICE_CATEGORIES), date, category: z.enum(NOTICE_CATEGORIES), new: z.boolean(), ...tr('title'), ...tr('text'), pdf: slug.nullable() }), 'slug', 'notice slug')

export const newsSchema = unique(z.strictObject({ slug: itemSlug(NEWS_CATEGORIES), category: z.enum(NEWS_CATEGORIES), date, event_date: date.nullable(), image, ...tr('title'), ...tr('text') }), 'slug', 'news slug')

export const peopleSchema = unique(
  z
    .strictObject({ slug, role: z.enum(ROLES), order: count, avatar: slug, ...tr('name'), ...tr('department', false), ...tr('short', false), ...tr('message', false) })
    .refine((p) => !MESSAGE_ROLES.includes(p.role) || (p.short && p.message), { message: 'this role needs short and message', path: ['message'] }),
  'slug',
  'person slug',
)

export const aboutSchema = z.strictObject({ ...tr('history'), ...tr('mission'), ...tr('vision'), recognition: z.array(z.strictObject({ ...tr('title'), ...tr('text'), year: z.int().min(1800).max(2100) })), figures })

export const clubsSchema = unique(z.strictObject({ slug, ...tr('name'), ...tr('text'), activities: lines, image }), 'slug', 'club slug')

export const achievementsSchema = z.strictObject({ counters: figures, honours: dated })

export const academicsSchema = z.strictObject({
  levels: unique(z.strictObject({ slug, ...tr('title'), ...tr('classes'), ...tr('summary'), subjects: lines, routine: slug.nullable() }), 'slug', 'level slug'),
  calendar: dated,
})

export const resultsSchema = unique(
  z.strictObject({
    slug,
    ...tr('exam'),
    year: z.int().min(2000).max(2100),
    rows: z.array(z.strictObject({ ...tr('label'), appeared: count, passed: count, top_grade: count }).refine((r) => r.passed <= r.appeared && r.top_grade <= r.passed, 'need top_grade <= passed <= appeared')),
    pdf: slug.nullable(),
  }),
  'slug',
  'result slug',
)

export const gallerySchema = z.strictObject({
  albums: unique(z.strictObject({ slug, date, ...tr('title'), photos: z.array(z.strictObject({ image, ...tr('caption', false) })).min(6).max(24) }), 'slug', 'album slug'),
  videos: z.array(z.strictObject({ ...tr('title'), url: z.url(), poster: image })),
})

export const alumniSchema = unique(z.strictObject({ slug, avatar: slug, ...tr('name'), batch: z.int().min(1900).max(2100), ...tr('institution'), ...tr('note', false) }), 'slug', 'alumni slug')

export const admissionSchema = z.strictObject({
  steps: lines,
  eligibility: z.array(z.strictObject({ ...tr('level'), ...tr('age') })),
  dates: dated,
  fees: z.strictObject({ visible: z.boolean(), rows: z.array(z.strictObject({ ...tr('item'), ...tr('amount') })) }),
  faq: z.array(z.strictObject({ ...tr('question'), ...tr('answer') })),
})

export const downloadsSchema = unique(z.strictObject({ id: slug, file: z.string().regex(/^\/downloads\/[\w.-]+\.pdf$/, 'a PDF under /downloads/'), size: text, date, ...tr('title') }), 'id', 'download id')

export const imagesSchema = unique(z.strictObject({ file: imagePath, ...tr('alt') }), 'file', 'image file')

/** File name (without .js) -> schema. Each file default-exports its value. */
export const schemas = {
  settings: settingsSchema,
  sections: sectionsSchema,
  navigation: navigationSchema,
  slides: slidesSchema,
  notices: noticesSchema,
  news: newsSchema,
  people: peopleSchema,
  about: aboutSchema,
  clubs: clubsSchema,
  achievements: achievementsSchema,
  academics: academicsSchema,
  results: resultsSchema,
  gallery: gallerySchema,
  alumni: alumniSchema,
  admission: admissionSchema,
  downloads: downloadsSchema,
  images: imagesSchema,
}

/** Every `pdf` and `routine` must name a row of downloads.js. Returns the problems as `notices.<n>.pdf: ...`. */
export function referenceProblems({ notices, results, academics, downloads }) {
  const ids = new Set((downloads ?? []).map((d) => d.id))
  const check = (rows, key, where) => (rows ?? []).flatMap((row, i) => (row[key] === null || ids.has(row[key]) ? [] : [`${where}.${i}.${key}: no download "${row[key]}" in downloads.js`]))

  return [...check(notices, 'pdf', 'notices'), ...check(results, 'pdf', 'results'), ...check(academics?.levels, 'routine', 'academics.levels')]
}

/** Parses `{ settings, sections, ... }`; returns the parsed content or throws naming every bad path. */
export function parseContent(raw) {
  const data = z.strictObject(schemas).parse(raw)
  const problems = referenceProblems(data)
  if (problems.length) throw new Error(`data: ${problems.join('; ')}`)

  return data
}
