'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import type { NavGroup } from '../lib/nav'

/**
 * The menu bar on wide screens. Each group is a native <details>, so it opens by click, tap, Enter and Space even without
 * script, and `name` keeps one open at a time. The script only closes it: on Escape, outside click, focus leaving and navigation.
 */
export function DesktopNav({ label, home, groups }: { label: string; home: { label: string; href: string }; groups: NavGroup[] }) {
  const nav = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const openGroup = () => nav.current?.querySelector<HTMLDetailsElement>('details[open]')
  const close = () => openGroup()?.removeAttribute('open')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const open = openGroup()
      if (e.key !== 'Escape' || !open) return
      if (open.contains(document.activeElement)) open.querySelector('summary')?.focus()
      close()
    }
    const onPointer = (e: PointerEvent) => {
      if (!openGroup()?.contains(e.target as Node)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  })
  // Only on a change of page: a menu opened before the script started stays open.
  const shown = useRef(pathname)
  useEffect(() => {
    if (shown.current === pathname) return
    shown.current = pathname
    close()
  }, [pathname])

  const item = 'rounded-md px-3 py-2.5 font-semibold text-white transition-colors hover:bg-white/10'

  return (
    <nav ref={nav} aria-label={label} className="mx-auto flex w-[92%] max-w-7xl flex-wrap items-center gap-1 py-1">
      <Link prefetch={false} href={home.href} className={item}>
        {home.label}
      </Link>
      {groups.map((group, i) => (
        <details
          key={group.key}
          name="main-menu"
          className="group relative"
          onBlur={(e) => {
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.removeAttribute('open')
          }}
        >
          <summary className={`${item} flex cursor-pointer list-none items-center gap-1.5 group-open:bg-white/15 [&::-webkit-details-marker]:hidden`}>
            {group.label}
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>
          {/* The last groups open leftwards so the panel stays on screen. */}
          <ul className={`absolute top-full z-50 mt-1 min-w-60 rounded-md border border-line bg-surface py-2 text-ink shadow-lift ${i >= groups.length - 2 ? 'end-0' : 'start-0'}`}>
            {group.items.map((link) => (
              <li key={link.href}>
                <Link prefetch={false} href={link.href} onClick={close} className="block px-4 py-2.5 hover:bg-brand-50 hover:text-brand-700">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </nav>
  )
}
