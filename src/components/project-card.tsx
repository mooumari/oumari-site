import Link from 'next/link'
import type { Project } from '@/lib/projects'
import { Chip, StatusDot } from './ui'

export function ProjectCard({ project, index }: { project: Project; index?: number }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col border border-rule bg-raised p-4 transition-colors hover:border-accent"
    >
      <div className="flex items-baseline gap-3">
        {index !== undefined && (
          <span className="text-micro text-faint tabular-nums">
            [{String(index + 1).padStart(2, '0')}]
          </span>
        )}
        <h3 className="text-sm font-medium transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <span className="ml-auto text-micro text-faint tabular-nums">{project.year}</span>
      </div>

      <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-muted">
        {project.tagline}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <StatusDot status={project.status} />
        <span className="text-micro text-faint">{project.kind}</span>
        <span className="ml-auto flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </span>
      </div>
    </Link>
  )
}
