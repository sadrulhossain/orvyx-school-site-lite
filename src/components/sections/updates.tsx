import Link from 'next/link'
import { getContent, type NewsItem, type Notice } from '../../lib/content'
import { formatDate, formatNumber } from '../../lib/format'
import { getMessages, localePath } from '../../lib/i18n'
import { Img } from '../Img'
import { card, Frame, MoreLink, type SectionView } from './shared'

export const newest = <T extends { date: string }>(rows: T[]) => [...rows].sort((a, b) => b.date.localeCompare(a.date))

type Heading = 'h2' | 'h3'

export function NoticeList({ locale, rows, heading: Title = 'h3' }: { locale: string; rows: Notice[]; heading?: Heading }) {
  const messages = getMessages(locale)

  return (
    <ul className={`${card} mx-auto max-w-4xl divide-y divide-line`}>
      {rows.map((n) => (
        <li key={n.slug} className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-baseline sm:gap-4">
          <time dateTime={n.date} className="shrink-0 text-sm text-ink-muted sm:w-40">
            {formatDate(locale, n.date)}
          </time>
          <Title className="min-w-0 grow text-base font-semibold">
            <Link prefetch={false} href={localePath(locale, `/notices/${n.slug}/`)} className="hover:text-brand-700 hover:underline">
              {n.title}
            </Link>
          </Title>
          {n.new && <span className="self-start rounded-sm bg-accent-400 px-2 py-0.5 text-xs font-bold text-night">{messages.home.new}</span>}
        </li>
      ))}
    </ul>
  )
}

/** The latest six notices. The New badge is the data flag, not worked out from the date. */
export const Notices: SectionView = ({ section, locale, messages }) => (
  <Frame section={section} tone="tint">
    <NoticeList locale={locale} rows={newest(getContent(locale).notices).slice(0, 6)} />
    <MoreLink href={localePath(locale, '/notices/')}>{messages.home.allNotices}</MoreLink>
  </Frame>
)

export function NewsCards({ locale, rows, heading: Title = 'h3' }: { locale: string; rows: NewsItem[]; heading?: Heading }) {
  const messages = getMessages(locale)

  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {rows.map((n) => (
        <li key={n.slug} className={`${card} flex flex-col overflow-hidden`}>
          {n.image && <Img image={n.image} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[3/2] w-full object-cover" />}
          <div className="flex grow flex-col p-5">
            <p className="text-sm font-semibold text-brand-600">
              {messages.categories[n.category]} · <time dateTime={n.date}>{formatDate(locale, n.date)}</time>
            </p>
            <Title className="mt-1 text-xl font-bold">
              <Link prefetch={false} href={localePath(locale, `/news/${n.slug}/`)} className="hover:underline">
                {n.title}
              </Link>
            </Title>
            <p className="mt-2 text-ink-muted">{n.text}</p>
            {n.event_date && (
              <p className="mt-auto pt-3 text-sm font-semibold">
                {messages.home.eventDate}: <time dateTime={n.event_date}>{formatDate(locale, n.event_date)}</time>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

const CATEGORIES = ['general', 'academic', 'cultural'] as const

export const News: SectionView = ({ section, locale, messages }) => (
  <Frame section={section}>
    <ul className="mb-6 flex flex-wrap justify-center gap-2">
      {CATEGORIES.map((category) => (
        <li key={category}>
          <Link prefetch={false} href={localePath(locale, `/news/${category}/`)} className="block rounded-button border border-brand-300 px-4 py-2 font-semibold text-brand-700 hover:bg-brand-50">
            {messages.categories[category]}
          </Link>
        </li>
      ))}
    </ul>
    <NewsCards locale={locale} rows={newest(getContent(locale).news).slice(0, 3)} />
    <MoreLink href={localePath(locale, '/news/')}>{messages.home.allNews}</MoreLink>
  </Frame>
)

export const Clubs: SectionView = ({ section, locale, messages }) => (
  <Frame section={section} tone="tint">
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
      {getContent(locale)
        .clubs.slice(0, 4)
        .map((club) => (
          <li key={club.slug} className={`${card} overflow-hidden border-t-4 border-t-brand-600`}>
            {club.image && <Img image={club.image} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[3/2] w-full object-cover" />}
            <div className="p-5">
              <h3 className="text-xl font-bold">
                <Link prefetch={false} href={localePath(locale, `/clubs/${club.slug}/`)} className="hover:underline">
                  {club.name}
                </Link>
              </h3>
              <p className="mt-2 text-ink-muted">{club.text}</p>
            </div>
          </li>
        ))}
    </ul>
    <MoreLink href={localePath(locale, '/clubs/')}>{messages.home.allClubs}</MoreLink>
  </Frame>
)

/** Static numbers: no count-up script. */
export const Achievements: SectionView = ({ section, locale, messages }) => (
  <Frame section={section} tone="dark">
    <dl className="grid gap-6 text-center sm:grid-cols-3">
      {getContent(locale).achievements.counters.map((c) => (
        <div key={c.label} className="flex flex-col-reverse">
          <dt className="text-white/80">{c.label}</dt>
          <dd className="font-display text-6xl font-bold text-accent-300">{formatNumber(locale, c.value)}</dd>
        </div>
      ))}
    </dl>
    <p className="mt-8 text-center">
      <Link prefetch={false} href={localePath(locale, '/achievements/')} className="font-semibold text-white underline">
        {messages.home.allAchievements}
      </Link>
    </p>
  </Frame>
)
