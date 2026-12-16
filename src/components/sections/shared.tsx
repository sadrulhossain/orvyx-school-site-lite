import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Section, Settings } from '../../lib/content'
import type { Messages } from '../../lib/i18n'

export interface Ctx {
  locale: string
  settings: Settings
  messages: Messages
  /** On its own page the section title is the page's h1 instead of an h2. */
  page?: boolean
}

export type SectionView = (props: { section: Section } & Ctx) => ReactNode

export const wrap = 'mx-auto w-[92%] max-w-7xl py-12 sm:py-16'
export const card = 'rounded-lg border border-line bg-surface shadow-soft'
export const button = 'inline-flex items-center justify-center gap-2 rounded-button bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700'

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ms-1.5 inline size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <p className="mt-8 text-center">
      <Link prefetch={false} href={href} className={button}>
        {children}
        <Arrow />
      </Link>
    </p>
  )
}

/** Stands in for a portrait until the generated avatars of phase S6. */
export function Silhouette({ className = 'size-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`shrink-0 rounded-md bg-brand-100 text-brand-400 ${className}`} fill="currentColor">
      <circle cx="32" cy="24" r="12" />
      <path d="M10 64c2-16 11-23 22-23s20 7 22 23z" />
    </svg>
  )
}

/** A section's full-width band with its centred heading, intro text and content. */
export function Frame({ section, children, page = false, tone = 'plain' }: { section: Section; children?: ReactNode; page?: boolean; tone?: 'plain' | 'tint' | 'dark' }) {
  const Heading = page ? 'h1' : 'h2'
  const tones = { plain: '', tint: 'bg-surface', dark: 'bg-night text-white' }

  return (
    <section id={section.key} aria-labelledby={`${section.key}-title`} className={`scroll-mt-24 ${tones[tone]}`}>
      <div className={wrap}>
        <div className="mx-auto max-w-2xl text-center">
          <span aria-hidden="true" className="mx-auto mb-3 block h-1 w-12 bg-accent-400" />
          <Heading id={`${section.key}-title`} className="font-display text-3xl font-bold text-balance sm:text-4xl">
            {section.title}
          </Heading>
          {section.content && <p className={`mt-3 text-lg whitespace-pre-line ${tone === 'dark' ? 'text-white/80' : 'text-ink-muted'}`}>{section.content}</p>}
        </div>
        {children && <div className="mt-8 sm:mt-10">{children}</div>}
      </div>
    </section>
  )
}
