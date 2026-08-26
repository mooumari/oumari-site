import Link from 'next/link'
import { nav, site } from '@/lib/site'
import { ThemeToggle } from './theme-toggle'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur">
      {/* Wraps below sm: the full name plus four nav items does not fit one
          line on a small phone, and the toggle must never leave the screen. */}
      <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center gap-x-5 gap-y-1 px-5 py-2 sm:h-14 sm:flex-nowrap sm:gap-7 sm:px-8 sm:py-0">
        <Link href="/" className="display text-base transition-colors hover:text-accent">
          {site.name}
        </Link>

        <nav className="flex items-center gap-4 text-sm text-muted sm:gap-6">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mt-8 border-t border-rule">
      {/* Bottom padding clears the floating compare bar. */}
      <div className="mx-auto max-w-6xl px-5 py-12 pb-24 sm:px-8">
        <p className="display max-w-lg text-3xl sm:text-4xl">
          Got something that needs building?
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
        >
          {site.email}
          <span aria-hidden>→</span>
        </a>

        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-y-4 border-t border-rule pt-6">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                className="text-muted transition-colors hover:text-accent"
              >
                {s.label} <span className="text-faint">{s.handle}</span>
              </a>
            ))}
          </div>
          <p className="label text-faint">{site.location}</p>
        </div>
      </div>
    </footer>
  )
}
