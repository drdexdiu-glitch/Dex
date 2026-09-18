// Categorical palette (validated with the dataviz skill's validator for CVD
// separation on both light and dark surfaces). Hues are assigned in fixed order
// and never cycled; a 9th+ series folds into the neutral "overflow" grey.
export const CATEGORICAL = [
  '#2a78d6', // blue
  '#eb6834', // orange
  '#1baf7a', // aqua
  '#eda100', // yellow
  '#e87ba4', // magenta
  '#008300', // green
  '#4a3aa7', // violet
  '#e34948', // red
]

const OVERFLOW = '#9ca3af'

/**
 * Map an ordered list of source names to stable colors. Order in → color slot,
 * so the same source keeps its hue as long as the input ordering is stable.
 */
export function assignColors(sources: string[]): Record<string, string> {
  const out: Record<string, string> = {}
  sources.forEach((s, i) => {
    out[s] = i < CATEGORICAL.length ? CATEGORICAL[i] : OVERFLOW
  })
  return out
}
