import Link from 'next/link'
import type { ReactNode } from 'react'
import { withBase } from '../../lib/base'
import { getContent } from '../../lib/content'
import { formatDate } from '../../lib/format'
import { getMessages, localePath } from '../../lib/i18n'
import { card } from '../sections/shared'

export interface Crumb {
  label: string
  /** Path without the language prefix; omit for the current page. */
  path?: string
}

/** Home, then the given trail. Used on detail pages. */
function Breadcrumbs({ locale, trail }: { locale: string; trail: Crumb[] }) {
  const messages = getMessages(locale)
  const items = [{ label: messages.nav.home, path: '/' }, ...trail]

  return (
    <nav aria-label={messages.pages.breadcrumb} className="mb-4 text-sm">
      <ol className="flex flex-wrap items-center gap-2 text-ink-muted">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.path ? (
              <Link prefetch={false} href={localePath(locale, item.path)} className="text-brand-700 hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** The frame of an inner page: breadcrumbs, the h1, an intro and the content. */
export function PageFrame({ locale, title, intro, trail, children }: { locale: string; title: string; intro?: string | null; trail?: Crumb[]; children: ReactNode }) {
  return (
    <article className="mx-auto w-[92%] max-w-5xl py-10 sm:py-14">
      {trail && <Breadcrumbs locale={locale} trail={trail} />}
      <h1 className="font-display text-3xl font-bold text-balance text-brand-800 sm:text-4xl">{title}</h1>
      <span aria-hidden="true" className="mt-3 block h-1 w-12 bg-accent-400" />
      {intro && <p className="mt-4 text-lg text-ink-muted">{intro}</p>}
      <div className="mt-8 space-y-10">{children}</div>
    </article>
  )
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      {children}
    </section>
  )
}

/** A plain table; `head` names the columns. Cells wrap, so it fits a phone without sideways scrolling. */
export function Table({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <table className={`${card} w-full border-collapse text-start`}>
      <caption className="sr-only">{caption}</caption>
      <thead className="bg-brand-50">
        <tr>
          {head.map((h) => (
            <th key={h} scope="col" className="px-2 py-3 sm:px-4 text-start font-semibold">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-t border-line align-top">
            {row.map((cell, c) => (
              <td key={c} className="px-2 py-3 sm:px-4">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** A download button for one row of downloads.js; nothing when the id is unknown. */
export function DownloadLink({ locale, id, label }: { locale: string; id: string | null; label?: string }) {
  const file = getContent(locale).downloads.find((d) => d.id === id)
  if (!file) return null
  const messages = getMessages(locale)

  return (
    <p>
      <a href={withBase(file.file)} download className="inline-flex flex-wrap items-center gap-x-2 rounded-button bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700">
        {label ?? file.title}
        <span className="text-sm font-normal">
          (PDF, {file.size}, {formatDate(locale, file.date)})
        </span>
      </a>
      <span className="mt-1 block text-sm text-ink-muted">{messages.pages.sampleFile}</span>
    </p>
  )
}
