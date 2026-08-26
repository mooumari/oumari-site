import { IconWall } from './icon-wall'
import { Shelf } from './shelf'
import { getIconWall, getShelves } from '@/lib/showcase'

/** Everything below the hero, shared by both homepage structures. */
export async function ShowcaseSections() {
  const [shelves, icons] = await Promise.all([getShelves(), getIconWall()])

  return (
    <div id="work" className="gutters w-full space-y-16 pb-16 pt-4 sm:pb-20 sm:pt-6">
      {shelves.map((shelf) => (
        <Shelf key={shelf.id} shelf={shelf} />
      ))}
      <IconWall icons={icons} />
    </div>
  )
}
