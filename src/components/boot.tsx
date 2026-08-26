'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { site } from '@/lib/site'

/**
 * The site's one signature moment: a `whoami` that types itself out.
 *
 * Rules it obeys, because a hero animation that breaks these is a liability:
 *  - The full text is in the DOM from the first paint (SEO, no layout shift).
 *  - prefers-reduced-motion renders the finished state immediately.
 *  - Height is reserved up front, so nothing below it moves.
 */
const COMMAND = 'whoami'

const LINES = [
  { text: 'Mohammad Oumari — game & app developer, Vienna.', tone: 'ink' },
  { text: '23 apps live on the App Store.', tone: 'accent' },
  { text: 'Arabic party games, German exam prep,', tone: 'muted' },
  { text: 'and the engines underneath them.', tone: 'muted' },
] as const

const TONE: Record<(typeof LINES)[number]['tone'], string> = {
  ink: 'text-ink',
  accent: 'text-accent',
  muted: 'text-muted',
}

const TICK_MS = 90
/** Ticks of pause between the command finishing and the first line appearing. */
const PAUSE = 4
const LINES_START = COMMAND.length + PAUSE
const TICKS_PER_LINE = 2
const TOTAL = LINES_START + LINES.length * TICKS_PER_LINE

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

function subscribeMotion(onChange: () => void) {
  const mql = window.matchMedia(REDUCED_QUERY)
  mql.addEventListener('change', onChange)
  return () => mql.removeEventListener('change', onChange)
}

export function BootSequence() {
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  )

  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => {
      setStep((current) => {
        if (current >= TOTAL) {
          clearInterval(id)
          return current
        }
        return current + 1
      })
    }, TICK_MS)
    return () => clearInterval(id)
  }, [reduced])

  // Everything below is derived — there is no second source of truth.
  const finished = reduced || step >= TOTAL
  const typed = reduced ? COMMAND.length : Math.min(step, COMMAND.length)
  const revealed = reduced
    ? LINES.length
    : Math.max(0, Math.min(LINES.length, Math.floor((step - LINES_START) / TICKS_PER_LINE) + 1))

  return (
    <div className="border border-rule bg-raised p-5 sm:p-7" aria-label="Introduction">
      <p className="text-[0.8125rem] text-muted sm:text-sm">
        <span className="text-faint">{site.handle}</span>
        <span className="text-faint"> ~ % </span>
        <span className="text-ink">{COMMAND.slice(0, typed)}</span>
        {!finished && (
          <span className="animate-blink text-accent" aria-hidden>
            ▋
          </span>
        )}
      </p>

      {/* Lines are always in the DOM; only opacity changes, so nothing reflows. */}
      <div className="mt-5 space-y-1.5">
        {LINES.map((line, i) => (
          <p
            key={line.text}
            className={`text-base leading-relaxed transition-opacity duration-500 sm:text-lg ${
              TONE[line.tone]
            } ${i < revealed ? 'opacity-100' : 'opacity-0'}`}
          >
            {line.text}
          </p>
        ))}
      </div>

      <p
        className={`mt-5 text-[0.8125rem] text-faint transition-opacity duration-300 ${
          finished ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden
      >
        <span>{site.handle} ~ % </span>
        <span className="animate-blink text-accent">▋</span>
      </p>
    </div>
  )
}
