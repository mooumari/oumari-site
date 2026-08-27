import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import type { ReactElement } from 'react'
import sharp from 'sharp'
import { ogText } from './og-text'
import { site } from './site'

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = 'image/png'

/* The dark tokens from globals.css. The card has to look like the page it
   links to, and the page a visitor lands on is dark. */
const PAPER = '#0b0d0b'
const SUNKEN = '#070806'
const INK = '#dfe6d8'
const MUTED = '#8e9a86'
const FAINT = '#5d685a'
const RULE = '#23281f'
const ACCENT = '#35e08a'

/** The artwork panel occupies the right edge of the card, full bleed. */
const ART_W = 400
const TEXT_W = OG_SIZE.width - ART_W - 112

const fontPath = (file: string) =>
  path.join(process.cwd(), 'src', 'assets', 'fonts', file)

/**
 * The same three faces as the site: Bricolage for the claim, Inter Tight for
 * the sentence, JetBrains for anything that is data. The card used to be set
 * entirely in mono, which made it look like a different site than the one it
 * links to.
 */
async function fonts() {
  const [display, sans, mono, monoBold] = await Promise.all([
    readFile(fontPath('BricolageGrotesque-ExtraBold.ttf')),
    readFile(fontPath('InterTight-Regular.ttf')),
    readFile(fontPath('JetBrainsMono-Regular.ttf')),
    readFile(fontPath('JetBrainsMono-Bold.ttf')),
  ])
  return [
    { name: 'Display', data: display, weight: 800 as const, style: 'normal' as const },
    { name: 'Sans', data: sans, weight: 400 as const, style: 'normal' as const },
    { name: 'Mono', data: mono, weight: 400 as const, style: 'normal' as const },
    { name: 'Mono', data: monoBold, weight: 700 as const, style: 'normal' as const },
  ]
}

/**
 * The sync stores icons and clip posters as webp — small, and every browser
 * reads them. Satori's image decoder does not, and renders an empty box rather
 * than failing loudly. mzstatic serves whichever format the trailing size token
 * asks for, so remote artwork is simply re-requested as png; local artwork is
 * decoded here and handed over as a data URI, cropped to the panel so a tall
 * phone screenshot does not arrive as a 900×1950 payload.
 */
