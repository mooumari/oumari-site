import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import type { ReactElement } from 'react'
import { ogText } from './og-text'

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
          <span>mo@oumari</span>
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
              fontSize: title.length > 26 ? 60 : 76,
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
          {subtitle}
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
