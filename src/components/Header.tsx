import Link from 'next/link'
import { contactMethods } from '../lib/contact'
import { getContent } from '../lib/content'
import { defaultLocale, getMessages, localePath, locales } from '../lib/i18n'
import { admissionForm, menuGroups } from '../lib/nav'
import { DesktopNav } from './DesktopNav'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileNav } from './MobileNav'
import { SiteLogo } from './SiteLogo'

/** Top bar (phone, email, language, admission form), then the sticky header: logo, school name and the menu. */
export function Header({ locale }: { locale: string }) {
  const { settings } = getContent(locale)
  const messages = getMessages(locale)
  const otherLocale = locales.find((code) => code !== locale)
  const home = { label: messages.nav.home, href: localePath(locale) }
  const groups = menuGroups(locale)
  const form = admissionForm(locale)
  const methods = contactMethods(settings, messages.sections).filter((m) => m.key !== 'whatsapp')

  return (
    <>
      <div className="bg-night text-sm text-white">
        <div className="mx-auto flex w-[92%] max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {methods.map((m) => (
              <li key={m.key}>
                <a href={m.href} className="hover:underline">
                  <span className="sr-only">{m.label}: </span>
                  {m.text}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            {form && (
              <a href={form.href} download className="font-semibold text-accent-300 hover:underline">
                {form.label}
              </a>
            )}
            {otherLocale && <LanguageSwitcher current={locale} label={messages.language.label} locales={locales} unprefixed={defaultLocale} />}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b-4 border-accent-400 bg-surface shadow-soft">
        <div className="relative">
          <div className="mx-auto flex w-[92%] max-w-7xl items-center justify-between gap-4 py-2.5">
            <Link prefetch={false} href={home.href} className="min-w-0">
              <SiteLogo name={settings.site_name} otherName={otherLocale ? getContent(otherLocale).settings.site_name : null} otherLang={otherLocale} />
            </Link>

            <MobileNav label={messages.nav.menu}>
              <nav aria-label={messages.nav.label} className="flex flex-col">
                <Link prefetch={false} href={home.href} className="rounded-md px-3 py-3 font-semibold hover:bg-brand-50">
                  {home.label}
                </Link>
                {groups.map((group) => (
                  <details key={group.key} name="mobile-menu" className="border-t border-line">
                    <summary className="cursor-pointer px-3 py-3 font-semibold">{group.label}</summary>
                    <ul className="pb-2">
                      {group.items.map((link) => (
                        <li key={link.href}>
                          <Link prefetch={false} href={link.href} className="block rounded-md px-6 py-2.5 hover:bg-brand-50">
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </nav>
            </MobileNav>
          </div>
        </div>
        <div className="hidden bg-brand-700 lg:block">
          <DesktopNav label={messages.nav.label} home={home} groups={groups} />
        </div>
      </header>
    </>
  )
}
