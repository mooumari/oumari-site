import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Status } from '@/lib/project-types'

/**
 * How every page opens. The eyebrow carries a real figure rather than a
 * category name, the title makes a claim instead of naming the page, and the
 * lede is one sentence. A page that opens with the word "Projects" has spent
 * its first screen telling the reader something the nav already told them.
 */
export function PageHeader({
  eyebrow,
  title,
  lede,
  aside,
}: {
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  aside?: ReactNode
}) {
  return (
    <header className="mb-10 border-b border-rule pb-8">
      <p className="label text-accent">{eyebrow}</p>
      <h1 className="page-title mt-3.5 max-w-3xl">{title}</h1>
      {lede ? (
        <p className="mt-4 max-w-xl text-body leading-relaxed text-muted">{lede}</p>
      ) : null}
      {aside ? <div className="mt-5">{aside}</div> : null}
    </header>
  )
}

/** Section heading with a rule running to the edge. */
export function SectionHead({
  label,
  aside,
}: {
  label: string
  aside?: ReactNode
}) {
  return (
    <div className="mb-6 flex items-baseline gap-4 border-b border-rule pb-2.5">
      <h2 className="display text-xl">{label}</h2>
      {aside ? <span className="ml-auto text-sm text-faint">{aside}</span> : null}
    </div>
  )
}

const STATUS_GLYPH: Record<Status, { glyph: string; className: string }> = {
  shipped: { glyph: '●', className: 'text-accent' },
  building: { glyph: '◐', className: 'text-warn' },
  delisted: { glyph: '◍', className: 'text-muted' },
  archived: { glyph: '○', className: 'text-faint' },
}

export function StatusDot({ status, label = true }: { status: Status; label?: boolean }) {
  const { glyph, className } = STATUS_GLYPH[status]
  return (
    <span className={`inline-flex items-center gap-1.5 text-micro ${className}`}>
      <span aria-hidden>{glyph}</span>
      {label ? <span className="tracking-[0.1em] uppercase">{status}</span> : null}
      <span className="sr-only">{status}</span>
    </span>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-rule px-2 py-0.5 text-micro text-muted">
      {children}
    </span>
  )
}

/** The site's standard call to action. */
export function CommandLink({
  href,
  children,
  external,
}: {
  href: string
  children: ReactNode
  external?: boolean
}) {
  const className =
    'group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-ink ring-1 ring-rule transition-colors hover:ring-ink'
  const inner = (
    <>
      {children}
      <span aria-hidden className="text-faint transition-transform group-hover:translate-x-0.5">
        →
      </span>
    </>
  )
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={className}>
      {inner}
    </Link>
  )
}
