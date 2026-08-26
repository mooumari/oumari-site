import { IconWall } from './icon-wall'
import { Shelf } from './shelf'
import { getIconWall, getShelves } from '@/lib/showcase'

/** Everything below the hero, shared by both homepage structures. */
export async function ShowcaseSections() {
  const [shelves, icons] = await Promise.all([getShelves(), getIconWall()])

  return (
    <div
      id="work"
      className="w-full space-y-16 py-16 sm:py-20"
      style={{ ['--edge' as string]: 'max(1.25rem, calc((100% - 72rem) / 2))' }}
    >
      {shelves.map((shelf) => (
        <Shelf key={shelf.id} shelf={shelf} />
      ))}
      <IconWall icons={icons} />
    </div>
  )
}
