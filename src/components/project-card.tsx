import Image from 'next/image'
import Link from 'next/link'
import type { ProjectCardData } from '@/lib/project-types'
import { Chip, StatusDot } from './ui'

export function ProjectCard({
  project,
  index,
}: {
  project: ProjectCardData
  index?: number
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col border border-rule bg-raised p-4 transition-colors hover:border-accent"
    >
      {/*
        The icon lives in the title row, not beside the tagline. Body text then
        starts at the same x on every card, so a project without a store icon
        reads as "not on the App Store" rather than as a broken layout.
      */}
      <div className="flex items-center gap-2.5">
        {index !== undefined && (
          <span className="text-micro text-faint tabular-nums">
            [{String(index + 1).padStart(2, '0')}]
          </span>
        )}
        {project.icon && (
          <Image
            src={project.icon}
            alt=""
            width={22}
            height={22}
            className="size-[22px] shrink-0 rounded-[5px] border border-rule"
            unoptimized
          />
        )}
        <h3 className="text-sm font-medium transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <span className="ml-auto text-micro text-faint tabular-nums">{project.year}</span>
      </div>

      <p className="mt-2.5 flex-1 text-[0.8125rem] leading-relaxed text-muted">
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
