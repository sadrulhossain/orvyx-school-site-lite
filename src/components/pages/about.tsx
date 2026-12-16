import Link from 'next/link'
import { getContent } from '../../lib/content'
import { formatNumber } from '../../lib/format'
import { getMessages, localePath } from '../../lib/i18n'
import { card, Avatar } from '../sections/shared'
import { Block, PageFrame } from './shared'

export function AboutPage({ locale }: { locale: string }) {
  const { about } = getContent(locale)
  const t = getMessages(locale).pages

  return (
    <PageFrame locale={locale} title={t.about}>
      <Block title={t.history}>
        <p className="text-lg whitespace-pre-line">{about.history}</p>
      </Block>
      <div className="grid gap-6 md:grid-cols-2">
        {[
          [t.mission, about.mission],
          [t.vision, about.vision],
        ].map(([title, text]) => (
          <section key={title} className={`${card} border-t-4 border-t-brand-600 p-6`}>
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-2 text-ink-muted">{text}</p>
          </section>
        ))}
      </div>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {about.figures.map((f) => (
          <div key={f.label} className={`${card} flex flex-col-reverse p-4 text-center`}>
            <dt className="text-sm text-ink-muted">{f.label}</dt>
            <dd className="font-display text-4xl font-bold text-brand-700">{formatNumber(locale, f.value)}</dd>
          </div>
        ))}
      </dl>
      <ul className="flex flex-wrap gap-4">
        {(
          [
            ['/about/governing-body/', t.governingBody],
            ['/about/recognition/', t.recognition],
          ] as const
        ).map(([path, label]) => (
          <li key={path}>
            <Link prefetch={false} href={localePath(locale, path)} className="font-semibold text-brand-700 underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </PageFrame>
  )
}

const aboutTrail = (locale: string, current: string) => [{ label: getMessages(locale).pages.about, path: '/about/' }, { label: current }]

export function GoverningBodyPage({ locale }: { locale: string }) {
  const messages = getMessages(locale)
  const members = getContent(locale)
    .people.filter((p) => ['chairperson', 'principal', 'governing_member'].includes(p.role))
    .sort((a, b) => a.order - b.order)

  return (
    <PageFrame locale={locale} title={messages.pages.governingBody} trail={aboutTrail(locale, messages.pages.governingBody)}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {members.map((p) => (
          <li key={p.slug} className={`${card} flex gap-4 p-4`}>
            <Avatar person={p} locale={locale} />
            <div>
              <h2 className="text-lg font-bold">{p.name}</h2>
              <p className="font-semibold text-brand-600">{messages.roles[p.role]}</p>
              {p.department && <p className="text-sm text-ink-muted">{p.department}</p>}
            </div>
          </li>
        ))}
      </ul>
    </PageFrame>
  )
}

export function RecognitionPage({ locale }: { locale: string }) {
  const { about, settings } = getContent(locale)
  const t = getMessages(locale).pages

  return (
    <PageFrame locale={locale} title={t.recognition} intro={settings.school_code && `${t.schoolCode}: ${settings.school_code}`} trail={aboutTrail(locale, t.recognition)}>
      <ul className="space-y-4">
        {about.recognition.map((r) => (
          <li key={r.title} className={`${card} p-5`}>
            <p className="font-semibold text-brand-600">{formatNumber(locale, r.year)}</p>
            <h2 className="text-xl font-bold">{r.title}</h2>
            <p className="mt-1 text-ink-muted">{r.text}</p>
          </li>
        ))}
      </ul>
    </PageFrame>
  )
}
