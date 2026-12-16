import type { Video } from '../../lib/content'
import { Img } from '../Img'
import { card } from './shared'

/** A poster that links out to the school's video page. No player or third-party code is loaded. */
export function VideoCard({ video, label, sizes }: { video: Video; label: string; sizes: string }) {
  return (
    <a href={video.url} target="_blank" rel="noopener noreferrer" className={`${card} group flex h-full flex-col overflow-hidden text-ink`}>
      <span className="relative block grow">
        {video.poster && <Img image={video.poster} sizes={sizes} className="aspect-video size-full object-cover" />}
        <span aria-hidden="true" className="absolute inset-0 m-auto flex size-14 items-center justify-center rounded-full bg-night/80 text-white transition group-hover:bg-brand-600">
          <svg viewBox="0 0 24 24" className="ms-1 size-6" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
      <span className="block px-4 py-3">
        <span className="block font-semibold">{video.title}</span>
        <span className="text-sm text-brand-700">{label}</span>
      </span>
    </a>
  )
}
