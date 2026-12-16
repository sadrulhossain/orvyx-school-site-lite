import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getContent } from '../../lib/content'
import { formatDate } from '../../lib/format'
import { getMessages, localePath } from '../../lib/i18n'
import { card } from '../sections/shared'
import { Block, DownloadLink, PageFrame, Table } from './shared'

const academicTrail = (locale: string, current: string) => [{ label: getMessages(locale).pages.academic, path: '/academic/' }, { label: current }]

export function AcademicPage({ locale }: { locale: string }) {
  const t = getMessages(locale).pages

  return (
    <PageFrame locale={locale} title={t.academic}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {getContent(locale).academics.levels.map((level) => (
          <li key={level.slug} className={`${card} border-t-4 border-t-brand-600 p-5`}>
            <h2 className="text-xl font-bold">
              <Link prefetch={false} href={localePath(locale, `/academic/${level.slug}/`)} className="text-brand-700 underline">
                {level.title}
              </Link>
            </h2>
            <p className="font-semibold">{level.classes}</p>
            <p className="mt-2 text-ink-muted">{level.summary}</p>
          </li>
        ))}
      </ul>
    </PageFrame>
  )
}

export function LevelPage({ locale, slug }: { locale: string; slug: string }) {
  const t = getMessages(locale).pages
  const level = getContent(locale).academics.levels.find((l) => l.slug === slug)
  if (!level) notFound()

  return (
    <PageFrame locale={locale} title={level.title} intro={level.classes} trail={academicTrail(locale, level.title)}>
      <Block title={t.curriculum}>
        <p className="text-lg">{level.summary}</p>
      </Block>
      <Block title={t.subjects}>
        <ul className="grid list-disc gap-1 ps-6 sm:grid-cols-2">
          {level.subjects.map((s) => (
            <li key={s.text}>{s.text}</li>
          ))}
        </ul>
      </Block>
      {level.routine && (
        <Block title={t.routine}>
          <DownloadLink locale={locale} id={level.routine} />
        </Block>
      )}
    </PageFrame>
  )
}

export function RoutinesPage({ locale }: { locale: string }) {
  const t = getMessages(locale).pages
  const levels = getContent(locale).academics.levels.filter((l) => l.routine)

  return (
    <PageFrame locale={locale} title={t.routines} trail={academicTrail(locale, t.routines)}>
      {levels.map((level) => (
        <Block key={level.slug} title={level.title}>
          <DownloadLink locale={locale} id={level.routine} />
        </Block>
      ))}
    </PageFrame>
  )
}

export function CalendarPage({ locale }: { locale: string }) {
  const t = getMessages(locale).pages
  const rows = [...getContent(locale).academics.calendar].sort((a, b) => a.date.localeCompare(b.date))

  return (
    <PageFrame locale={locale} title={t.calendar} trail={academicTrail(locale, t.calendar)}>
      <Table caption={t.calendar} head={[t.date, t.event]} rows={rows.map((r) => [<time key={r.date} dateTime={r.date}>{formatDate(locale, r.date)}</time>, r.title])} />
      <DownloadLink locale={locale} id="calendar" />
    </PageFrame>
  )
}

export function SyllabusPage({ locale }: { locale: string }) {
  const t = getMessages(locale).pages

  return (
    <PageFrame locale={locale} title={t.syllabus} trail={academicTrail(locale, t.syllabus)}>
      <Table caption={t.syllabus} head={[t.level, t.subjects]} rows={getContent(locale).academics.levels.map((l) => [l.title, l.subjects.map((s) => s.text).join(', ')])} />
      <DownloadLink locale={locale} id="syllabus" />
    </PageFrame>
  )
}
