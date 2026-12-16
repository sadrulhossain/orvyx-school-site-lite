import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactElement } from 'react'
import { AboutPage, GoverningBodyPage, RecognitionPage } from '../components/pages/about'
import { AcademicPage, CalendarPage, LevelPage, RoutinesPage, SyllabusPage } from '../components/pages/academic'
import { AdmissionPage } from '../components/pages/admission'
import { AlbumPage, AlumniPage, ClubPage, ClubsPage, ContactPage, GalleryPage } from '../components/pages/campus'
import { AchievementsPage, NEWS_CATEGORIES, NewsItemPage, NewsPage, NOTICE_CATEGORIES, NoticePage, NoticesPage, ResultsPage } from '../components/pages/updates'
import { DirectoryPage, messageAuthors, MessagePage, MessagesPage } from '../components/pages/people'
import { JsonLd } from '../components/JsonLd'
import { SectionRenderer } from '../components/sections'
import { getContent } from './content'
import { fill, getMessages } from './i18n'
import { pageMetadata, schoolJsonLd } from './seo'

/**
 * One page, independent of where it is mounted. The default locale mounts it at the root (app/(default)), the second
 * locale under app/[locale]; both route trees are thin wrappers (lib/routes.tsx). `X` is the page's own route params.
 */
export interface Screen<X extends object = Record<string, never>> {
  metadata(locale: string, extra: X): Metadata
  Page(props: { locale: string; extra: X }): ReactElement
}

export const home: Screen = {
  // No title: the layout's default (seo.title) applies.
  metadata: (locale) => {
    const { settings } = getContent(locale)

    return pageMetadata({ locale, path: '/', siteName: settings.site_name, description: settings.seo.description })
  },
  Page: ({ locale }) => {
    const { settings, sections } = getContent(locale)

    return (
      <>
        <JsonLd data={schoolJsonLd(settings, locale)} />
        <SectionRenderer sections={sections} locale={locale} settings={settings} messages={getMessages(locale)} />
      </>
    )
  },
}

/** Privacy and terms: text lives in messages/*.json (`legal.<kind>`), with the school name and email filled in from settings. */
export function legalScreen(kind: 'privacy' | 'terms'): Screen {
  return {
    metadata: (locale) => pageMetadata({ locale, path: `/${kind}`, siteName: getContent(locale).settings.site_name, title: getMessages(locale).pages[kind] }),
    Page: ({ locale }) => {
      const messages = getMessages(locale)
      const { settings } = getContent(locale)
      const values = { site: settings.site_name, email: settings.email ?? settings.site_name }

      return (
        <article className="mx-auto max-w-3xl px-4 py-14">
          <h1 className="font-display text-3xl font-extrabold tracking-tight">{messages.pages[kind]}</h1>
          <p className="mt-3 text-sm text-ink-muted">{messages.legal.updated}</p>
          {messages.legal[kind].map((block) => (
            <section key={block.heading} className="mt-8 space-y-2">
              <h2 className="text-xl font-semibold">{block.heading}</h2>
              <p className="text-ink-muted">{fill(block.body, values)}</p>
            </section>
          ))}
        </article>
      )
    },
  }
}

/** An inner page: its title (also the metadata title), an optional description and its body. */
function inner(path: string, title: (locale: string) => string, body: (locale: string) => ReactElement, description?: (locale: string) => string): Screen {
  return {
    metadata: (locale) => pageMetadata({ locale, path, siteName: getContent(locale).settings.site_name, title: title(locale), description: description?.(locale) }),
    Page: ({ locale }) => body(locale),
  }
}

type PageTitle = keyof ReturnType<typeof getMessages>['pages']
const titled = (key: PageTitle) => (locale: string) => getMessages(locale).pages[key]

export interface PageEntry {
  /** URL segments below the locale root: ['about'], ['services', 'daily-bread']. */
  path: string[]
  screen: Screen<any> // eslint-disable-line @typescript-eslint/no-explicit-any
  extra: object
}

/**
 * Every page of a locale except Home, from the data: a section's page exists only while that section is visible
 * (hidden sections generate nothing). Privacy and terms are always there. Both [...slug] routes build from this list.
 */
