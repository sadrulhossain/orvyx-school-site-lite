import { getContent } from '../../lib/content'
import { localePath } from '../../lib/i18n'
import { HeroSlider } from './HeroSlider'
import { VideoCard } from './VideoCard'
import type { SectionView } from './shared'

/** The page heading, then the slider with the video poster card beside it on wide screens. */
export const Hero: SectionView = ({ section, locale, messages }) => {
  const { slides, gallery } = getContent(locale)
  const video = gallery.videos[0]

  return (
    <section id={section.key} aria-labelledby="hero-title" className="bg-surface">
      <div className="mx-auto w-[92%] max-w-7xl py-6 sm:py-8">
        <h1 id="hero-title" className="font-display text-3xl font-bold text-balance text-brand-800 sm:text-4xl">
          {section.title}
        </h1>
        {section.content && <p className="mt-2 text-lg text-ink-muted">{section.content}</p>}
        <div className={`mt-5 grid gap-4 ${video ? 'lg:grid-cols-[2fr_1fr]' : ''}`}>
          <div className="min-w-0">
            <HeroSlider slides={slides.map((s) => ({ ...s, link: s.link && localePath(locale, s.link) }))} labels={messages.home} />
          </div>
          {video && <VideoCard video={video} label={messages.home.watch} sizes="(min-width: 1024px) 33vw, 100vw" />}
        </div>
      </div>
    </section>
  )
}
