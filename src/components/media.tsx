'use client'

import Image from 'next/image'
import { useSyncExternalStore } from 'react'

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

function subscribeMotion(onChange: () => void) {
  const mql = window.matchMedia(REDUCED_QUERY)
  mql.addEventListener('change', onChange)
  return () => mql.removeEventListener('change', onChange)
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  )
}

/**
 * Demo video. Short clips loop silently on their own; anything with a `poster`
 * is treated as long-form — it waits behind a still and real controls, so a
 * multi-megabyte reel never downloads unasked. Reduced-motion never autoplays.
 */
export function DemoVideo({
  src,
  alt,
  poster,
}: {
  src: string
  alt: string
  poster?: string
}) {
  const reduced = useReducedMotion()
  const autoplay = !reduced && !poster

  return (
    <video
      src={src}
      poster={poster}
      aria-label={alt}
      className="w-full bg-paper"
      autoPlay={autoplay}
      loop={autoplay}
      muted
      playsInline
      controls={!autoplay}
      preload={poster ? 'none' : 'metadata'}
    />
  )
}

/**
 * The clip a project page leads with: the same silent loop it shipped with in
 * the store listing, no controls, nothing to press. Under reduced motion the
 * poster stands in and no video is requested at all.
 */
export function HeroClip({
  src,
  poster,
  alt,
}: {
  src: string
  poster: string
  alt: string
}) {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <Image src={poster} alt={alt} width={540} height={676} className="w-full" unoptimized />
    )
  }

  return (
    <video
      src={src}
      poster={poster}
      aria-label={alt}
      className="w-full"
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
    />
  )
}

export type MediaItem = {
  src: string
  alt: string
  /** A still shown before playback — marks a clip as long-form, not a loop. */
  poster?: string
  /** `hero` spans the full grid width; everything else takes one column. */
  shape?: 'hero'
}

const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src)

/** Horizontal snap strip — the right shape for a run of tall phone screenshots. */
export function PhoneStrip({ items }: { items: MediaItem[] }) {
  return (
    <div
      className="-mx-5 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8"
      // Fade the trailing edge so a partly-visible tile reads as "more this way".
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0, black 1.25rem, black calc(100% - 3rem), transparent 100%)',
      }}
    >
      <ul className="flex gap-2.5" style={{ scrollSnapType: 'x mandatory' }}>
        {items.map((item) => (
          <li
            key={item.src}
            className="w-[168px] shrink-0 sm:w-[196px]"
            style={{ scrollSnapAlign: 'start' }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={900}
              height={1950}
              className="w-full border border-rule bg-raised"
              unoptimized
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Mixed image/video grid for wide assets — demo reels, desktop UI. */
export function MediaGrid({ items }: { items: MediaItem[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.src}
          className={`border border-rule bg-raised ${
            item.shape === 'hero' ? 'sm:col-span-2' : ''
          }`}
        >
          {isVideo(item.src) ? (
            <DemoVideo src={item.src} alt={item.alt} poster={item.poster} />
          ) : (
            <Image
              src={item.src}
              alt={item.alt}
              width={1600}
              height={1000}
              className="w-full"
              unoptimized
            />
          )}
          <p className="border-t border-rule px-3 py-2 text-micro text-faint">
            {item.alt}
          </p>
        </li>
      ))}
    </ul>
  )
}
