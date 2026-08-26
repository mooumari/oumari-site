/**
 * OG cards are drawn by satori, which can only use the fonts we hand it.
 * Anything outside JetBrains Mono's coverage makes it reach for a font over
 * the network mid-build (which fails) or trips its OpenType parser.
 *
 * So text is normalised before it is drawn: common typography is folded to
 * characters the font has, and any remaining non-Latin run is dropped along
 * with the punctuation that was introducing it.
 */

const FOLD: [RegExp, string][] = [
  [/[⇄⇆↔]/g, '<->'], // ⇄ ⇆ ↔
  [/[→➡]/g, '->'],
  [/[←]/g, '<-'],
  [/[‘’‛]/g, "'"],
  [/[“”]/g, '"'],
  [/…/g, '...'],
  [/[★☆]/g, '*'],
  [/ /g, ' '],
]

/** Scripts JetBrains Mono does not cover: Arabic, Hebrew, CJK, emoji, etc. */
const NON_LATIN =
  /[֐-ࣿऀ-῿⺀-꓏ꠀ-퟿豈-﫿]|[\uD800-\uDBFF][\uDC00-\uDFFF]/g

export function ogText(input: string): string {
  let text = input
  for (const [pattern, replacement] of FOLD) text = text.replace(pattern, replacement)

  text = text.replace(NON_LATIN, '')

  return (
    text
      // A dropped run leaves its separator stranded: "  — Arabic-first…"
      .replace(/^[\s—–-]+/, '')
      .replace(/\(\s*\)/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim()
  )
}
