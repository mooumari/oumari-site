import { Lede } from '@/components/lede'
import { Mosaic } from '@/components/mosaic'
import { ShowcaseSections } from '@/components/showcase-sections'
import { getTiles } from '@/lib/showcase'

export default async function Home() {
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
