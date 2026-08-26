'use client'

import { useEffect, useMemo, useState } from 'react'
import type { Tile as TileData } from '@/lib/showcase'
import { Tile } from './tile'
import { useReducedMotion } from './motion'

const SIDE_FADE = 'linear-gradient(to right, transparent, #000 9%, #000 91%, transparent)'

const CONCURRENT = 6
const ROTATE_MS = 5200

/**
 * A wall of work behind the introduction. Only a handful of clips run at any
 * moment and which handful keeps changing, so the screen stays in motion
 * without downloading thirty videos to prove it.
 */
export function Mosaic({
  tiles,
  children,
}: {
  tiles: TileData[]
  children: React.ReactNode
}) {
  const reduced = useReducedMotion()

  // Only real artwork belongs on the wall. A project with nothing to show
  // renders as a type-set placeholder, which in a mosaic reads as a hole.
  const shown = useMemo(() => tiles.filter((t) => t.media.kind !== 'mark'), [tiles])

  // Split into columns up front so the brick offset is stable across renders.
  const columns = useMemo(() => {
    const count = 8
    const cols: TileData[][] = Array.from({ length: count }, () => [])
    shown.forEach((tile, i) => cols[i % count].push(tile))
    return cols
  }, [shown])

  const playable = useMemo(
    () => shown.filter((t) => t.media.kind === 'video').map((t) => t.slug),
    [shown]
  )

  const [offset, setOffset] = useState(0)

  useEffect(() => {
    if (reduced || playable.length <= CONCURRENT) return
    const timer = setInterval(() => setOffset((o) => o + CONCURRENT), ROTATE_MS)
    return () => clearInterval(timer)
  }, [reduced, playable.length])

  const live = useMemo(() => {
    const set = new Set<string>()
    for (let i = 0; i < Math.min(CONCURRENT, playable.length); i++) {
      set.add(playable[(offset + i) % playable.length])
    }
    return set
  }, [offset, playable])

  return (
    <section className="relative isolate min-h-[calc(100svh-3.5rem)] overflow-hidden bg-sunken">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 bottom-0 flex justify-center gap-2 px-2"
        // The columns are offset from each other to break the grid, which
        // would otherwise leave a stepped gap along each edge. Starting them
        // above the frame hides that, and the mask dissolves the other three
        // sides so the wall reads as continuing rather than as cropped.
        // The vertical stop has to reach transparent well before the element
        // ends, or the wall is guillotined mid-tile at the section edge —
        // which reads as a broken image, not as a boundary.
        style={{
          maskImage: `${SIDE_FADE}, linear-gradient(to bottom, #000 38%, transparent 94%)`,
          maskComposite: 'intersect',
          WebkitMaskImage: `${SIDE_FADE}, linear-gradient(to bottom, #000 38%, transparent 94%)`,
          WebkitMaskComposite: 'source-in',
        }}
      >
        {columns.map((column, c) => (
          <div
            key={c}
            className={`flex w-[calc(50vw-1rem)] shrink-0 flex-col gap-2 sm:w-[210px] ${
              c % 2 ? '-translate-y-12' : 'translate-y-0'
            } ${c > 1 ? 'hidden sm:flex' : ''} ${c > 3 ? 'hidden lg:flex' : ''} ${
              c > 5 ? 'hidden xl:flex' : ''
            }`}
          >
            {column.map((tile) => (
              <div key={tile.slug} className="pointer-events-auto">
                <Tile tile={tile} playing={live.has(tile.slug)} bare />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* The wall is the background; this keeps the introduction readable over
          whatever colour happens to be playing behind it. */}
      <div className="pointer-events-none absolute inset-0 bg-paper/25" />

      {/* The wall settles into the page rather than stopping at a line, so the
          shelves below read as the same surface continuing. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-b from-paper/0 to-paper" />

      <div className="relative z-10 flex min-h-[calc(100svh-3.5rem)] items-center justify-center px-5 py-20">
        <div className="pointer-events-auto w-full max-w-xl rounded-2xl bg-paper p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] ring-1 ring-rule sm:p-10">
          {children}
        </div>
      </div>
    </section>
  )
}
