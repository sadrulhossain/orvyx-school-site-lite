import { BRAND, withBase } from '../lib/base'

interface SiteLogoProps {
  name: string
  /** The school name in the other language, shown under the first. */
  otherName?: string | null
  otherLang?: string
  /** For the dark footer. */
  dark?: boolean
}

/** The logo (scripts/brand.js) next to the school name in both languages. */
export function SiteLogo({ name, otherName, otherLang, dark = false }: SiteLogoProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className={`shrink-0 ${dark ? 'rounded-md bg-white p-1' : ''}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image cannot be used in a static export. */}
        <img src={withBase(BRAND.logo)} width={96} height={96} alt="" className="size-12 sm:size-14" />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-lg font-bold sm:text-2xl ${dark ? 'text-white' : 'text-brand-800'}`}>{name}</span>
        {otherName && (
          <span lang={otherLang} className={`block text-sm sm:text-base ${dark ? 'text-white/75' : 'text-ink-muted'}`}>
            {otherName}
          </span>
        )}
      </span>
    </span>
  )
}
