import Link from 'next/link'
import type { ReactNode } from 'react'
import { getContent, type Section, type Settings } from '../../lib/content'
import { contactMethods } from '../../lib/contact'
import { localePath, type Messages } from '../../lib/i18n'
import { GalleryGrid } from '../GalleryGrid'
import { Img } from '../Img'

interface Ctx {
  locale: string
  settings: Settings
  messages: Messages
  /** On its own page the section title is the page's h1 instead of an h2. */
  page?: boolean
}

type SectionView = (props: { section: Section } & Ctx) => ReactNode | Promise<ReactNode>

const wrap = 'mx-auto w-[92%] max-w-7xl py-12 sm:py-16 lg:py-20'
const btnPrimary = 'inline-flex items-center justify-center rounded-button bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lift'

const heroPrimary = 'inline-flex items-center justify-center rounded-button bg-white px-7 py-3.5 font-semibold text-brand-800 shadow-lift transition hover:-translate-y-0.5 hover:bg-brand-50'
const heroGhost = 'inline-flex items-center justify-center rounded-button border-2 border-white/70 px-7 py-3.5 font-semibold text-white transition hover:bg-white/15'

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ms-1.5 inline size-4 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

/** A section's full-width band with its centred heading, intro text and content. `dark` is the navy band. */
function Frame({ section, children, intro = true, page = false, dark = false, tint = false }: { section: Section; children?: ReactNode; intro?: boolean; page?: boolean; dark?: boolean; tint?: boolean }) {
  const Heading = page ? 'h1' : 'h2'

  return (
    <section id={section.key} aria-labelledby={`${section.key}-title`} className={`scroll-mt-20 ${dark ? 'relative overflow-hidden bg-night text-white' : tint ? 'bg-surface' : ''}`}>
      {dark && <div aria-hidden="true" className="pointer-events-none absolute -start-24 top-0 size-80 rounded-full bg-brand-600/30 blur-3xl" />}
      <div className={`${wrap} relative`}>
        <div className="mx-auto max-w-2xl text-center">
          <span aria-hidden="true" className="mx-auto mb-4 block h-1.5 w-12 rounded-full bg-gradient-to-r from-brand-500 to-accent-400" />
          <Heading id={`${section.key}-title`} className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            {section.title}
          </Heading>
          {intro && section.content && <p className={`mt-4 text-lg whitespace-pre-line ${dark ? 'text-white/75' : 'text-ink-muted'}`}>{section.content}</p>}
        </div>
        {children && <div className="mt-10 sm:mt-12">{children}</div>}
      </div>
    </section>
  )
}

const Hero: SectionView = ({ section, locale, messages }) => {
  const sections = getContent(locale).sections
  const keys = sections.map((x) => x.key)

  return (
  <section id={section.key} aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-white">
    {/* Banner (or a gradient when none is uploaded) under a dark scrim, so the text and buttons are readable on any image. */}
    {section.image ? (
      <Img image={section.image} priority sizes="100vw" className="absolute inset-0 -z-20 size-full object-cover" />
    ) : (
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-br from-brand-800 via-brand-900 to-night" />
    )}
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-night/90 via-night/70 to-night/40 rtl:bg-gradient-to-l" />
    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-night/60 to-transparent" />
    {!section.image && (
      <>
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -end-24 -z-10 size-[26rem] rounded-full bg-brand-500/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -start-24 -z-10 size-[22rem] rounded-full bg-accent-400/20 blur-3xl" />
      </>
    )}
    <div className="mx-auto w-[92%] max-w-7xl py-20 sm:py-28 lg:py-36">
      <div className="max-w-2xl space-y-6 text-center md:text-start">
        <h1 id="hero-title" className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
          {section.title}
        </h1>
        {section.content && <p className="max-w-xl text-lg whitespace-pre-line text-white/90 sm:text-xl max-md:mx-auto">{section.content}</p>}
        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row md:justify-start">
          {keys.includes('location') && (
            <Link prefetch={false} href={localePath(locale, '/contact')} className={heroPrimary}>
              {messages.sections.heroContact}
              <Arrow />
            </Link>
          )}
          {keys.includes('about') && (
            <Link prefetch={false} href={localePath(locale, '/about')} className={heroGhost}>
              {messages.sections.heroAbout}
            </Link>
          )}
        </div>
      </div>
    </div>
  </section>
  )
}

