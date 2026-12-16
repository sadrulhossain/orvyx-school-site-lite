import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getContent, type Person } from '../../lib/content'
import { getMessages, localePath } from '../../lib/i18n'
import { card, Avatar } from '../sections/shared'
import { Block, PageFrame } from './shared'

const ordered = (locale: string, roles: Person['role'][]) =>
  getContent(locale)
    .people.filter((p) => roles.includes(p.role))
    .sort((a, b) => a.order - b.order)

export const messageAuthors = (locale: string) => ordered(locale, ['chairperson', 'principal', 'assistant_head'])

export function MessagesPage({ locale }: { locale: string }) {
  const messages = getMessages(locale)

  return (
    <PageFrame locale={locale} title={messages.pages.messages}>
      <ul className="space-y-4">
        {messageAuthors(locale).map((p) => (
          <li key={p.slug} className={`${card} flex flex-col gap-4 p-5 sm:flex-row`}>
            <Avatar person={p} locale={locale} />
            <div>
              <p className="text-sm font-semibold text-brand-600">{messages.roles[p.role]}</p>
              <h2 className="text-xl font-bold">{p.name}</h2>
              <p className="mt-1 text-ink-muted">{p.short}</p>
              <Link prefetch={false} href={localePath(locale, `/messages/${p.slug}/`)} className="mt-2 inline-block font-semibold text-brand-700 underline">
                {messages.home.readMessage}
                <span className="sr-only">: {p.name}</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </PageFrame>
  )
}

export function MessagePage({ locale, slug }: { locale: string; slug: string }) {
  const messages = getMessages(locale)
  const person = messageAuthors(locale).find((p) => p.slug === slug)
  if (!person) notFound()

  return (
    <PageFrame locale={locale} title={person.name} intro={[messages.roles[person.role], person.department].filter(Boolean).join(' · ')} trail={[{ label: messages.pages.messages, path: '/messages/' }, { label: person.name }]}>
      <div className="flex flex-col gap-6 sm:flex-row">
        <Avatar person={person} locale={locale} className="size-40" />
        <div className="space-y-4 text-lg">
          <p className="font-semibold">{person.short}</p>
          <p className="whitespace-pre-line">{person.message}</p>
        </div>
      </div>
    </PageFrame>
  )
}

/** Faculty or staff, grouped by department in the order the departments first appear. No filter script. */
export function DirectoryPage({ locale, role }: { locale: string; role: 'faculty' | 'staff' }) {
  const messages = getMessages(locale)
  const groups = new Map<string, Person[]>()
  for (const p of ordered(locale, [role])) {
    const key = p.department ?? messages.roles[role]
    groups.set(key, [...(groups.get(key) ?? []), p])
  }

  return (
    <PageFrame locale={locale} title={messages.pages[role]}>
      {[...groups].map(([department, people]) => (
        <Block key={department} title={department}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {people.map((p) => (
              <li key={p.slug} className={`${card} flex items-center gap-4 p-4`}>
                <Avatar person={p} locale={locale} className="size-16" />
                <div>
                  <h3 className="font-bold">{p.name}</h3>
                  <p className="text-sm text-ink-muted">{messages.roles[p.role]}</p>
                </div>
              </li>
            ))}
          </ul>
        </Block>
      ))}
    </PageFrame>
  )
}
