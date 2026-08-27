'use client'

import { useMemo, useState } from 'react'
import { KINDS, type Kind, type Status } from '@/lib/project-types'
import type { Tile } from '@/lib/showcase'
import { ProjectCard } from './project-card'

type KindFilter = Kind | 'all'

/**
 * Status is the one true ordering in this data: a thing is live, being built,
 * off the store, or finished with. Grouping by it means the sections say
 * something the reader would otherwise have to work out from a row of grey
 * dots — and the status filter disappears, because the page already is the
 * filter. A group with nothing in it is not rendered.
 */
const GROUPS: { id: Status; label: string; note: string }[] = [
  { id: 'shipped', label: 'Live', note: 'Out in the world, downloadable today.' },
  { id: 'building', label: 'Building', note: 'In progress right now — dates and scope still moving.' },
  {
    id: 'delisted',
    label: 'Delisted',
    note: 'Published, played, and later taken off the store. Still finished games.',
  },
  {
    id: 'archived',
    label: 'Archived',
    note: 'Finished experiments that answered their question and stopped.',
  },
]

/**
 * Each year of this work has a character of its own — 2021-23 is nothing but
 * games, 2025 is nothing but apps and tools, 2026 is the year everything
 * happened at once. Grouping by year lets the page say that without a
 * paragraph explaining it, and no heading is defined by what stopped.
 */
const YEAR_NOTES: Record<string, string> = {
  '2026': 'Engines, tools, and models — plus the year’s games and apps.',
  '2025': 'The pivot: Flutter apps and tools, no games at all.',
  '2023': 'The last of the hyper-casual run.',
  '2022': 'The heaviest year of the run — a game every three or four weeks.',
  '2021': 'Where the volume started.',
}

export function ProjectGroups({
  projects,
  groupBy = 'year',
}: {
  projects: Tile[]
  groupBy?: 'year' | 'status'
}) {
  const [kind, setKind] = useState<KindFilter>('all')

  const counts = useMemo(() => {
    const byKind = new Map<string, number>()
    for (const p of projects) byKind.set(p.kind, (byKind.get(p.kind) ?? 0) + 1)
    return byKind
  }, [projects])

  const visible = projects.filter((p) => kind === 'all' || p.kind === kind)

  return (
    <>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-2 border-y border-rule py-4">
        <span className="label text-faint">Kind</span>
        {[
          { id: 'all' as const, label: 'all', count: projects.length },
          ...KINDS.map((k) => ({
            id: k.id,
            label: k.label.toLowerCase(),
            count: counts.get(k.id) ?? 0,
          })),
        ].map((option) => {
          const isActive = option.id === kind
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setKind(option.id)}
              aria-pressed={isActive}
              disabled={option.count === 0}
              className={`rounded-full px-2.5 py-1 text-fine transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                isActive ? 'bg-accent text-paper' : 'text-muted hover:bg-sunken hover:text-ink'
              }`}
            >
              {option.label}
              <span className="ml-1.5 tabular-nums opacity-60">{option.count}</span>
            </button>
          )
        })}
      </div>

      {(groupBy === 'status'
        ? GROUPS
        : [...new Set(projects.map((p) => p.year))]
            .sort((a, b) => Number(b) - Number(a))
            .map((year) => ({
              id: year,
              label: year,
              note: YEAR_NOTES[year] ?? '',
            }))
      ).map((group) => {
        const inGroup = visible.filter(
          (p) => (groupBy === 'status' ? p.status : p.year) === group.id
        )
        if (inGroup.length === 0) return null

        return (
          <section key={group.id} className="mt-12" aria-labelledby={`group-${group.id}`}>
            <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-rule pb-2.5">
              <h2 id={`group-${group.id}`} className="display text-2xl">
                {group.label}
              </h2>
              <span className="label tnum text-accent">{inGroup.length}</span>
              <p className="text-fine text-muted">{group.note}</p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {inGroup.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        )
      })}

      {visible.length === 0 && (
        <p className="mt-6 border border-rule bg-raised p-6 text-body text-muted">
          Nothing in that kind. Try another one.
        </p>
      )}
    </>
  )
}
