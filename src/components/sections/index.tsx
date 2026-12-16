import Link from 'next/link'
import { BRAND, withBase } from '../../lib/base'
import { contactMethods, mapHref } from '../../lib/contact'
import { getContent, type Section } from '../../lib/content'
import { formatNumber } from '../../lib/format'
import { localePath } from '../../lib/i18n'
import { isOffered, quickLinks } from '../../lib/nav'
import { GalleryGrid } from '../GalleryGrid'
import { HoursList } from '../HoursList'
import { Img } from '../Img'
import { Hero } from './Hero'
import { Alumni, Leadership } from './people'
import { Arrow, card, Frame, MoreLink, wrap, type Ctx, type SectionView } from './shared'
import { Achievements, Clubs, News, Notices } from './updates'
import { VideoCard } from './VideoCard'

const quickStyle = 'block rounded-button bg-white px-5 py-3 text-center font-semibold text-brand-800 hover:bg-accent-300'

const QuickActions: SectionView = ({ section, locale }) => {
  const links = quickLinks(locale)
  if (links.length === 0) return null

  return (
    <section id={section.key} aria-labelledby="quickActions-title" className="bg-brand-800">
      <div className="mx-auto w-[92%] max-w-7xl py-5">
        <h2 id="quickActions-title" className="sr-only">
          {section.title}
        </h2>
        <ul className="flex flex-wrap justify-center gap-3">
          {links.map((link) => (
            <li key={link.href} className="grow sm:grow-0">
              {link.download ? (
                <a href={link.href} download className={quickStyle}>
                  {link.label}
                </a>
              ) : (
                <Link prefetch={false} href={link.href} className={quickStyle}>
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** On Home: a snippet with the logo and four key figures. On /about/: the heading and text (the full page is phase S4). */
const About: SectionView = ({ section, locale, messages, page }) => {
  const Heading = page ? 'h1' : 'h2'
  const { figures } = getContent(locale).about
  const picture = section.image && <Img image={section.image} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-video w-full rounded-lg object-cover" />

  return (
    <section id={section.key} aria-labelledby="about-title" className="scroll-mt-24">
      <div className={`${wrap} grid items-center gap-10 ${section.image || !page ? 'md:grid-cols-2' : ''}`}>
        <div className="space-y-4">
          {/* eslint-disable-next-line @next/next/no-img-element -- next/image cannot be used in a static export. */}
          {!page && <img src={withBase(BRAND.logo)} width={96} height={96} alt="" loading="lazy" className="size-20" />}
          <Heading id="about-title" className="font-display text-3xl font-bold text-balance sm:text-4xl">
            {section.title}
          </Heading>
          {section.content && <p className="text-lg whitespace-pre-line text-ink-muted">{section.content}</p>}
          {!page && (
            <Link prefetch={false} href={localePath(locale, '/about')} className="inline-block font-semibold text-brand-700 hover:underline">
              {messages.home.aboutMore}
              <Arrow />
            </Link>
          )}
        </div>
        {page ? (
          picture
        ) : (
          <div className="space-y-4">
            {picture}
            <dl className="grid grid-cols-2 gap-3">
              {figures.slice(0, 4).map((f) => (
                <div key={f.label} className={`${card} flex flex-col-reverse p-4 text-center`}>
                  <dt className="text-sm text-ink-muted">{f.label}</dt>
                  <dd className="font-display text-4xl font-bold text-brand-700">{formatNumber(locale, f.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  )
}

/** On Home: eight photos and the video link card. On /gallery/: every album's photos (album pages are phase S5). */
const Gallery: SectionView = ({ section, locale, messages, page }) => {
  const { albums, videos } = getContent(locale).gallery
  const all = albums.flatMap((album) => album.photos).map((photo, i) => ({ id: i + 1, title: null, ...photo }))
  const video = videos[0]

  return (
    <Frame section={section} page={page} tone="tint">
      <GalleryGrid items={page ? all : all.slice(0, 8)} labels={messages.sections} columns={page ? 3 : 4} />
      {!page && (
        <>
          {video && (
            <div className="mx-auto mt-6 max-w-md">
              <VideoCard video={video} label={messages.home.watch} sizes="28rem" />
            </div>
          )}
          <MoreLink href={localePath(locale, '/gallery/')}>{messages.home.allPhotos}</MoreLink>
        </>
      )}
    </Frame>
  )
}

const TILES = ['admission', 'notices', 'results', 'contact'] as const

const Tiles: SectionView = ({ section, locale, messages }) => {
  const content = getContent(locale)

  return (
    <Frame section={section}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TILES.filter((key) => isOffered(content, `/${key}/`)).map((key) => (
          <li key={key}>
            <Link prefetch={false} href={localePath(locale, `/${key}/`)} className="flex h-full flex-col rounded-lg bg-brand-700 p-5 text-white transition hover:bg-brand-800">
              <span className="text-xl font-bold">
                {messages.quick[key]}
                <Arrow />
              </span>
              <span className="mt-2 text-white/80">{messages.tiles[key]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

/** Address, office hours and the map link. */
const Location: SectionView = ({ section, locale, settings, messages }) => {
  const methods = contactMethods(settings, messages.sections).filter((m) => m.key !== 'whatsapp')
  const map = mapHref(settings)

  return (
    <Frame section={section} tone="tint">
      <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
        <div className={`${card} space-y-3 p-6`}>
          <h3 className="text-xl font-bold">{messages.sections.visit}</h3>
          {settings.address && <p className="whitespace-pre-line text-ink-muted">{settings.address}</p>}
          {methods.map((m) => (
            <p key={m.key}>
              {m.label}:{' '}
              <a href={m.href} className="font-semibold break-words text-brand-700 hover:underline">
                {m.text}
              </a>
            </p>
          ))}
          {map && (
            <a href={map} target="_blank" rel="noopener noreferrer" className="inline-block font-semibold text-brand-700 underline">
              {messages.contactPage.map}
            </a>
          )}
        </div>
        {settings.contact.hours && (
          <div className={`${card} space-y-3 p-6`}>
            <h3 className="text-xl font-bold">{messages.contactPage.hours}</h3>
            <HoursList settings={settings} messages={messages} />
          </div>
        )}
      </div>
      <MoreLink href={localePath(locale, '/contact')}>{messages.sections.contactIntro}</MoreLink>
    </Frame>
  )
}

const views: Record<string, SectionView> = {
  hero: Hero,
  quickActions: QuickActions,
  notices: Notices,
  messages: Leadership,
  about: About,
  news: News,
  clubs: Clubs,
  achievements: Achievements,
  gallery: Gallery,
  alumni: Alumni,
  tiles: Tiles,
  location: Location,
}

/** One section by its key: the same view Home uses, so a dedicated page and Home never drift apart. */
export function SectionBlock({ section, ...ctx }: { section: Section } & Ctx) {
  const View = views[section.key]

  return View ? <View section={section} {...ctx} /> : <Frame section={section} page={ctx.page} />
}

/** The given sections in order; hidden ones render nothing. */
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
