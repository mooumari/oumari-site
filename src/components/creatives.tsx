'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import {
  type ArchiveCreative,
  archivePoster,
  archiveVideo,
  cutLabel,
} from '@/lib/creatives'

/* ── Reduced motion ─────────────────────────────────────────────────────── */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(REDUCED_QUERY)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  )
}

/* ── The newest work: loops that play while they are on screen ────────────
   Ads are judged muted in a feed, so that is how these start. Nothing is
   requested until the clip scrolls into view, and it pauses again when it
   leaves, so a page of six 1080p reels costs only what is being watched.
   Tapping one turns its sound on and every other clip's off. */

const SOUND_EVENT = 'creative:sound'

export function LoopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video || reduced) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.55 }
    )
    io.observe(video)
    return () => io.disconnect()
  }, [reduced])

  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<HTMLVideoElement>).detail !== ref.current) setMuted(true)
    }
    window.addEventListener(SOUND_EVENT, onOther)
    return () => window.removeEventListener(SOUND_EVENT, onOther)
  }, [])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    if (video.paused) video.play().catch(() => {})
    const next = !muted
    setMuted(next)
    if (!next) window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: video }))
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`${label}: ${muted ? 'turn sound on' : 'turn sound off'}`}
      className="group relative block aspect-[9/16] w-full overflow-hidden rounded-xl bg-sunken ring-1 ring-rule"
    >
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-full bg-black/55 px-2.5 py-1 text-micro text-white backdrop-blur-sm">
        {!playing ? '▶ play' : muted ? '🔇 tap for sound' : '🔊 sound on'}
      </span>
    </button>
  )
}

/* ── The archive: posters until asked, then one player in a dialog ──────── */

interface Viewer {
  open: (list: ArchiveCreative[], index: number) => void
}

const ViewerContext = createContext<Viewer | null>(null)

export function CreativeViewer({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [state, setState] = useState<{ list: ArchiveCreative[]; index: number } | null>(null)

  const open = useCallback((list: ArchiveCreative[], index: number) => {
    setState({ list, index })
    dialog.current?.showModal()
  }, [])

  const step = useCallback(
    (d: number) =>
      setState((s) => (s ? { ...s, index: (s.index + d + s.list.length) % s.list.length } : s)),
    []
  )

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    el.addEventListener('keydown', onKey)
    return () => el.removeEventListener('keydown', onKey)
  }, [step])

  const current = state ? state.list[state.index] : null

  return (
    <ViewerContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialog}
        onClose={() => setState(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
        className="m-auto max-h-[96dvh] w-[min(30rem,94vw)] overflow-auto rounded-xl border border-rule bg-raised p-0 text-ink backdrop:bg-black/80"
      >
        {current ? (
          <div className="p-3 sm:p-4">
            <video
              key={current.id}
              src={archiveVideo(current)}
              poster={archivePoster(current)}
              controls
              autoPlay
              playsInline
              className="aspect-[4/5] max-h-[72dvh] w-full rounded-lg bg-black object-contain"
            />
            <div className="mt-3.5 flex items-start gap-3 px-1">
              <div className="min-w-0">
                <p className="label text-accent">{current.game}</p>
                <p className="mt-1.5 truncate text-fine text-muted">
                  <span className="text-ink">{cutLabel(current)}</span>
                  {current.year ? ` · ${current.year}` : ''} · {Math.round(current.seconds)}s
                </p>
              </div>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="ml-auto rounded-full px-2.5 py-1 text-fine text-muted ring-1 ring-rule hover:text-ink hover:ring-ink"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            {state && state.list.length > 1 ? (
              <div className="mt-4 flex items-center gap-2 px-1 pb-1">
                <button type="button" onClick={() => step(-1)} className={navButton}>
                  ← Prev
                </button>
                <button type="button" onClick={() => step(1)} className={navButton}>
                  Next →
                </button>
                <span className="tnum ml-auto text-micro text-faint">
                  {state.index + 1} / {state.list.length}
                </span>
              </div>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </ViewerContext.Provider>
  )
}

const navButton =
  'rounded-full px-3.5 py-1.5 text-fine text-ink ring-1 ring-rule transition-colors hover:ring-ink'

/* ── Cards ──────────────────────────────────────────────────────────────── */

export function CreativeGrid({
  items,
  rank = false,
  initial,
  dense = false,
}: {
  items: ArchiveCreative[]
  rank?: boolean
  /** Show this many, with a button for the rest. */
  initial?: number
  dense?: boolean
}) {
  const viewer = useContext(ViewerContext)
  const [expanded, setExpanded] = useState(false)
  const shown = initial && !expanded ? items.slice(0, initial) : items

  return (
    <>
      <ul
        className={
          dense
            ? 'grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6'
            : 'grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4'
        }
      >
        {shown.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => viewer?.open(items, i)}
              className="group block w-full text-left"
              aria-label={`Play ${c.game}, ${cutLabel(c)}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sunken ring-1 ring-rule transition group-hover:ring-accent">
                {/* eslint-disable-next-line @next/next/no-img-element -- static poster on the media domain */}
                <img
                  src={archivePoster(c)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {rank ? (
                  <span className="tnum absolute top-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-micro text-white">
                    #{i + 1}
                  </span>
                ) : null}
                <span
                  aria-hidden
                  className="absolute top-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-black/50 text-[0.65rem] text-white opacity-0 transition-opacity group-hover:opacity-100"
                >
                  ▶
                </span>
              </div>
              {!dense ? (
                <p className="mt-2 truncate text-fine text-muted">
                  <span className="text-ink">{c.game}</span> · {cutLabel(c)}
                </p>
              ) : (
                <p className="mt-1.5 truncate text-micro text-faint">{cutLabel(c)}</p>
              )}
            </button>
          </li>
        ))}
      </ul>
      {initial && items.length > initial ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-4 rounded-full px-4 py-1.5 text-fine text-muted ring-1 ring-rule transition-colors hover:text-ink hover:ring-ink"
        >
          {expanded ? 'Show fewer' : `Show all ${items.length}`}
        </button>
      ) : null}
    </>
  )
}
