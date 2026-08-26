import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import type { ReactElement } from 'react'
import { ogText } from './og-text'
import { site } from './site'

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = 'image/png'

const PAPER = '#f7f6f2'
const RAISED = '#fffefb'
const INK = '#14150f'
const MUTED = '#55564d'
const FAINT = '#8b8c82'
const RULE = '#dedcd2'
const ACCENT = '#0f8a4f'

const fontPath = (file: string) =>
  path.join(process.cwd(), 'src', 'assets', 'fonts', file)

async function fonts() {
  const [regular, bold] = await Promise.all([
    readFile(fontPath('JetBrainsMono-Regular.ttf')),
    readFile(fontPath('JetBrainsMono-Bold.ttf')),
  ])
  return [
    { name: 'Mono', data: regular, weight: 400 as const, style: 'normal' as const },
    { name: 'Mono', data: bold, weight: 700 as const, style: 'normal' as const },
  ]
}

/**
 * The sync stores icons as webp — small, and every browser reads them. Satori's
 * image decoder does not, and renders an empty box instead of failing loudly.
 * mzstatic serves whichever format the trailing size token asks for, so ask for
 * png here and leave the on-page icons as webp.
 */
const pngIcon = (url: string) => url.replace(/\.webp$/, '.png')

/**
 * Status dots are drawn, not typed. JetBrains Mono has no glyph for `◐`, and a
 * missing glyph makes satori reach for a font over the network mid-build.
 */
const STATUS_STYLE: Record<string, { color: string; fill: boolean }> = {
  shipped: { color: ACCENT, fill: true },
  building: { color: '#a8631a', fill: false },
  archived: { color: FAINT, fill: false },
}

/**
 * JetBrains Mono is monospaced, so line breaks can be computed rather than
 * guessed: every glyph advances exactly 0.6em. That matters because the card is
 * a fixed 630px — a two-line title next to a long tagline used to run straight
 * through the footer rule, and a character-count threshold missed it (the title
 * that broke it was 25 characters, under the old limit of 26).
 */
const ADVANCE = 0.6

/** Greedy word wrap, returning the lines the renderer will actually produce. */
function wrap(text: string, fontSize: number, width: number): string[] {
  const perLine = Math.max(1, Math.floor(width / (fontSize * ADVANCE)))
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word
    if (next.length <= perLine) line = next
    else {
      if (line) lines.push(line)
      line = word
    }
  }
  if (line) lines.push(line)
  return lines
}

/** Cut to at most `max` lines, marking the cut so it does not read as the end. */
function clamp(text: string, fontSize: number, width: number, max: number) {
  const lines = wrap(text, fontSize, width)
  if (lines.length <= max) return text
  return lines.slice(0, max).join(' ').replace(/[\s,;:—-]+$/, '') + '…'
}

export type OgCard = {
  /** The command echoed in the prompt line, e.g. `cat about.md`. */
  command: string
  title: string
  subtitle: string
  status?: string
  kind?: string
  year?: string
  stack?: string[]
  icon?: string
}

/** The site's card, rendered as an image. Same tokens as the CSS. */
export async function renderOg(card: OgCard): Promise<ImageResponse> {
  return new ImageResponse(
    frame({
      ...card,
      title: ogText(card.title),
      subtitle: ogText(card.subtitle),
    }),
    {
      ...OG_SIZE,
      fonts: await fonts(),
    }
  )
}

function frame({
  command,
  title,
  subtitle,
  status,
  kind,
  year,
  stack,
  icon,
}: OgCard): ReactElement {
  const dot = status ? STATUS_STYLE[status] : undefined

  // 960px of text column, less the icon when there is one.
  const titleWidth = icon ? 960 - 120 : 960
  const titleSize = wrap(title, 76, titleWidth).length > 1 ? 60 : 76
  const titleLines = wrap(title, titleSize, titleWidth).length
  // The card is 630px tall and the footer is fixed, so every title line the
  // subtitle has to share with costs it one of its own.
  const subtitle_ = clamp(subtitle, 29, 960, titleLines >= 2 ? 2 : 4)

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: PAPER,
        fontFamily: 'Mono',
        padding: 56,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          background: RAISED,
          border: `1px solid ${RULE}`,
          padding: '44px 52px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 24, color: FAINT }}>
          <span>{site.handle}</span>
          <span style={{ margin: '0 12px' }}>~ %</span>
          <span style={{ color: INK }}>{command}</span>
          <span style={{ color: ACCENT, marginLeft: 10 }}>▋</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', marginTop: 46, gap: 24 }}>
          {icon ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={pngIcon(icon)}
              alt=""
              width={96}
              height={96}
              style={{ borderRadius: 21, border: `1px solid ${RULE}` }}
            />
          ) : null}
          <div
            style={{
              display: 'flex',
              fontSize: titleSize,
              fontWeight: 700,
              color: INK,
              lineHeight: 1.05,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 26,
            fontSize: 29,
            color: MUTED,
            lineHeight: 1.45,
            maxWidth: 960,
          }}
        >
          {subtitle_}
        </div>

        <div style={{ display: 'flex', flex: 1 }} />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            borderTop: `1px solid ${RULE}`,
            paddingTop: 24,
            fontSize: 21,
            color: FAINT,
          }}
        >
          {dot ? (
            <div
              style={{ display: 'flex', alignItems: 'center', color: dot.color, gap: 10 }}
            >
              <div
                style={{
                  width: 13,
                  height: 13,
                  borderRadius: 13,
                  border: `2.5px solid ${dot.color}`,
                  background: dot.fill ? dot.color : 'transparent',
                }}
              />
              <span style={{ letterSpacing: 2 }}>{status?.toUpperCase()}</span>
            </div>
          ) : null}
          {kind ? <span>{kind}</span> : null}
          {year ? <span>{year}</span> : null}

          <div style={{ display: 'flex', marginLeft: 'auto', gap: 10 }}>
            {(stack ?? []).slice(0, 4).map((s) => (
              <div
                key={s}
                style={{
                  display: 'flex',
                  border: `1px solid ${RULE}`,
                  padding: '5px 12px',
                  color: MUTED,
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
