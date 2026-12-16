import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getContent } from '../../lib/content'
import { formatDate, formatNumber } from '../../lib/format'
import { getMessages, localePath } from '../../lib/i18n'
import { Img } from '../Img'
import { card } from '../sections/shared'
import { newest, NewsCards, NoticeList } from '../sections/updates'
import { Block, DownloadLink, PageFrame, Table } from './shared'

export const NOTICE_CATEGORIES = ['general', 'academic', 'exam', 'admission'] as const
export const NEWS_CATEGORIES = ['general', 'academic', 'cultural'] as const

/** Categories are separate static pages, so filtering needs no script. */
function CategoryNav({ locale, base, categories, current }: { locale: string; base: 'notices' | 'news'; categories: readonly string[]; current?: string }) {
  const messages = getMessages(locale)
  const labels = messages.categories as Record<string, string>

  return (
    <nav aria-label={messages.pages.categories}>
      <ul className="flex flex-wrap gap-2">
        {[undefined, ...categories].map((category) => (
          <li key={category ?? 'all'}>
            <Link
              prefetch={false}
              href={localePath(locale, category ? `/${base}/${category}/` : `/${base}/`)}
              aria-current={category === current ? 'page' : undefined}
              className={`block rounded-button border px-4 py-2 font-semibold ${category === current ? 'border-brand-600 bg-brand-600 text-white' : 'border-brand-300 text-brand-700 hover:bg-brand-50'}`}
            >
              {category ? labels[category] : messages.pages.all}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function NoticesPage({ locale, category }: { locale: string; category?: (typeof NOTICE_CATEGORIES)[number] }) {
  const messages = getMessages(locale)
  const rows = newest(getContent(locale).notices).filter((n) => !category || n.category === category)
  const title = category ? `${messages.pages.notices}: ${messages.categories[category]}` : messages.pages.notices

  return (
    <PageFrame locale={locale} title={title} trail={category ? [{ label: messages.pages.notices, path: '/notices/' }, { label: messages.categories[category] }] : undefined}>
      <CategoryNav locale={locale} base="notices" categories={NOTICE_CATEGORIES} current={category} />
      {rows.length > 0 ? <NoticeList locale={locale} rows={rows} heading="h2" /> : <p>{messages.pages.empty}</p>}
    </PageFrame>
  )
}

export function NoticePage({ locale, slug }: { locale: string; slug: string }) {
  const messages = getMessages(locale)
  const notice = getContent(locale).notices.find((n) => n.slug === slug)
  if (!notice) notFound()

  return (
    <PageFrame locale={locale} title={notice.title} trail={[{ label: messages.pages.notices, path: '/notices/' }, { label: notice.title }]}>
      <p className="font-semibold text-brand-600">
        {messages.categories[notice.category]} · <time dateTime={notice.date}>{formatDate(locale, notice.date)}</time>
      </p>
      <p className="text-lg whitespace-pre-line">{notice.text}</p>
      <DownloadLink locale={locale} id={notice.pdf} />
    </PageFrame>
  )
}

export function NewsPage({ locale, category }: { locale: string; category?: (typeof NEWS_CATEGORIES)[number] }) {
  const messages = getMessages(locale)
  const rows = newest(getContent(locale).news).filter((n) => !category || n.category === category)
  const title = category ? `${messages.pages.news}: ${messages.categories[category]}` : messages.pages.news

  return (
    <PageFrame locale={locale} title={title} trail={category ? [{ label: messages.pages.news, path: '/news/' }, { label: messages.categories[category] }] : undefined}>
      <CategoryNav locale={locale} base="news" categories={NEWS_CATEGORIES} current={category} />
      {rows.length > 0 ? <NewsCards locale={locale} rows={rows} heading="h2" /> : <p>{messages.pages.empty}</p>}
    </PageFrame>
  )
}

export function NewsItemPage({ locale, slug }: { locale: string; slug: string }) {
  const messages = getMessages(locale)
  const item = getContent(locale).news.find((n) => n.slug === slug)
  if (!item) notFound()

  return (
    <PageFrame locale={locale} title={item.title} trail={[{ label: messages.pages.news, path: '/news/' }, { label: item.title }]}>
      <p className="font-semibold text-brand-600">
        {messages.categories[item.category]} · <time dateTime={item.date}>{formatDate(locale, item.date)}</time>
      </p>
      {item.event_date && (
        <p className="font-semibold">
          {messages.home.eventDate}: <time dateTime={item.event_date}>{formatDate(locale, item.event_date)}</time>
        </p>
      )}
      {item.image && <Img image={item.image} priority sizes="(min-width: 1024px) 64rem, 100vw" className="aspect-[3/2] w-full rounded-lg object-cover" />}
      <p className="text-lg whitespace-pre-line">{item.text}</p>
    </PageFrame>
  )
}

export function AchievementsPage({ locale }: { locale: string }) {
  const t = getMessages(locale).pages
  const { counters, honours } = getContent(locale).achievements

  return (
    <PageFrame locale={locale} title={t.achievements}>
      <dl className="grid gap-4 sm:grid-cols-3">
        {counters.map((c) => (
          <div key={c.label} className={`${card} flex flex-col-reverse p-5 text-center`}>
            <dt className="text-ink-muted">{c.label}</dt>
            <dd className="font-display text-5xl font-bold text-brand-700">{formatNumber(locale, c.value)}</dd>
          </div>
        ))}
      </dl>
      <Block title={t.honours}>
        <Table caption={t.honours} head={[t.date, t.honour]} rows={newest(honours).map((h) => [<time key={h.date} dateTime={h.date}>{formatDate(locale, h.date)}</time>, h.title])} />
      </Block>
    </PageFrame>
  )
}

/** Totals per class only: no student names and no lookup. */
export function ResultsPage({ locale }: { locale: string }) {
  const t = getMessages(locale).pages
  const sheets = [...getContent(locale).results].sort((a, b) => b.year - a.year)

  return (
    <PageFrame locale={locale} title={t.results} intro={t.resultsIntro}>
      {sheets.map((sheet) => {
        const title = `${sheet.exam} ${formatNumber(locale, sheet.year)}`

        return (
          <Block key={sheet.slug} title={title}>
            <Table caption={title} head={[t.level, t.appeared, t.passed, t.topGrade]} rows={sheet.rows.map((r) => [r.label, ...[r.appeared, r.passed, r.top_grade].map((v) => formatNumber(locale, v))])} />
            <DownloadLink locale={locale} id={sheet.pdf} />
          </Block>
        )
      })}
    </PageFrame>
  )
}
