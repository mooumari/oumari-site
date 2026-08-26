import type { Metadata } from 'next'
import { Lede } from '@/components/lede'
import { Mosaic } from '@/components/mosaic'
import { ShowcaseSections } from '@/components/showcase-sections'
import { getTiles } from '@/lib/showcase'

/** A design comparison, not a page anyone should land on from a search. */
export const metadata: Metadata = {
  title: 'Wall — homepage preview',
  robots: { index: false, follow: false },
}

export default async function Alt() {
  const tiles = await getTiles()
  // Clips first, so the densest motion lands in the columns nearest the middle.
  const ordered = [...tiles].sort(
    (a, b) => Number(b.media.kind === 'video') - Number(a.media.kind === 'video')
  )

  return (
    <>
      <Mosaic tiles={ordered}>
        <Lede />
      </Mosaic>
      <ShowcaseSections />
    </>
  )
}
