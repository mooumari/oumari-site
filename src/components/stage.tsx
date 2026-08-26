'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Tile } from '@/lib/showcase'
import { useReducedMotion } from './motion'

const DWELL_MS = 8000

/**
 * The featured playlist. One clip plays at full size while the other four
 * wait as named rows — the site opens on the work moving, and the row that is
 * filling tells you it is about to change without you having to watch it.
 */
export function Stage({ tiles, lede }: { tiles: Tile[]; lede: React.ReactNode }) {
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)
  const reduced = useReducedMotion()
  const current = tiles[active]

  const advance = useCallback(() => setActive((i) => (i + 1) % tiles.length), [tiles.length])

  useEffect(() => {
    // Reduced motion gets a static stage: it advances only when asked to.
    if (reduced || held || tiles.length < 2) return
    const timer = setTimeout(advance, DWELL_MS)
    return () => clearTimeout(timer)
  }, [active, advance, held, reduced, tiles.length])

  const style = current.hue
    ? ({ '--th': current.hue.h, '--ts': current.hue.s } as CSSProperties)
    : undefined

  return (
    <section
      style={style}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:gap-14"
    >
      {/* DOM order is introduction, artwork, playlist — which is the right
          stack on a phone. On a wide screen the artwork moves into its own
          column beside both, so a clip is playing before anyone scrolls. */}
      <div className="lg:col-start-1 lg:row-start-1">{lede}</div>

      <div className="w-full lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-20">
        <StageMedia tile={current} reduced={reduced} />
      </div>

      <div className="lg:col-start-1 lg:row-start-2">
        <ul className="border-t border-rule">
          {tiles.map((tile, i) => {
            const on = i === active
            return (
              <li key={tile.slug} className="border-b border-rule">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={on}
                  className="group relative flex w-full items-baseline gap-3 py-3 text-left"
                >
                  <span
                    className={`tnum text-micro transition-colors ${on ? 'text-tint' : 'text-faint'}`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`display text-lg transition-colors sm:text-xl ${
                      on ? 'text-ink' : 'text-muted group-hover:text-ink'
                    }`}
                  >
                    {tile.title}
                  </span>
                  <span className="label ml-auto shrink-0 text-faint">{tile.kind}</span>

                  {/* The active row fills over its dwell time — a progress bar
                      that doubles as the underline of the row it belongs to. */}
                  {on && !reduced && (
                    <span
                      key={`${tile.slug}-${held}`}
                      className="absolute inset-x-0 -bottom-px h-px origin-left bg-tint"
                      style={{
                        animation: held
                          ? 'none'
                          : `stage-fill ${DWELL_MS}ms linear forwards`,
                        transform: held ? 'scaleX(1)' : undefined,
                      }}
                    />
                  )}
                  {on && reduced && (
                    <span className="absolute inset-x-0 -bottom-px h-px bg-tint" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>

        <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-muted">
          {current.tagline}
        </p>
        <Link
          href={current.href}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-tint px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-85"
        >
          Open {current.title}
          <span aria-hidden>→</span>
        </Link>
      </div>

      <style>{`@keyframes stage-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </section>
  )
}

function StageMedia({ tile, reduced }: { tile: Tile; reduced: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  /**
   * The stage holds gameplay clips shot at 4:5 next to 16:9 engine reels and
   * 9:16 App Store screenshots. A fixed frame would crop the wide ones through
   * the middle, so the frame takes the shape of its contents once they load.
   * 4:5 is the opening guess because most of the work is that shape.
   */
  const [ratio, setRatio] = useState(0.8)

  useEffect(() => {
    videoRef.current?.play().catch(() => {})
  }, [tile.slug])

  const measure = (w: number, h: number) => {
    if (w > 0 && h > 0) setRatio(Math.min(1.85, Math.max(0.6, w / h)))
  }

  const frame = 'relative w-full overflow-hidden rounded-xl bg-sunken ring-1 ring-rule'
  const shape = { aspectRatio: String(ratio) }

  if (tile.media.kind === 'video' && !reduced) {
    return (
      <div className={frame} style={shape}>
        <video
          ref={videoRef}
          key={tile.media.src}
          onLoadedMetadata={(e) =>
            measure(e.currentTarget.videoWidth, e.currentTarget.videoHeight)
          }
          src={tile.media.src}
          poster={tile.media.poster}
          aria-label={`${tile.title} gameplay`}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          className="h-full w-full object-cover"
        />
      </div>
    )
  }

  const src = tile.media.kind === 'mark' ? tile.icon : tile.media.kind === 'video' ? tile.media.poster : tile.media.src

  return (
    <div className={frame} style={shape}>
      {src ? (
        <Image
          src={src}
          alt={tile.title}
          fill
          sizes="400px"
          className="object-cover"
          priority
          unoptimized
          onLoad={(e) => measure(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
        />
      ) : (
        <div className="flex h-full items-center justify-center p-6">
          <span className="display text-2xl text-tint">{tile.title}</span>
        </div>
      )}
    </div>
  )
}
