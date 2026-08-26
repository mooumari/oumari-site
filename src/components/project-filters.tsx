'use client'

import { useMemo, useState } from 'react'
import { KINDS, STATUSES, type Kind, type Status } from '@/lib/project-types'
import type { Tile } from '@/lib/showcase'
import { ProjectCard } from './project-card'

type KindFilter = Kind | 'all'
type StatusFilter = Status | 'all'

export function ProjectFilters({ projects }: { projects: Tile[] }) {
  const [kind, setKind] = useState<KindFilter>('all')
  const [status, setStatus] = useState<StatusFilter>('all')

  const counts = useMemo(() => {
    const byKind = new Map<string, number>()
    const byStatus = new Map<string, number>()
    for (const p of projects) {
      byKind.set(p.kind, (byKind.get(p.kind) ?? 0) + 1)
      byStatus.set(p.status, (byStatus.get(p.status) ?? 0) + 1)
    }
    return { byKind, byStatus }
  }, [projects])

  const visible = projects.filter(
    (p) => (kind === 'all' || p.kind === kind) && (status === 'all' || p.status === status)
  )

  return (
    <>
      <div className="space-y-2.5 rounded-lg border border-rule bg-raised p-4">
        <FilterRow
          prompt="Kind"
          active={kind}
          onSelect={setKind}
          options={[
            { id: 'all' as const, label: 'all', count: projects.length },
            ...KINDS.map((k) => ({
              id: k.id,
              label: k.label.toLowerCase(),
              count: counts.byKind.get(k.id) ?? 0,
            })),
          ]}
        />
        <FilterRow
          prompt="Status"
          active={status}
          onSelect={setStatus}
          options={[
            { id: 'all' as const, label: 'all', count: projects.length },
            ...STATUSES.map((s) => ({
              id: s,
              label: s,
              count: counts.byStatus.get(s) ?? 0,
            })),
          ]}
        />
      </div>

      <p className="mt-4 text-micro text-faint" aria-live="polite">
        {visible.length} {visible.length === 1 ? 'project' : 'projects'}
      </p>

      {visible.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-lg border border-rule bg-raised p-6 text-sm text-muted">
          Nothing matches those filters. Try widening one.
        </p>
      )}
    </>
  )
}

function FilterRow<T extends string>({
  prompt,
  options,
  active,
  onSelect,
}: {
  prompt: string
  options: { id: T; label: string; count: number }[]
  active: T
  onSelect: (id: T) => void
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-2">
      <span className="label text-faint">{prompt}</span>
      {options.map((option) => {
        const isActive = option.id === active
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option.id)}
            aria-pressed={isActive}
            disabled={option.count === 0}
            className={`border px-2 py-0.5 text-micro transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
              isActive
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-rule text-muted hover:border-accent hover:text-accent'
            }`}
          >
            {option.label}
            <span className="ml-1.5 tabular-nums opacity-55">{option.count}</span>
          </button>
        )
      })}
    </div>
  )
}
