'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSyncExternalStore } from 'react'

/**
 * Temporary. Two homepage structures and two palettes exist side by side so
 * they can be compared on a real screen instead of described. Once one of each
 * is chosen, this component and the losing page get deleted.
 */

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme', 'data-mood'],
  })
  return () => observer.disconnect()
}

function useRootFlag(key: 'theme' | 'mood', fallback: string) {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset[key] || fallback,
    () => fallback
  )
}

function set(key: 'theme' | 'mood', value: string) {
  document.documentElement.dataset[key] = value
  try {
    localStorage.setItem(key, value)
  } catch {
    // Private browsing — the choice still applies to this page.
  }
}

export function PreviewBar() {
  const pathname = usePathname()
  const mood = useRootFlag('mood', 'cabinet')
  const theme = useRootFlag('theme', 'light')

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-3 print:hidden">
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 rounded-full bg-raised/95 px-2.5 py-1.5 shadow-lg ring-1 ring-rule backdrop-blur">
        <span className="label pl-1.5 text-faint">Compare</span>

        <Group>
          <Choice as="link" href="/" on={pathname === '/'}>
            Shelf
          </Choice>
          <Choice as="link" href="/alt" on={pathname === '/alt'}>
            Wall
          </Choice>
        </Group>

        <Group>
          <Choice on={mood === 'cabinet'} onClick={() => set('mood', 'cabinet')}>
            Cabinet
          </Choice>
          <Choice on={mood === 'green'} onClick={() => set('mood', 'green')}>
            Green
          </Choice>
        </Group>

        <Group>
          <Choice on={theme === 'light'} onClick={() => set('theme', 'light')}>
            Light
          </Choice>
          <Choice on={theme === 'dark'} onClick={() => set('theme', 'dark')}>
            Dark
          </Choice>
        </Group>
      </div>
    </div>
  )
}

function Group({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-0.5 rounded-full bg-paper p-0.5">{children}</div>
}

function Choice({
  children,
  on,
  onClick,
  as,
  href,
}: {
  children: React.ReactNode
  on: boolean
  onClick?: () => void
  as?: 'link'
  href?: string
}) {
  const className = `rounded-full px-2.5 py-1 text-micro transition-colors ${
    on ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
  }`
  return as === 'link' && href ? (
    <Link href={href} className={className} aria-current={on}>
      {children}
    </Link>
  ) : (
    <button type="button" onClick={onClick} aria-pressed={on} className={className}>
      {children}
    </button>
  )
}
