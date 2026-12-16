'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import type { Slide } from '../../lib/content'
import { Img } from '../Img'

const INTERVAL = 6000

/**
 * A scroll-snap row of slides: it can be swiped and scrolled without script, and shows the first slide still until the
 * script starts. It advances by itself only when the visitor does not prefer reduced motion, and stops while paused,
 * hovered or focused. Each slide's `link` is already localised.
 */
export function HeroSlider({ slides, labels }: { slides: Slide[]; labels: { slides: string; pause: string; play: string } }) {
  const track = useRef<HTMLUListElement>(null)
  const [motion, setMotion] = useState(false)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setMotion(!query.matches)
    update()
    query.addEventListener('change', update)

    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!motion || paused || held) return
    const timer = setInterval(() => {
      const el = track.current
      if (!el) return
      const next = (Math.round(el.scrollLeft / el.clientWidth) + 1) % el.children.length
      el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
    }, INTERVAL)

    return () => clearInterval(timer)
  }, [motion, paused, held])

  return (
    <div className="relative h-full">
      <ul
        ref={track}
        tabIndex={0}
        aria-label={labels.slides}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        className="flex h-full snap-x snap-mandatory overflow-x-auto rounded-lg [scrollbar-width:none]"
      >
        {slides.map((slide, i) => (
          <li key={i} className="relative w-full shrink-0 snap-start">
            {slide.image && <Img image={slide.image} priority={i === 0} sizes="(min-width: 1024px) 66vw, 100vw" className="aspect-[4/3] size-full object-cover sm:aspect-video" />}
            <p className="absolute inset-x-0 bottom-0 bg-night/80 py-3 ps-4 pe-16 font-semibold text-white">
              {slide.link ? (
                <Link prefetch={false} href={slide.link} className="hover:underline">
                  {slide.caption}
                </Link>
              ) : (
                slide.caption
              )}
            </p>
          </li>
        ))}
      </ul>
      {motion && (
        <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? labels.play : labels.pause} className="absolute end-2 bottom-1.5 flex size-10 items-center justify-center rounded-button bg-white text-night">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
            {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
          </svg>
        </button>
      )}
    </div>
  )
}
