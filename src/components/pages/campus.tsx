import Link from 'next/link'
import { notFound } from 'next/navigation'
import { contactMethods, mapHref } from '../../lib/contact'
import { getContent } from '../../lib/content'
import { formatDate, formatNumber } from '../../lib/format'
import { getMessages, localePath } from '../../lib/i18n'
import { GalleryGrid } from '../GalleryGrid'
import { HoursList } from '../HoursList'
import { Img } from '../Img'
import { AlumniCards } from '../sections/people'
import { card } from '../sections/shared'
import { VideoCard } from '../sections/VideoCard'
import { Block, PageFrame } from './shared'

export function ClubsPage({ locale }: { locale: string }) {
  const t = getMessages(locale).pages

  return (
    <PageFrame locale={locale} title={t.clubs}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {getContent(locale).clubs.map((club) => (
          <li key={club.slug} className={`${card} overflow-hidden border-t-4 border-t-brand-600`}>
            {club.image && <Img image={club.image} sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[3/2] w-full object-cover" />}
            <div className="p-5">
              <h2 className="text-xl font-bold">
                <Link prefetch={false} href={localePath(locale, `/clubs/${club.slug}/`)} className="text-brand-700 underline">
                  {club.name}
                </Link>
              </h2>
              <p className="mt-2 text-ink-muted">{club.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </PageFrame>
  )
}

export function ClubPage({ locale, slug }: { locale: string; slug: string }) {
  const t = getMessages(locale).pages
  const club = getContent(locale).clubs.find((c) => c.slug === slug)
  if (!club) notFound()

  return (
    <PageFrame locale={locale} title={club.name} trail={[{ label: t.clubs, path: '/clubs/' }, { label: club.name }]}>
      {club.image && <Img image={club.image} priority sizes="(min-width: 1024px) 64rem, 100vw" className="aspect-[3/2] w-full rounded-lg object-cover" />}
      <p className="text-lg whitespace-pre-line">{club.text}</p>
      <Block title={t.activities}>
        <ul className="list-disc space-y-1 ps-6">
          {club.activities.map((a) => (
            <li key={a.text}>{a.text}</li>
          ))}
        </ul>
      </Block>
    </PageFrame>
  )
}

/** Albums, then video link cards that open the school's video page in a new tab. */
export function GalleryPage({ locale }: { locale: string }) {
  const messages = getMessages(locale)
  const { albums, videos } = getContent(locale).gallery

  return (
    <PageFrame locale={locale} title={messages.pages.gallery}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[...albums]
          .sort((a, b) => b.date.localeCompare(a.date))
          .map((album, i) => (
            <li key={album.slug} className={`${card} relative overflow-hidden`}>
              {album.photos[0]?.image && <Img image={album.photos[0].image} priority={i === 0} sizes="(min-width: 1024px) 33vw, 100vw" className="aspect-[3/2] w-full object-cover" />}
              <div className="p-4">
                <h2 className="text-lg font-bold">
                  <Link prefetch={false} href={localePath(locale, `/gallery/${album.slug}/`)} className="text-brand-700 underline after:absolute after:inset-0">
                    {album.title}
                  </Link>
                </h2>
                <p className="text-sm text-ink-muted">
                  <time dateTime={album.date}>{formatDate(locale, album.date)}</time> · {formatNumber(locale, album.photos.length)} {messages.pages.photos}
                </p>
              </div>
            </li>
          ))}
      </ul>
      {videos.length > 0 && (
        <Block title={messages.pages.videos}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {videos.map((video) => (
              <li key={video.url}>
                <VideoCard video={video} label={messages.home.watch} sizes="(min-width: 640px) 50vw, 100vw" />
              </li>
            ))}
          </ul>
        </Block>
      )}
    </PageFrame>
  )
}

export function AlbumPage({ locale, slug }: { locale: string; slug: string }) {
  const messages = getMessages(locale)
  const album = getContent(locale).gallery.albums.find((a) => a.slug === slug)
  if (!album) notFound()

  return (
    <PageFrame locale={locale} title={album.title} intro={formatDate(locale, album.date)} trail={[{ label: messages.pages.gallery, path: '/gallery/' }, { label: album.title }]}>
      <GalleryGrid items={album.photos.map((photo, i) => ({ id: i + 1, title: null, ...photo }))} labels={messages.sections} />
    </PageFrame>
  )
}

export function AlumniPage({ locale }: { locale: string }) {
  return (
    <PageFrame locale={locale} title={getMessages(locale).pages.alumni}>
      <AlumniCards locale={locale} heading="h2" />
    </PageFrame>
  )
}

/** Call, WhatsApp, email, office hours and the map link. No form and no captcha: the site has no server. */
export function ContactPage({ locale }: { locale: string }) {
  const { settings } = getContent(locale)
  const messages = getMessages(locale)
  const t = messages.contactPage
  const map = mapHref(settings)
  const frame = settings.map_frame.visible ? settings.map_frame.url : null

  return (
    <PageFrame locale={locale} title={t.title} intro={t.intro}>
      <div className="grid gap-4 md:grid-cols-2">
        <section className={`${card} space-y-3 p-6`}>
          <h2 className="text-xl font-bold">{t.details}</h2>
          <address className="space-y-2 not-italic">
            {settings.address && <p className="whitespace-pre-line text-ink-muted">{settings.address}</p>}
            {contactMethods(settings, messages.sections).map((m) => (
              <p key={m.key}>
                {m.label}:{' '}
                <a href={m.href} className="font-semibold break-words text-brand-700 hover:underline">
                  {m.text}
                </a>
              </p>
            ))}
          </address>
          {map && (
            <a href={map} target="_blank" rel="noopener noreferrer" className="inline-block font-semibold text-brand-700 underline">
              {t.map}
            </a>
          )}
        </section>
        {settings.contact.hours && (
          <section className={`${card} space-y-3 p-6`}>
            <h2 className="text-xl font-bold">{t.hours}</h2>
            <HoursList settings={settings} messages={messages} />
          </section>
        )}
      </div>
      {frame && <iframe src={frame} title={t.map} loading="lazy" referrerPolicy="no-referrer" className="aspect-video w-full rounded-lg border border-line" />}
    </PageFrame>
  )
}
