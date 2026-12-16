import Link from 'next/link'
import { getContent, type Person } from '../../lib/content'
import { formatNumber } from '../../lib/format'
import { getMessages, localePath } from '../../lib/i18n'
import { Arrow, card, Frame, MoreLink, Avatar, type SectionView } from './shared'

/** Chairperson and principal as large cards, then the assistant heads in a grid; each links to the full message. */
export const Leadership: SectionView = ({ section, locale, messages }) => {
  const people = [...getContent(locale).people].sort((a, b) => a.order - b.order)
  const heads = people.filter((p) => p.role === 'chairperson' || p.role === 'principal')
  const assistants = people.filter((p) => p.role === 'assistant_head')

  const message = (p: Person, large: boolean) => (
    <li key={p.slug} className={`${card} flex gap-4 p-5 ${large ? 'flex-col sm:flex-row' : 'flex-col'}`}>
      <Avatar person={p} locale={locale} className={large ? 'size-28' : 'size-16'} />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-brand-600">{messages.roles[p.role]}</p>
        <h3 className="text-xl font-bold">{p.name}</h3>
        {p.short && <p className="mt-2 text-ink-muted">{p.short}</p>}
        <Link prefetch={false} href={localePath(locale, `/messages/${p.slug}/`)} className="mt-3 inline-block font-semibold text-brand-700 hover:underline">
          {messages.home.readMessage}
          <span className="sr-only">: {p.name}</span>
          <Arrow />
        </Link>
      </div>
    </li>
  )

  return (
    <Frame section={section}>
      <ul className="grid gap-6 lg:grid-cols-2">{heads.map((p) => message(p, true))}</ul>
      {assistants.length > 0 && <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">{assistants.map((p) => message(p, false))}</ul>}
    </Frame>
  )
}

export function AlumniCards({ locale, heading: Title = 'h3' }: { locale: string; heading?: 'h2' | 'h3' }) {
  const messages = getMessages(locale)

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {getContent(locale).alumni.map((a) => (
        <li key={a.slug} className={`${card} flex gap-4 p-4`}>
          <Avatar person={a} locale={locale} />
          <div className="min-w-0">
            <Title className="text-base font-bold">{a.name}</Title>
            <p className="text-sm font-semibold text-brand-600">
              {messages.home.batch} {formatNumber(locale, a.batch)}
            </p>
            <p className="text-sm text-ink-muted">{a.institution}</p>
            {a.note && <p className="text-sm text-ink-muted">{a.note}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

export const Alumni: SectionView = ({ section, locale, messages }) => (
  <Frame section={section}>
    <AlumniCards locale={locale} />
    <MoreLink href={localePath(locale, '/alumni/')}>{messages.home.allAlumni}</MoreLink>
  </Frame>
)
