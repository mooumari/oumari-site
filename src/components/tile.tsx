'use client'

import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import type { Tile as TileData } from '@/lib/showcase'
import { useNearViewport, useReducedMotion } from './motion'

/**
 * One piece of work, shown rather than described. Always 4:5 — the shape the
 * gameplay clips were exported at — so a rail of mixed sources reads as one
 * grid instead of a ransom note.
 */
export function Tile({
  tile,
  playing = 'auto',
  className = '',
  eager = false,
  bare = false,
}: {
  tile: TileData
  /**
   * `auto` plays whenever the tile is on screen. The mosaic passes an explicit
   * boolean instead, because thirty clips playing at once is a bandwidth bill,
   * not a design.
   */
  playing?: boolean | 'auto'
  className?: string
  eager?: boolean
  /** Drop the caption. The mosaic is a backdrop, not a list of names. */
  bare?: boolean
}) {
  const [ref, near] = useNearViewport<HTMLAnchorElement>()
  const reduced = useReducedMotion()

  const wantsVideo = tile.media.kind === 'video' && !reduced
  const shouldPlay = wantsVideo && near && (playing === 'auto' || playing)

  const style = tile.hue
    ? ({ '--th': tile.hue.h, '--ts': tile.hue.s } as CSSProperties)
    : undefined

  return (
    <Link
      ref={ref}
      href={tile.href}
      style={style}
      className={`group relative block aspect-[4/5] overflow-hidden rounded-lg bg-sunken ring-1 ring-rule transition-[box-shadow,transform] duration-300 hover:ring-2 hover:ring-tint focus-visible:ring-2 focus-visible:ring-tint ${className}`}
    >
      <Media tile={tile} play={shouldPlay} near={near} eager={eager} />

      {/* Scrim only under the caption — a full-tile wash would mute the art. */}
      {!bare && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-3 pt-14 pb-2.5">
          <p className="display truncate text-[0.95rem] leading-tight text-white">
            {tile.title}
          </p>
          <p className="label mt-1 truncate text-white/60">
            {tile.kind} · {tile.year}
          </p>
        </div>
      )}
    </Link>
  )
}

function Media({
  tile,
  play,
  near,
  eager,
}: {
  tile: TileData
  play: boolean
  near: boolean
  eager: boolean
}) {
  const zoom =
    'h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]'

  if (tile.media.kind === 'mark') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[color-mix(in_srgb,var(--tint)_16%,var(--sunken))] p-4">
        <span className="display text-center text-xl text-tint">{tile.title}</span>
      </div>
    )
  }

  if (tile.media.kind === 'video') {
    const { src, poster } = tile.media
    return (
      <>
        <Image
          src={poster}
          alt=""
          fill
          sizes="(max-width: 640px) 45vw, 260px"
          className={zoom}
          priority={eager}
          unoptimized
        />
        {/* The <video> mounts only once the tile is near the viewport, so its
            src is never requested for work the visitor has not scrolled to. */}
        {near && (
          <video
            key={src}
            src={play ? src : undefined}
            poster={poster}
            aria-hidden
            tabIndex={-1}
            muted
            loop
            playsInline
            autoPlay
            preload="none"
            className={`absolute inset-0 ${zoom} ${play ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
          />
        )}
      </>
    )
  }

  return (
    <Image
      src={tile.media.src}
      alt=""
      fill
      sizes="(max-width: 640px) 45vw, 260px"
      className={zoom}
      priority={eager}
      unoptimized
    />
  )
}
