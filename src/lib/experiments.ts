/**
 * Experiments are the things that run rather than the things written about.
 *
 * A project gets a write-up because the built thing is private, delisted, or needs context to
 * make sense. An experiment is the opposite: the finished thing is more useful than any account
 * of it, so it is hosted here and you open it. That is the whole distinction, and it is why
 * these do not live under /projects.
 */
export interface Experiment {
  slug: string
  name: string
  /** One line, in the listing. */
  blurb: string
  /** What makes it interesting, once you are already curious. */
  detail: string
  stack: string
  year: number
  /**
   * Static builds copied into public/, not Next routes — see the rewrite in next.config.ts.
   * They open in place, at a path under this site.
   */
  href: string
}

export const experiments: Experiment[] = [
  {
    slug: 'captions',
    name: 'Emoji Caption Studio',
    blurb: 'Speech to animated emoji captions, with nothing leaving your machine.',
    detail:
      'Whisper runs in the browser on WebGPU, so the audio is never uploaded anywhere. Words that ' +
      'have an emoji become one, and the captions render on a canvas you can export as video with ' +
      'a transparent background. Arabic works end to end, dialect included.',
    stack: 'React · WebGPU · Whisper · WebCodecs',
    year: 2026,
    href: '/experiments/captions',
  },
  {
    slug: 'stretch-multiply',
    name: 'Stretch & Multiply',
    blurb: 'Drag and tilt a bar to multiply falling balls and smash through the crates.',
    detail:
      'A playable-ad prototype in a single HTML file: hand-rolled 2D physics on a canvas, and ' +
      'every sound synthesised in code, with no audio files. It starts aimed the wrong way on ' +
      'purpose. Fixing that is the tutorial.',
    stack: 'Canvas · Web Audio · vanilla JS',
    year: 2026,
    href: '/experiments/stretch-multiply',
  },
]