const About: SectionView = ({ section, page }) => {
  const Heading = page ? 'h1' : 'h2'

  return (
    <section id={section.key} aria-labelledby="about-title" className="scroll-mt-20 bg-surface">
      <div className={`${wrap} grid items-center gap-10 ${section.image ? 'md:grid-cols-2 md:gap-14' : ''}`}>
        <div className={`space-y-4 ${section.image ? '' : 'mx-auto max-w-3xl text-center'}`}>
          <span aria-hidden="true" className={`block h-1.5 w-12 rounded-full bg-gradient-to-r from-brand-500 to-accent-400 ${section.image ? '' : 'mx-auto'}`} />
          <Heading id="about-title" className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
            {section.title}
          </Heading>
          {section.content && <p className="text-lg leading-relaxed whitespace-pre-line text-ink-muted">{section.content}</p>}
        </div>
        {section.image && (
          <div className="relative">
            <div aria-hidden="true" className="absolute -start-3 -bottom-3 size-full rounded-xl bg-gradient-to-tr from-brand-200 to-accent-300/60" />
            <Img image={section.image} sizes="(min-width: 768px) 50vw, 100vw" className="relative aspect-[4/3] w-full rounded-xl object-cover shadow-lift" />
          </div>
        )}
      </div>
    </section>
  )
}

const Gallery: SectionView = async ({ section, locale, messages, page }) => {
  // All albums in one grid; Home shows the first eight. Album pages arrive in phase S5.
  const all = getContent(locale)
    .gallery.albums.flatMap((album) => album.photos)
    .map((photo, i) => ({ id: i + 1, title: null, ...photo }))
  const items = page ? all : all.slice(0, 8)

  return (
    <Frame section={section} page={page} tint>
      {items.length === 0 ? (
        <p className="text-center text-ink-muted">{messages.sections.empty}</p>
      ) : (
        <GalleryGrid items={items} labels={messages.sections} />
      )}
    </Frame>
  )
}

const Contact: SectionView = ({ section, locale, settings, messages, page }) => {
  const rows: { label: string; node: ReactNode }[] = contactMethods(settings, messages.sections).map((m) => ({
    label: m.label,
    node: (
      <a href={m.href} className="font-semibold text-brand-700 break-words hover:underline">
        {m.text}
      </a>
    ),
  }))
  if (settings.address) rows.push({ label: messages.sections.visit, node: <span className="font-semibold whitespace-pre-line">{settings.address}</span> })

  return (
    <Frame section={section} page={page}>
      <dl className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
        {rows.map((r) => (
          <div key={r.label} className="rounded-lg border border-line bg-surface p-6 text-center shadow-soft">
            <dt className="mb-1 text-sm font-semibold tracking-widest text-brand-700 uppercase">{r.label}</dt>
            <dd>{r.node}</dd>
          </div>
        ))}
      </dl>
      {!page && (
        <p className="mt-8 text-center">
          <Link prefetch={false} href={localePath(locale, '/contact')} className={btnPrimary}>
            {messages.sections.contactIntro}
            <Arrow />
          </Link>
        </p>
      )}
    </Frame>
  )
}

/** A section without a dedicated view still renders: title, text and image. */
const Generic: SectionView = ({ section, page }) => (
  <Frame section={section} page={page}>
    {section.image && <Img image={section.image} sizes="(min-width: 768px) 50vw, 100vw" className="mx-auto max-w-xl rounded-lg shadow-soft" />}
  </Frame>
)

const views: Record<string, SectionView> = {
  hero: Hero,
  about: About,
  gallery: Gallery,
  location: Contact,
}

/**
 * Renders the given sections in order, one view per `key`. Hidden sections (is_visible false) are skipped even if one
 * slips through a cache; unknown keys fall back to the generic view.
 */
/** One section by its key: the same view Home uses, so a dedicated page and Home never drift apart. */
export function SectionBlock({ section, ...ctx }: { section: Section } & Ctx) {
  const View = views[section.key] ?? Generic

  return <View section={section} {...ctx} />
}

export function SectionRenderer({ sections, ...ctx }: { sections: Section[] } & Ctx) {
  return (
    <>
      {sections
        .filter((section) => section.is_visible)
        .map((section) => (
          <SectionBlock key={section.id} section={section} {...ctx} />
        ))}
    </>
  )
}
