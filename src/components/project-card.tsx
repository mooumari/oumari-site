import type { Tile as TileData } from '@/lib/showcase'
import { Tile } from './tile'

/**
 * A project in a list view. The tile already carries the title, the kind and
 * the year on the artwork itself, so repeating them underneath in three sizes
 * of grey was three chances to truncate and no new information.
 */
export function ProjectCard({ project }: { project: TileData }) {
  return <Tile tile={project} />
}
