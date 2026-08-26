import Link from 'next/link'
import type { Shelf as ShelfData } from '@/lib/showcase'
import { Tile } from './tile'

/**
 * A row of work that runs off the edge of the screen. The overflow is the
 * message: there is more here than fits, and the count in the header says
 * exactly how much more.
 */
export function Shelf({ shelf }: { shelf: ShelfData }) {
  return (
    <section aria-labelledby={`shelf-${shelf.id}`}>
      <div className="mb-3.5 flex flex-wrap items-baseline gap-x-4 gap-y-1 px-[var(--edge)]">
        <h2 id={`shelf-${shelf.id}`} className="display text-2xl sm:text-3xl">
          {shelf.label}
        </h2>
        <p className="text-sm text-faint">{shelf.note}</p>
        <Link
          href={shelf.href}
          className="label ml-auto text-muted transition-colors hover:text-accent"
        >
          See all {shelf.tiles.length} →
        </Link>
      </div>

      <ul className="rail px-[var(--edge)] pb-1">
        {shelf.tiles.map((tile) => (
          <li key={tile.slug} className="w-[46vw] max-w-[220px] sm:w-[220px]">
            <Tile tile={tile} />
          </li>
        ))}
      </ul>
    </section>
  )
}
