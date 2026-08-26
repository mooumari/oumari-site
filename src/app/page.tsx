import { Lede } from '@/components/lede'
import { ShowcaseSections } from '@/components/showcase-sections'
import { Stage } from '@/components/stage'
import { getStage } from '@/lib/showcase'

export default async function Home() {
  const stage = await getStage()

  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pt-8 sm:px-8 sm:pt-12">
        <Stage tiles={stage} lede={<Lede compact />} />
      </div>
      <ShowcaseSections />
    </>
  )
}
