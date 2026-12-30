/**
 * Unicode isolate helpers for mixed Arabic/Latin text.
 *
 * Identifiers such as `#general` or `@muse-editor` are neutral-plus-Latin runs; inside a
 * right-to-left paragraph the neutral `#` or `@` jumps to the other end of the run. Wrapping
 * them in a directional isolate keeps them readable as one piece.
 */

const LRI = '\u2066'
const RLI = '\u2067'
const PDI = '\u2069'

/** Isolate a left-to-right run (channel slugs, handles, URLs). */
export function isolateLtr(text: string): string {
  return `${LRI}${text}${PDI}`
}

/** Isolate a right-to-left run inside a left-to-right context. */
export function isolateRtl(text: string): string {
  return `${RLI}${text}${PDI}`
}
