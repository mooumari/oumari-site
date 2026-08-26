/**
 * Refresh src/data/appstore.json from the public iTunes Lookup API.
 *
 * No credentials needed — everything here is public store metadata.
 * App IDs live in scripts/app-ids.json; add a line when you ship something new.
 *
 *   npm run sync:appstore
 */
import { readFile, writeFile } from 'node:fs/promises'

/**
 * mzstatic URLs end in a size token we can rewrite. The API hands back
 * 320x480bb.jpg thumbnails; 900x0w.webp is retina-sharp and still ~60 KB.
 */
const SHOT_SIZE = '900x0w.webp'
const ICON_SIZE = '512x512bb.webp'

const resize = (url, token) =>
  typeof url === 'string' ? url.replace(/\/[0-9]+x[0-9]+[a-z]{0,2}\.(jpg|png|webp)$/, `/${token}`) : url

const STOREFRONTS = ['at', 'us', 'sa', 'de']

const ids = JSON.parse(await readFile(new URL('./app-ids.json', import.meta.url), 'utf8'))

async function lookup(chunk, country) {
  const url = `https://itunes.apple.com/lookup?id=${chunk.join(',')}&country=${country}&limit=200`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${country}: ${res.status} ${res.statusText}`)
  const { results } = await res.json()
  return results
}

const found = new Map()
for (const country of STOREFRONTS) {
  const missing = ids.filter((id) => !found.has(String(id)))
  if (!missing.length) break
  for (const result of await lookup(missing, country)) {
    found.set(String(result.trackId), { ...result, storefront: country })
  }
}

const apps = ids
  .filter((id) => found.has(String(id)))
  .map((id) => {
    const a = found.get(String(id))
    return {
      id: String(a.trackId),
      name: a.trackName,
      genre: a.primaryGenreName,
      // The listing copy, in whatever language it was written in. It is the
      // only prose the store hands back, and it is what an app without a case
      // study has to say for itself.
      description: (a.description ?? '').trim(),
      icon: resize(a.artworkUrl512 ?? a.artworkUrl100, ICON_SIZE),
      url: a.trackViewUrl,
      released: (a.releaseDate ?? '').slice(0, 10),
      updated: (a.currentVersionReleaseDate ?? '').slice(0, 10),
      version: a.version,
      // Schema.org offers need a real figure; never guess one.
      price: typeof a.price === 'number' ? a.price : null,
      currency: a.currency ?? null,
      rating: a.averageUserRating ? Number(a.averageUserRating.toFixed(1)) : null,
      ratingCount: a.userRatingCount ?? 0,
      languages: a.languageCodesISO2A ?? [],
      screenshots: (a.screenshotUrls ?? []).map((u) => resize(u, SHOT_SIZE)),
      ipadScreenshots: (a.ipadScreenshotUrls ?? []).map((u) => resize(u, SHOT_SIZE)),
      storefront: a.storefront,
    }
  })
  .sort((a, b) => b.released.localeCompare(a.released))

const delisted = ids.filter((id) => !found.has(String(id))).map(String)

const out = { syncedAt: new Date().toISOString().slice(0, 10), live: apps.length, apps, delisted }
await writeFile(new URL('../src/data/appstore.json', import.meta.url), JSON.stringify(out, null, 2) + '\n')

const shots = apps.reduce((n, a) => n + a.screenshots.length, 0)
console.log(`${apps.length} live, ${shots} screenshots, ${delisted.length} not publicly listed`)
if (delisted.length) console.log(`  delisted: ${delisted.join(', ')}`)
