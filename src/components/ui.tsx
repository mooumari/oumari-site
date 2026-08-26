import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Status } from '@/lib/project-types'

/** Terminal-style section heading: `## label` with a rule running to the edge. */
export function SectionHead({
  label,
  aside,
}: {
  label: string
  aside?: ReactNode
}) {
  return (
    <div className="mb-6 flex items-baseline gap-4 border-b border-rule pb-2.5">
      <h2 className="text-micro font-medium tracking-[0.16em] uppercase">
        <span className="text-accent">## </span>
        {label}
      </h2>
      {aside ? <span className="ml-auto text-micro text-faint">{aside}</span> : null}
    </div>
  )
}

const STATUS_GLYPH: Record<Status, { glyph: string; className: string }> = {
  shipped: { glyph: '●', className: 'text-accent' },
  building: { glyph: '◐', className: 'text-warn' },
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
    <span className="border border-rule px-1.5 py-0.5 text-micro text-muted">
      {children}
    </span>
  )
}

/** `cmd → destination` link, the site's standard call to action. */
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
    'group inline-flex items-center gap-1.5 border border-rule bg-raised px-3 py-1.5 text-[0.8125rem] transition-colors hover:border-accent hover:text-accent'
  const inner = (
    <>
      <span className="text-accent">❯</span>
      {children}
      <span className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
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
