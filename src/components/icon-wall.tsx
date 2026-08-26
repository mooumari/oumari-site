import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import type { WallIcon } from '@/lib/showcase'

/**
 * Every icon, no labels, no gaps to speak of. The claim on this page is
 * volume, and volume is the one thing a list of titles cannot show — you can
 * only assemble this image by having actually shipped the things in it.
 */
export function IconWall({ icons }: { icons: WallIcon[] }) {
  return (
    <section aria-labelledby="wall">
      <div className="mb-3.5 flex flex-wrap items-baseline gap-x-4 gap-y-1 px-[var(--edge)]">
        <h2 id="wall" className="display text-2xl sm:text-3xl">
          Everything
        </h2>
        <p className="text-sm text-faint">
          {icons.length} icons. Every one of them shipped to a store.
        </p>
      </div>

      <ul className="grid grid-cols-6 gap-1.5 px-[var(--edge)] sm:grid-cols-9 lg:grid-cols-12">
        {icons.map((icon) => (
          <li key={icon.key}>
            <Link
              href={icon.href}
              title={icon.name}
              style={
                icon.hue ? ({ '--th': icon.hue.h, '--ts': icon.hue.s } as CSSProperties) : undefined
              }
              className="group relative block aspect-square overflow-hidden rounded-[22%] ring-1 ring-rule transition-transform duration-200 hover:z-10 hover:scale-[1.12] hover:ring-2 hover:ring-tint focus-visible:z-10 focus-visible:scale-[1.12]"
            >
              <Image
                src={icon.src}
                alt={icon.name}
                fill
                sizes="72px"
                className="object-cover"
                unoptimized
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
