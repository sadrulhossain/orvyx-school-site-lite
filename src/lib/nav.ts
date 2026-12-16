import { withBase } from './base'
import { getContent, type Content } from './content'
import { getMessages, localePath } from './i18n'

export interface NavLink {
  label: string
  href: string
  /** A file, not a page: rendered as a plain download link. */
  download?: boolean
}

export interface NavGroup {
  key: string
  label: string
  items: NavLink[]
}

/** Pages that belong to a home section: hiding the section removes their menu entries too. */
const SECTION_OF: [string, string][] = [
  ['/about/', 'about'],
  ['/messages/', 'messages'],
  ['/notices/', 'notices'],
  ['/news/', 'news'],
  ['/clubs/', 'clubs'],
  ['/achievements/', 'achievements'],
  ['/gallery/', 'gallery'],
  ['/alumni/', 'alumni'],
  ['/contact/', 'location'],
]

export function isOffered(content: Content, path: string): boolean {
  const section = SECTION_OF.find(([prefix]) => path.startsWith(prefix))?.[1]

  return !section || content.sections.some((s) => s.key === section)
}

/** The drop-down menu from navigation.js; a group with nothing left is dropped. */
export function menuGroups(locale: string): NavGroup[] {
  const content = getContent(locale)

  return content.navigation
    .map((group) => ({
      key: group.key,
      label: group.label,
      items: group.items.filter((item) => isOffered(content, item.href)).map((item) => ({ label: item.label, href: localePath(locale, item.href) })),
    }))
    .filter((group) => group.items.length > 0)
}

/** The blank admission form, if downloads.js lists it and its quick action is on. */
export function admissionForm(locale: string): NavLink | null {
  const { settings, downloads } = getContent(locale)
  const file = downloads.find((d) => d.id === 'admission-form')
  if (!settings.quick_actions.admission_form || !file) return null

  return { label: getMessages(locale).quick.admission_form, href: withBase(file.file), download: true }
}

/** Footer quick links, switched by settings.quick_actions. */
export function quickLinks(locale: string): NavLink[] {
  const content = getContent(locale)
  const labels = getMessages(locale).quick
  const pages = (['notices', 'results', 'admission', 'contact'] as const)
    .filter((key) => content.settings.quick_actions[key] && isOffered(content, `/${key}/`))
    .map((key) => ({ label: labels[key], href: localePath(locale, `/${key}/`) }))
  const form = admissionForm(locale)

  return form ? [...pages, form] : pages
}