export function listPages(locale: string): PageEntry[] {
  const { sections } = getContent(locale)
  const visible = (key: string) => sections.some((s) => s.key === key)
  const pages: PageEntry[] = []

  const add = (path: string, screen: Screen) => pages.push({ path: path.split('/'), screen, extra: {} })

  if (visible('about')) {
    add('about', inner('/about', titled('about'), (l) => <AboutPage locale={l} />, (l) => getContent(l).about.mission))
    add('about/governing-body', inner('/about/governing-body', titled('governingBody'), (l) => <GoverningBodyPage locale={l} />))
    add('about/recognition', inner('/about/recognition', titled('recognition'), (l) => <RecognitionPage locale={l} />))
  }
  if (visible('messages')) {
    add('messages', inner('/messages', titled('messages'), (l) => <MessagesPage locale={l} />))
    for (const { slug } of messageAuthors(locale)) {
      const find = (l: string) => messageAuthors(l).find((p) => p.slug === slug)!
      add(`messages/${slug}`, inner(`/messages/${slug}`, (l) => find(l).name, (l) => <MessagePage locale={l} slug={slug} />, (l) => find(l).short ?? ''))
    }
  }
  add('faculty', inner('/faculty', titled('faculty'), (l) => <DirectoryPage locale={l} role="faculty" />))
  add('staff', inner('/staff', titled('staff'), (l) => <DirectoryPage locale={l} role="staff" />))
  add('academic', inner('/academic', titled('academic'), (l) => <AcademicPage locale={l} />))
  add('academic/routines', inner('/academic/routines', titled('routines'), (l) => <RoutinesPage locale={l} />))
  for (const { slug } of getContent(locale).academics.levels) {
    const find = (l: string) => getContent(l).academics.levels.find((x) => x.slug === slug)!
    add(`academic/${slug}`, inner(`/academic/${slug}`, (l) => find(l).title, (l) => <LevelPage locale={l} slug={slug} />, (l) => find(l).summary))
  }
  add('calendar', inner('/calendar', titled('calendar'), (l) => <CalendarPage locale={l} />))
  add('syllabus', inner('/syllabus', titled('syllabus'), (l) => <SyllabusPage locale={l} />))
  add('admission', inner('/admission', titled('admission'), (l) => <AdmissionPage locale={l} />, (l) => getMessages(l).pages.admissionIntro))
  /** A list page and one page per row. */
  const collection = <T extends { slug: string }>(base: string, rows: (l: string) => T[], title: (row: T) => string, body: (l: string, slug: string) => ReactElement) => {
    for (const { slug } of rows(locale)) {
      add(`${base}/${slug}`, inner(`/${base}/${slug}`, (l) => title(rows(l).find((r) => r.slug === slug)!), (l) => body(l, slug)))
    }
  }

  if (visible('notices')) {
    add('notices', inner('/notices', titled('notices'), (l) => <NoticesPage locale={l} />))
    for (const category of NOTICE_CATEGORIES) {
      add(`notices/${category}`, inner(`/notices/${category}`, (l) => `${getMessages(l).pages.notices}: ${getMessages(l).categories[category]}`, (l) => <NoticesPage locale={l} category={category} />))
    }
    collection('notices', (l) => getContent(l).notices, (n) => n.title, (l, slug) => <NoticePage locale={l} slug={slug} />)
  }
  if (visible('news')) {
    add('news', inner('/news', titled('news'), (l) => <NewsPage locale={l} />))
    for (const category of NEWS_CATEGORIES) {
      add(`news/${category}`, inner(`/news/${category}`, (l) => `${getMessages(l).pages.news}: ${getMessages(l).categories[category]}`, (l) => <NewsPage locale={l} category={category} />))
    }
    collection('news', (l) => getContent(l).news, (n) => n.title, (l, slug) => <NewsItemPage locale={l} slug={slug} />)
  }
  add('results', inner('/results', titled('results'), (l) => <ResultsPage locale={l} />, (l) => getMessages(l).pages.resultsIntro))
  if (visible('clubs')) {
    add('clubs', inner('/clubs', titled('clubs'), (l) => <ClubsPage locale={l} />))
    collection('clubs', (l) => getContent(l).clubs, (c) => c.name, (l, slug) => <ClubPage locale={l} slug={slug} />)
  }
  if (visible('achievements')) add('achievements', inner('/achievements', titled('achievements'), (l) => <AchievementsPage locale={l} />))
  if (visible('gallery')) {
    add('gallery', inner('/gallery', titled('gallery'), (l) => <GalleryPage locale={l} />))
    collection('gallery', (l) => getContent(l).gallery.albums, (a) => a.title, (l, slug) => <AlbumPage locale={l} slug={slug} />)
  }
  if (visible('alumni')) add('alumni', inner('/alumni', titled('alumni'), (l) => <AlumniPage locale={l} />))
  if (visible('location')) add('contact', inner('/contact', (l) => getMessages(l).contactPage.title, (l) => <ContactPage locale={l} />, (l) => getMessages(l).contactPage.intro))
  pages.push({ path: ['privacy'], screen: legalScreen('privacy'), extra: {} }, { path: ['terms'], screen: legalScreen('terms'), extra: {} })

  return pages
}

export function findPage(locale: string, slug: string[]): PageEntry | undefined {
  const wanted = slug.join('/')

  return listPages(locale).find((page) => page.path.join('/') === wanted)
}
