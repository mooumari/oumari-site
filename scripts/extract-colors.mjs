/**
 * Reads every project icon and records the hue it is built around, so the site
 * can borrow each project's own colour instead of applying one brand accent.
 *
 * Only hue and saturation are kept. Lightness is decided per theme in CSS —
 * a colour sampled off a bright game icon is unreadable on paper, and the same
 * colour darkened for paper disappears on the dark ground. Storing the hue and
 * letting each theme pick its own lightness keeps contrast under our control.
 *
 * Run: node scripts/extract-colors.mjs
 */
import { execFile } from 'node:child_process'
import { mkdtemp, readdir, readFile, writeFile, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'

const run = promisify(execFile)
const ROOT = process.cwd()
const GRID = 12 // sample an NxN thumbnail; big enough to catch an accent, small enough to stay cheap

/** Downscale to a tiny raw RGB bitmap. ffmpeg reads webp, png and jpeg alike. */
async function pixels(file) {
  const { stdout } = await run(
    'ffmpeg',
    ['-v', 'error', '-i', file, '-vf', `scale=${GRID}:${GRID}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
    { encoding: 'buffer', maxBuffer: 1 << 20 }
  )
  const out = []
  for (let i = 0; i + 2 < stdout.length; i += 3) out.push([stdout[i], stdout[i + 1], stdout[i + 2]])
  return out
}

function toHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return [0, 0, l]
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  const h = max === r ? ((g - b) / d + (g < b ? 6 : 0)) : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return [h * 60, s, l]
}

/**
 * The subject colour of an icon is rarely the most common one — flat
 * backgrounds dominate by area. Score on saturation instead, discarding
 * pixels too dark or too pale to carry a hue at all, then take the median
 * hue of the top scorers so one stray pixel cannot decide the colour.
 */
function dominantHue(rgbs) {
  const scored = rgbs
    .map(toHsl)
    .filter(([, s, l]) => s > 0.18 && l > 0.12 && l < 0.94)
    .sort((a, b) => b[1] * (1 - Math.abs(b[2] - 0.5)) - a[1] * (1 - Math.abs(a[2] - 0.5)))
  if (!scored.length) return null

  const top = scored.slice(0, Math.max(4, Math.round(scored.length * 0.25)))
  // Hue is circular, so average the unit vectors rather than the degrees.
  let x = 0, y = 0
  for (const [h] of top) { x += Math.cos((h * Math.PI) / 180); y += Math.sin((h * Math.PI) / 180) }
  const hue = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360
  const sat = top.reduce((n, [, s]) => n + s, 0) / top.length
  return { h: Math.round(hue), s: Math.round(Math.min(sat, 0.85) * 100) }
}

const tmp = await mkdtemp(path.join(tmpdir(), 'icon-colors-'))
const colors = {}

// Local icons: every game carries one at public/shots/<slug>/icon.webp.
const slugs = (await readdir(path.join(ROOT, 'content', 'projects')))
  .filter((f) => f.endsWith('.mdx'))
  .map((f) => f.replace(/\.mdx$/, ''))

for (const slug of slugs) {
  const local = path.join(ROOT, 'public', 'shots', slug, 'icon.webp')
  if (!existsSync(local)) continue
  const hue = dominantHue(await pixels(local))
  if (hue) colors[slug] = hue
}

// App Store icons live on mzstatic; fetch each once into the temp dir.
const store = JSON.parse(await readFile(path.join(ROOT, 'src', 'data', 'appstore.json'), 'utf8'))
const byAppId = new Map()
for (const slug of slugs) {
  const raw = await readFile(path.join(ROOT, 'content', 'projects', `${slug}.mdx`), 'utf8')
  const id = raw.match(/^appStoreId:\s*["']?(\d+)/m)?.[1]
  if (id) byAppId.set(id, slug)
}

for (const app of store.apps) {
  const slug = byAppId.get(String(app.id))
  if (!slug || colors[slug]) continue
  const file = path.join(tmp, `${slug}.png`)
  const res = await fetch(app.icon.replace(/\.webp$/, '.png'))
  if (!res.ok) { console.warn(`skip ${slug}: ${res.status}`); continue }
  await writeFile(file, Buffer.from(await res.arrayBuffer()))
  const hue = dominantHue(await pixels(file))
  if (hue) colors[slug] = hue
}

await rm(tmp, { recursive: true, force: true })

const sorted = Object.fromEntries(Object.entries(colors).sort(([a], [b]) => a.localeCompare(b)))
await writeFile(
  path.join(ROOT, 'src', 'data', 'colors.json'),
  JSON.stringify(sorted, null, 2) + '\n'
)
console.log(`wrote ${Object.keys(sorted).length} hues for ${slugs.length} projects`)
