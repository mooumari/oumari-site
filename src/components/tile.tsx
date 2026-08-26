'use client'

import Image from 'next/image'
import Link from 'next/link'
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

  const isMark = tile.media.kind === 'mark'
  const wantsVideo = tile.media.kind === 'video' && !reduced
  const shouldPlay = wantsVideo && near && (playing === 'auto' || playing)

  return (
    <Link
      ref={ref}
      href={tile.href}
      className={`group relative block aspect-[4/5] overflow-hidden rounded-lg bg-sunken ring-1 ring-rule transition-[box-shadow,transform] duration-300 hover:ring-2 hover:ring-accent focus-visible:ring-2 focus-visible:ring-accent ${className}`}
    >
      <Media tile={tile} play={shouldPlay} eager={eager} />

      {/* Scrim only under the caption — a full-tile wash would mute the art.
          On the wall the caption waits for a hover, so thirty names do not
          compete with the introduction sitting on top of them. */}
      {!isMark && (
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-3 pt-14 pb-2.5 ${
            bare
              ? 'opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100'
              : ''
          }`}
        >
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

function Media({ tile, play, eager }: { tile: TileData; play: boolean; eager: boolean }) {
  const zoom =
    'h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]'

  if (tile.media.kind === 'mark') {
    // No artwork exists for this project yet, so the tile is set in type. It
    // names what the thing is built out of rather than sitting empty, and the
    // hairline keeps it looking composed instead of unfinished.
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[color-mix(in_srgb,var(--accent)_10%,var(--sunken))] p-4">
        <span className="label text-accent/70">
          {tile.kind} · {tile.year}
        </span>
        <span className="display text-xl text-accent">{tile.title}</span>
        <span className="label truncate border-t border-accent/20 pt-2.5 text-accent/60">
          {tile.stack.slice(0, 3).join(' · ') || 'No artwork yet'}
        </span>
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
        {/* The <video> exists only while this tile is one of the few chosen to
            play. Everything else is the poster above, so scrolling past thirty
            clips costs thirty small images rather than thirty videos — and
            reduced motion mounts none of them at all. */}
        {play && (
          <video
            key={src}
            src={src}
            poster={poster}
            aria-hidden
            tabIndex={-1}
            muted
            loop
            playsInline
            autoPlay
            preload="none"
            className={`absolute inset-0 ${zoom}`}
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
