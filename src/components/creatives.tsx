'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import {
  type ArchiveCreative,
  archivePoster,
  archiveVideo,
  cutLabel,
  fmtInt,
  fmtUsd,
  isProven,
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
        className="m-auto max-h-[94dvh] w-[min(56rem,94vw)] overflow-auto rounded-xl border border-rule bg-raised p-0 text-ink backdrop:bg-black/75"
      >
        {current ? (
          <div className="grid gap-5 p-4 sm:grid-cols-[minmax(0,22rem)_1fr] sm:p-5">
            <video
              key={current.id}
              src={archiveVideo(current)}
              poster={archivePoster(current)}
              controls
              autoPlay
              playsInline
              className="aspect-[4/5] max-h-[70dvh] w-full rounded-lg bg-black object-contain"
            />
            <div className="flex min-w-0 flex-col">
              <div className="flex items-start gap-3">
                <div className="min-w-0">
                  <p className="label text-accent">{current.game}</p>
                  <h3 className="display mt-2 text-2xl">{cutLabel(current)}</h3>
                  <p className="mt-1.5 truncate text-fine text-faint">{current.name}</p>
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
              <Metrics c={current} />
              {!isProven(current) && current.ipm != null ? (
                <p className="mt-3 text-fine leading-relaxed text-warn">
                  Under $40 of spend or 40 installs: too little traffic for this IPM to mean much.
                </p>
              ) : null}
              <p className="mt-4 text-fine leading-relaxed text-faint">
                {current.year ? `Tested ${current.year}` : 'Tested'}
                {current.tests > 1 ? ` across ${current.tests} campaigns` : ''} · {Math.round(current.seconds)}s ·
                800×1000 feed format
              </p>
              {state && state.list.length > 1 ? (
                <div className="mt-auto flex items-center gap-2 pt-6">
                  <button type="button" onClick={() => step(-1)} className={navButton}>
                    ← Prev
                  </button>
                  <button type="button" onClick={() => step(1)} className={navButton}>
                    Next →
                  </button>
                  <span className="ml-auto tnum text-micro text-faint">
                    {state.index + 1} / {state.list.length}
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </ViewerContext.Provider>
  )
}

const navButton =
  'rounded-full px-3.5 py-1.5 text-fine text-ink ring-1 ring-rule transition-colors hover:ring-ink'

function Metrics({ c }: { c: ArchiveCreative }) {
  const cells: [string, string, string][] = [
    ['IPM', c.ipm == null ? '—' : String(Math.round(c.ipm)), 'installs per 1,000 impressions'],
    ['CPI', fmtUsd(c.cpi), 'cost per install'],
    ['Installs', fmtInt(c.installs), 'paid, from this video'],
    ['Spend', fmtUsd(c.spend, 0), 'test budget behind it'],
  ]
  if (c.ctr != null) cells.push(['CTR', `${c.ctr}%`, 'click-through rate'])
  return (
    <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-rule bg-rule">
      {cells.map(([k, v, hint]) => (
        <div key={k} className="bg-raised px-3.5 py-3">
          <dt className="label text-faint">{k}</dt>
          <dd className="tnum mt-1 text-xl text-ink">{v}</dd>
          <dd className="text-micro text-faint">{hint}</dd>
        </div>
      ))}
    </dl>
  )
}

/* ── Cards ──────────────────────────────────────────────────────────────── */

export function CreativeGrid({
  items,
  rank = false,
  initial,
  dense = false,
  metrics = true,
}: {
  items: ArchiveCreative[]
  rank?: boolean
  /** Show this many, with a button for the rest. */
  initial?: number
  dense?: boolean
  /** Numbers on the card. Off where the shelf is chosen by eye; the player still shows them. */
  metrics?: boolean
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
                {metrics ? (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-2.5 pt-8 pb-2 text-white">
                  {c.ipm != null && !isProven(c) ? (
                    <p className="tnum flex items-baseline gap-1.5 opacity-75">
                      <span className="text-fine">{Math.round(c.ipm)}</span>
                      <span className="text-micro tracking-[0.12em]">IPM · low spend</span>
                    </p>
                  ) : c.ipm != null ? (
                    <p className="tnum flex items-baseline gap-1.5">
                      <span className={dense ? 'text-base font-semibold' : 'text-2xl font-semibold'}>
                        {Math.round(c.ipm)}
                      </span>
                      <span className="text-micro tracking-[0.12em] opacity-80">IPM</span>
                      {!dense && c.cpi != null ? (
                        <span className="ml-auto text-micro opacity-80">{fmtUsd(c.cpi)} CPI</span>
                      ) : null}
                    </p>
                  ) : (
                    <p className="text-micro opacity-70">no IPM reported</p>
                  )}
                </div>
                ) : null}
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
