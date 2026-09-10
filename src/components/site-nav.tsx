'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { nav } from '@/lib/site'

/**
 * The nav marks where you are. Five links with no current-page state means the
 * reader has to remember what they clicked, and a project page has to say which
 * section it belongs to — so /projects/shadda keeps "projects" lit.
 */
export function SiteNav() {
  const pathname = usePathname()

  return (
    <nav className="flex items-center gap-4 text-sm text-muted sm:gap-6">
      {nav.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={`transition-colors hover:text-accent ${
              active ? 'text-ink underline decoration-accent decoration-2 underline-offset-[7px]' : ''
            }`}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
