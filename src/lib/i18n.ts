import en from '../messages/en.json'
import bn from '../messages/bn.json'

/**
 * The default language is set in src/data/settings.js, the list of languages by LOCALE_SUPPORTED at build time. The default locale has no URL prefix;
 * the second one (first supported code that is not the default) lives at /<code>/. Only two languages are modelled.
 */
const supported = (process.env.LOCALE_SUPPORTED ?? 'bn,en').split(',').map((s) => s.trim()).filter(Boolean)

// LOCALE_DEFAULT is set by next.config.mjs from settings.default_language.
export const defaultLocale = process.env.LOCALE_DEFAULT ?? 'bn'
export const secondLocale = supported.find((code) => code !== defaultLocale)
export const locales = secondLocale ? [defaultLocale, secondLocale] : [defaultLocale]

export type Messages = typeof en

export function isLocale(value: string): boolean {
  return locales.includes(value)
}

/** Objects merge key by key; anything else (strings, arrays) from `override` replaces, but only when it is non-empty. */
function withFallback<T>(base: T, override: unknown): T {
  if (override === undefined || override === null || override === '') return base
  if (typeof base === 'object' && base !== null && !Array.isArray(base) && typeof override === 'object' && !Array.isArray(override)) {
    return Object.fromEntries(Object.entries(base).map(([key, value]) => [key, withFallback(value, (override as Record<string, unknown>)[key])])) as T
  }

  return override as T
}

/** messages/<code>.json per language. A key missing or empty in bn.json shows the English text instead of nothing. */
export function getMessages(locale: string): Messages {
  return locale === 'bn' ? withFallback(en, bn) : en
}

/** Replaces {site}, {email} ... in a message. */
export function fill(text: string, values: Record<string, string | null | undefined>): string {
  return text.replace(/{(w+)}/g, (_, key: string) => values[key] ?? '')
}

/** Browser-facing path of `path` ("/", "/about") in `locale`, always with a trailing slash (trailingSlash: true). `unprefixed` is the default locale. */
export function localePath(locale: string, path = '/', unprefixed = defaultLocale): string {
  const clean = path.replace(/\/+$/, '')

  return `${locale === unprefixed ? clean : `/${locale}${clean}`}/`
}

/**
 * Removes a leading locale prefix from a browser pathname: "/bn/about/" -> "/about/", "/bn/" -> "/".
 * Browser components get `all` and `unprefixed` as props because the env vars exist only at build time.
 */
export function stripLocale(pathname: string, all: string[] = locales, unprefixed = defaultLocale): string {
  for (const code of all) {
    if (code !== unprefixed && (pathname === `/${code}` || pathname.startsWith(`/${code}/`))) {
      return pathname.slice(code.length + 1) || '/'
    }
  }

  return pathname
}

/** Display name of a locale in its own language, for the switcher. */
export function localeName(locale: string): string {
  try {
    const name = new Intl.DisplayNames([locale], { type: 'language' }).of(locale) ?? locale

    return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1)
  } catch {
    return locale.toUpperCase()
  }
}
