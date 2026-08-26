import Link from 'next/link'
import { site } from '@/lib/site'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <div className="border border-rule bg-raised p-6">
        <p className="text-[0.8125rem] text-muted">
          <span className="text-faint">{site.handle} ~ % </span>
          <span className="text-ink">cd </span>
          <span className="text-warn">that-page</span>
        </p>
        <p className="mt-3 text-[0.8125rem] text-warn">
          cd: no such file or directory
        </p>
        <p className="mt-6 text-[0.8125rem] text-muted">
          <span className="text-faint">{site.handle} ~ % </span>
          <Link href="/" className="text-accent underline underline-offset-4">
            cd ~
          </Link>
          <span className="animate-blink text-accent"> ▋</span>
        </p>
      </div>
    </div>
  )
}
