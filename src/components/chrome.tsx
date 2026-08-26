import Link from 'next/link'
import { nav, site } from '@/lib/site'
import { ThemeToggle } from './theme-toggle'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur-sm">
      {/*
        The full handle plus four nav items does not fit one line on a small
        phone, so the row wraps below sm rather than pushing the theme toggle
        off-screen. Fixed height only returns once there is room for it.
      */}
      <div className="mx-auto flex min-h-12 max-w-5xl flex-wrap items-center gap-x-4 gap-y-1 px-5 py-1.5 sm:h-12 sm:flex-nowrap sm:gap-6 sm:px-8 sm:py-0">
        <Link
          href="/"
          className="group flex items-center gap-1.5 text-[0.8125rem] font-medium tracking-tight"
        >
          <span className="text-accent">❯</span>
          <span className="transition-colors group-hover:text-accent">{site.handle}</span>
        </Link>

        <nav className="flex items-center gap-3.5 text-[0.8125rem] text-muted sm:gap-5">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-accent"
            >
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
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-y-4">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem]">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                className="text-muted transition-colors hover:text-accent"
              >
                {s.label.toLowerCase()}{' '}
                <span className="text-faint">{s.handle}</span>
              </a>
            ))}
          </div>
          <p className="text-micro tracking-[0.1em] uppercase text-faint">
            {site.location} · built with next.js
          </p>
        </div>
      </div>
    </footer>
  )
}
