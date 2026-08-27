/**
 * Types and constants only — no Node imports.
 * Client components import from here; `projects.ts` reads the filesystem and
 * would drag `node:fs` into the browser bundle.
 */
export type Status = 'shipped' | 'building' | 'delisted' | 'archived'
export type Kind = 'apps' | 'games' | 'engines' | 'tools' | 'ai'

export const KINDS: { id: Kind; label: string; blurb: string }[] = [
  { id: 'apps', label: 'Apps', blurb: 'Shipped to the App Store' },
  { id: 'games', label: 'Games', blurb: 'Party, puzzle, and card games' },
  { id: 'engines', label: 'Engines', blurb: 'Runtimes built from scratch' },
  { id: 'tools', label: 'Tools', blurb: 'Things that make other things' },
  { id: 'ai', label: 'AI', blurb: 'Models, agents, and interpretability' },
]

export const STATUSES: Status[] = ['shipped', 'building', 'delisted', 'archived']

export type ProjectLink = { label: string; href: string }

export type ProjectMeta = {
  slug: string
  title: string
  tagline: string
  kind: Kind
  status: Status
  year: string
  stack: string[]
  role?: string
  /** Whether the repo is public. Private projects still get a full page — just no link. */
  source?: 'public' | 'private'
  featured?: boolean
  /** Sort weight within the featured set — lower comes first. */
  order?: number
  appStoreId?: string
  /** Local icon path, for work with artwork but no App Store listing. */
  icon?: string
  /** Wide store banner, shown once under the header. */
  feature?: string
  /** Store screenshots for work that is not on the App Store. */
  screenshots?: string[]
  links?: ProjectLink[]
  metrics?: { label: string; value: string }[]
  gallery?: { src: string; alt: string; poster?: string; shape?: 'hero' }[]
}

export type Project = ProjectMeta & { body: string }

/**
 * What a card needs — deliberately excludes `body`, so the client filter
 * bundle doesn't ship every project's full MDX text.
 */
export type ProjectCardData = ProjectMeta & { icon?: string }
