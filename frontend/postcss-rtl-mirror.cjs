/**
 * PostCSS plugin: mirror physical-direction utilities when <html dir="rtl">.
 *
 * The project styles its layout with Tailwind's physical utilities (ml-*, pr-*, left-*,
 * text-left, border-l, rounded-l-*, translate-x-*, space-x-*). Rather than duplicating every
 * template with `rtl:` variants, this plugin emits a mirrored copy of each such rule scoped to
 * `[dir="rtl"]`, so switching the document direction flips the layout for real.
 *
 * Logical utilities (ms-/me-/ps-/pe-/start-/end-/inset-inline-*) need no mirroring and are
 * left untouched. Symmetric rules (mx-*, inset-x-*, px-*) are skipped because both sides are
 * already set.
 */

const SIDE_PAIRS = [
  ['margin-left', 'margin-right'],
  ['padding-left', 'padding-right'],
  ['left', 'right'],
  ['scroll-margin-left', 'scroll-margin-right'],
  ['scroll-padding-left', 'scroll-padding-right'],
]

const BORDER_PAIRS = [
  ['border-left', 'border-right'],
  ['border-left-width', 'border-right-width'],
  ['border-left-style', 'border-right-style'],
  ['border-left-color', 'border-right-color'],
  ['border-top-left-radius', 'border-top-right-radius'],
  ['border-top-right-radius', 'border-top-left-radius'],
  ['border-bottom-left-radius', 'border-bottom-right-radius'],
  ['border-bottom-right-radius', 'border-bottom-left-radius'],
]

const ALIGN_SWAP = { left: 'right', right: 'left' }

function negate(value) {
  const trimmed = String(value).trim()
  if (!trimmed || trimmed === '0' || trimmed === '0px') return trimmed
  return trimmed.startsWith('-') ? trimmed.slice(1) : `-${trimmed}`
}

function mirrorDecl(decl, siblingProps) {
  const { prop, value } = decl
  if (prop === '--tw-translate-x') return { prop, value: negate(value) }
  if (prop === '--tw-space-x-reverse' || prop === '--tw-divide-x-reverse') return { prop, value: '1' }
  if (prop === 'transform-origin' && ALIGN_SWAP[value]) {
    return { prop, value: ALIGN_SWAP[value] }
  }
  for (const [a, b] of SIDE_PAIRS) {
    if (prop === a && !siblingProps.has(b)) return { prop: b, value }
    if (prop === b && !siblingProps.has(a)) return { prop: a, value }
  }
  for (const [a, b] of BORDER_PAIRS) {
    if (prop === a) return { prop: b, value }
    if (prop === b) return { prop: a, value }
  }
  if ((prop === 'text-align' || prop === 'float' || prop === 'clear') && ALIGN_SWAP[value]) {
    return { prop, value: ALIGN_SWAP[value] }
  }
  return null
}

module.exports = () => ({
  postcssPlugin: 'rtl-mirror',
  OnceExit(root) {
    root.walkRules((rule) => {
      if (!rule.selector || rule.selector.includes('[dir="rtl"]')) return
      const parent = rule.parent
      if (parent && parent.type === 'atrule' && /keyframes$/i.test(parent.name)) return
      const decls = (rule.nodes || []).filter((node) => node.type === 'decl')
      if (!decls.length) return
      const siblingProps = new Set(decls.map((node) => node.prop))
      const mirrored = []
      for (const decl of decls) {
        const next = mirrorDecl(decl, siblingProps)
        if (next) mirrored.push(next)
      }
      if (!mirrored.length) return
      const clone = rule.clone()
      clone.removeAll()
      clone.selector = rule.selectors.map((selector) => `[dir="rtl"] ${selector}`).join(', ')
      for (const item of mirrored) clone.append({ prop: item.prop, value: item.value })
      rule.after(clone)
    })
  },
})

module.exports.postcss = true
