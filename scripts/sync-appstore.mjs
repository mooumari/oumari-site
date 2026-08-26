/**
 * Refresh src/data/appstore.json from the public iTunes Lookup API.
 *
 * No credentials needed — everything here is public store metadata.
 * App IDs live in scripts/app-ids.json; add a line when you ship something new.
 *
 *   npm run sync:appstore
 */
import { readFile, writeFile } from 'node:fs/promises'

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
      icon: a.artworkUrl512 ?? a.artworkUrl100,
      url: a.trackViewUrl,
      released: (a.releaseDate ?? '').slice(0, 10),
      updated: (a.currentVersionReleaseDate ?? '').slice(0, 10),
      version: a.version,
      rating: a.averageUserRating ? Number(a.averageUserRating.toFixed(1)) : null,
      ratingCount: a.userRatingCount ?? 0,
      languages: a.languageCodesISO2A ?? [],
      storefront: a.storefront,
    }
  })
  .sort((a, b) => b.released.localeCompare(a.released))

const delisted = ids.filter((id) => !found.has(String(id))).map(String)

const out = { syncedAt: new Date().toISOString().slice(0, 10), live: apps.length, apps, delisted }
await writeFile(new URL('../src/data/appstore.json', import.meta.url), JSON.stringify(out, null, 2) + '\n')

console.log(`${apps.length} live, ${delisted.length} not publicly listed`)
if (delisted.length) console.log(`  delisted: ${delisted.join(', ')}`)