async function artwork(src: string | undefined): Promise<string | undefined> {
  if (!src) return undefined
  if (src.startsWith('http')) return src.replace(/\.webp(\?.*)?$/, '.png')

  try {
    const buf = await readFile(path.join(process.cwd(), 'public', src.replace(/^\//, '')))
    const png = await sharp(buf)
      .resize(ART_W, OG_SIZE.height, { fit: 'cover', position: 'top' })
      .png({ quality: 80 })
      .toBuffer()
    return `data:image/png;base64,${png.toString('base64')}`
  } catch {
    // A missing file must not fail a build; the card just runs without art.
    return undefined
  }
}

/**
 * The homepage card has no single project to show, so it shows six of them —
 * the wall, at card scale. Built here with sharp rather than in satori, which
 * has no compositing of its own.
 */
async function montage(sources: string[]): Promise<string | undefined> {
  const cell = { w: ART_W / 2, h: OG_SIZE.height / 3 }
  try {
    const tiles = await Promise.all(
      sources.slice(0, 6).map(async (src, i) =>
        readFile(path.join(process.cwd(), 'public', src.replace(/^\//, '')))
          .then((buf) =>
            sharp(buf).resize(Math.round(cell.w), Math.round(cell.h), { fit: 'cover' }).toBuffer()
          )
          .then((input) => ({
            input,
            left: Math.round((i % 2) * cell.w),
            top: Math.round(Math.floor(i / 2) * cell.h),
          }))
      )
    )
    const png = await sharp({
      create: {
        width: ART_W,
        height: OG_SIZE.height,
        channels: 3,
        background: SUNKEN,
      },
    })
      .composite(tiles)
      .png()
      .toBuffer()
    return `data:image/png;base64,${png.toString('base64')}`
  } catch {
    return undefined
  }
}

/** Status is drawn rather than typed — no font here has a glyph for `◐`. */
const STATUS_STYLE: Record<string, { color: string; fill: boolean }> = {
  shipped: { color: ACCENT, fill: true },
  building: { color: '#d9a441', fill: false },
  delisted: { color: MUTED, fill: false },
  archived: { color: FAINT, fill: false },
}

/**
 * Satori gives no text metrics back, so line breaks are estimated from the
 * average advance of each face. The card is a fixed 630px and the footer is
 * pinned to the bottom, so a title that wraps one line further than expected
 * would run straight through it.
 */
function wrap(text: string, fontSize: number, width: number, advance: number): string[] {
  const perLine = Math.max(1, Math.floor(width / (fontSize * advance)))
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
function clamp(text: string, fontSize: number, width: number, advance: number, max: number) {
  const lines = wrap(text, fontSize, width, advance)
  if (lines.length <= max) return text
  return lines.slice(0, max).join(' ').replace(/[\s,;:—-]+$/, '') + '…'
}

export type OgCard = {
  /** The small line above the title. Real data — a count, a place, a date. */
  eyebrow: string
  title: string
  subtitle: string
  status?: string
  kind?: string
  year?: string
  stack?: string[]
  icon?: string
  /** Artwork for the right-hand panel: a local path or a remote URL. */
  art?: string
  /** Six local paths, tiled into the panel. Used where no single work fits. */
  artGrid?: string[]
}

/** The site's card, rendered as an image. Same tokens as the CSS. */
export async function renderOg(card: OgCard): Promise<ImageResponse> {
  const art = card.artGrid ? await montage(card.artGrid) : await artwork(card.art)
  return new ImageResponse(
    frame({
      ...card,
      art,
      title: ogText(card.title),
      subtitle: ogText(card.subtitle),
    }),
    { ...OG_SIZE, fonts: await fonts() }
  )
}

function frame({
  eyebrow,
  title,
  subtitle,
  status,
  stack,
  icon,
  art,
}: OgCard): ReactElement {
  const dot = status ? STATUS_STYLE[status] : undefined
  const width = art ? TEXT_W : TEXT_W + ART_W - 40

  // Display type is set tight, so it fits more characters per line than the
  // mono it replaced. Three steps, chosen by how the title actually breaks.
  const titleSize = wrap(title, 78, width, 0.52).length > 1 ? 62 : 78
  const titleLines = wrap(title, titleSize, width, 0.52).length
  const subtitle_ = clamp(subtitle, 27, width, 0.5, titleLines >= 3 ? 3 : 4)

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: PAPER,
        fontFamily: 'Sans',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          padding: '56px 0 52px 56px',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontFamily: 'Mono',
            fontSize: 21,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: ACCENT,
          }}
        >
          {eyebrow}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', marginTop: 34, gap: 22 }}>
          {icon && !art ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={icon.replace(/\.webp$/, '.png')}
              alt=""
              width={92}
              height={92}
              style={{ borderRadius: 20, border: `1px solid ${RULE}` }}
            />
          ) : null}
          <div
            style={{
              display: 'flex',
              fontFamily: 'Display',
              fontWeight: 800,
              fontSize: titleSize,
              letterSpacing: -titleSize * 0.035,
              color: INK,
              lineHeight: 1.0,
              maxWidth: width,
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 24,
            fontSize: 27,
            color: MUTED,
            lineHeight: 1.45,
            maxWidth: width,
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
            fontFamily: 'Mono',
            fontSize: 20,
            color: FAINT,
            maxWidth: width,
          }}
        >
          {dot ? (
            <div style={{ display: 'flex', alignItems: 'center', color: dot.color, gap: 10 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 12,
                  border: `2.5px solid ${dot.color}`,
                  background: dot.fill ? dot.color : 'transparent',
                }}
              />
              <span style={{ letterSpacing: 2 }}>{status?.toUpperCase()}</span>
            </div>
          ) : (
            <span style={{ letterSpacing: 2 }}>{site.location.toUpperCase()}</span>
          )}
          <div style={{ display: 'flex', marginLeft: 'auto', paddingRight: 24, color: MUTED }}>
            {(stack ?? []).slice(0, 3).join('  ·  ')}
          </div>
        </div>
      </div>

      {art ? (
        // The card shows the work. Everything else on it is a caption.
        <div style={{ display: 'flex', width: ART_W, height: '100%', background: SUNKEN }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={art}
            alt=""
            width={ART_W}
            height={OG_SIZE.height}
            style={{ width: ART_W, height: OG_SIZE.height, objectFit: 'cover' }}
          />
        </div>
      ) : null}
    </div>
  )
}
