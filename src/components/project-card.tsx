import Link from 'next/link'
import type { Tile as TileData } from '@/lib/showcase'
import { Tile } from './tile'
import { StatusDot } from './ui'

/**
 * A project in a list view: the artwork first, then just enough words to say
 * what it is. The tile carries its own title, so the text below leads with the
 * sentence rather than repeating the name.
 */
export function ProjectCard({ project }: { project: TileData }) {
  return (
    <div className="group/card">
      <Tile tile={project} />
      <Link href={project.href} className="mt-3 block">
        <p className="line-clamp-2 text-[0.875rem] leading-relaxed text-muted transition-colors group-hover/card:text-ink">
          {project.tagline}
        </p>
      </Link>
      <div className="mt-2.5 flex items-center gap-x-3 overflow-hidden">
        <StatusDot status={project.status} />
        <span className="label shrink-0 text-faint">{project.year}</span>
        <span className="label ml-auto truncate text-faint">
          {project.stack.slice(0, 2).join(" · ")}
        </span>
      </div>
    </div>
  )
}
