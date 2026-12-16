import Link from 'next/link'
import { contactMethods } from '../lib/contact'
import { getContent } from '../lib/content'
import { getMessages, localePath, locales } from '../lib/i18n'
import { quickLinks } from '../lib/nav'
import { SiteLogo } from './SiteLogo'
import { SocialIcon } from './SocialIcon'

const SOCIAL: Record<string, string> = { facebook: 'Facebook', instagram: 'Instagram', x: 'X', linkedin: 'LinkedIn', youtube: 'YouTube', tiktok: 'TikTok', whatsapp: 'WhatsApp' }

/** Dark footer: logo and tagline, quick links, contact with social links, legal links and the optional credit. */
export function Footer({ locale }: { locale: string }) {
  const { settings } = getContent(locale)
  const messages = getMessages(locale)
  const otherLocale = locales.find((code) => code !== locale)
  const social = Object.entries(settings.social_links ?? {}).filter(([, url]) => url)
  // One number only: WhatsApp is shown when there is no phone link.
  const all = contactMethods(settings, messages.sections)
  const methods = all.filter((m) => m.key !== 'whatsapp' || !all.some((x) => x.key === 'call'))
  const links = quickLinks(locale)
  const heading = 'text-base font-semibold text-accent-300'
  const link = 'text-white/75 transition-colors hover:text-white'

  return (
    <footer className="relative overflow-hidden bg-night text-white/80">
      <div className="relative mx-auto grid w-[92%] max-w-7xl gap-10 py-12 sm:grid-cols-2 md:py-16 lg:grid-cols-3">
        <div className="space-y-4">
          <SiteLogo name={settings.site_name} otherName={otherLocale ? getContent(otherLocale).settings.site_name : null} otherLang={otherLocale} dark />
          {settings.tagline && <p className="max-w-xs text-white/70">{settings.tagline}</p>}
        </div>

        <nav aria-label={messages.footer.links} className="space-y-4">
          <h2 className={heading}>{messages.footer.links}</h2>
          <ul className="space-y-2">
            {links.map((x) => (
              <li key={x.href}>
                {x.download ? (
                  <a href={x.href} download className={link}>
                    {x.label}
                  </a>
                ) : (
                  <Link prefetch={false} href={x.href} className={link}>
                    {x.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4">
          <h2 className={heading}>{messages.footer.contact}</h2>
          <address className="space-y-2 not-italic">
            {settings.address && <p className="whitespace-pre-line text-white/75">{settings.address}</p>}
            {methods.map((m) => (
              <p key={m.key} className="break-words">
                <a href={m.href} className={link}>
                  {m.text}
                </a>
              </p>
            ))}
          </address>
          {social.length > 0 && (
            <ul aria-label={messages.footer.follow} className="flex flex-wrap gap-3 pt-1">
              {social.map(([network, url]) => (
                <li key={network}>
                  <a
                    href={url!}
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label={SOCIAL[network] ?? network}
                    title={SOCIAL[network] ?? network}
                    className="flex size-10 items-center justify-center rounded-button border border-white/20 text-white/85 transition hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-night"
                  >
                    <SocialIcon network={network} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5">
        <div className="mx-auto flex w-[92%] max-w-7xl flex-col items-start justify-between gap-2 text-start text-sm text-white/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {settings.site_name}. {messages.footer.rights}
            {settings.credit && ` ${messages.footer.poweredBy} Orvyx Technologies`}
          </p>
          <nav aria-label={messages.footer.legal} className="flex gap-5">
            <Link prefetch={false} href={localePath(locale, '/privacy')} className={link}>
              {messages.footer.privacy}
            </Link>
            <Link prefetch={false} href={localePath(locale, '/terms')} className={link}>
              {messages.footer.terms}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
