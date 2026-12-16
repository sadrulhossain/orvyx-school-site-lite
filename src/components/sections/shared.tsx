import { withBase } from '../../lib/base'
import { getMessages } from '../../lib/i18n'
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Section, Settings } from '../../lib/content'
import type { Messages } from '../../lib/i18n'

export interface Ctx {
  locale: string
  settings: Settings
  messages: Messages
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

/** A generated silhouette (scripts/avatars.js), never a photograph. */
export function Avatar({ person, locale, className = 'size-20' }: { person: { avatar: string; name: string }; locale: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- next/image cannot be used in a static export.
    <img src={withBase(`/avatars/${person.avatar}.svg`)} width={256} height={256} alt={`${getMessages(locale).pages.portrait}: ${person.name}`} loading="lazy" className={`shrink-0 rounded-md ${className}`} />
  )
}

/** A section's full-width band with its centred heading, intro text and content. */
export function Frame({ section, children, tone = 'plain' }: { section: Section; children?: ReactNode; tone?: 'plain' | 'tint' | 'dark' }) {
  const tones = { plain: '', tint: 'bg-surface', dark: 'bg-night text-white' }

  return (
    <section id={section.key} aria-labelledby={`${section.key}-title`} className={`scroll-mt-24 ${tones[tone]}`}>
      <div className={wrap}>
        <div className="mx-auto max-w-2xl text-center">
          <span aria-hidden="true" className="mx-auto mb-3 block h-1 w-12 bg-accent-400" />
          <h2 id={`${section.key}-title`} className="font-display text-3xl font-bold text-balance sm:text-4xl">
            {section.title}
          </h2>
          {section.content && <p className={`mt-3 text-lg whitespace-pre-line ${tone === 'dark' ? 'text-white/80' : 'text-ink-muted'}`}>{section.content}</p>}
        </div>
        {children && <div className="mt-8 sm:mt-10">{children}</div>}
      </div>
    </section>
  )
}
