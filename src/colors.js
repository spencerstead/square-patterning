// Change the brand tokens here to update swatches, canvas and exported artwork.
export const navy = '#001847'
export const frost = '#F0F7FC'
export const blue = '#258FFF'
export const accents = ['#79D0D3', '#E83C21', '#58AE36', '#DBB90F', '#F36625', '#C97DDA']
export const spectrum = [...accents, blue]

export const colors = [
  [navy, blue],
  [navy, frost],
  [navy, spectrum],
  [frost, accents],
  ...spectrum.map(bg => [bg, frost]),
]

// Assign a reproducible color to each square independently of canvas resolution.
export function squareColor({ ink, seed, f, mix = 0 }, index) {
  if (!Array.isArray(ink)) return ink
  let x = Math.imul(seed, 0x9e3779b1) ^ Math.imul(f, 0x85ebca6b) ^ Math.imul(mix, 0xc2b2ae35) ^ index
  x = Math.imul(x ^ (x >>> 16), 0x7feb352d)
  x = Math.imul(x ^ (x >>> 15), 0x846ca68b)
  return ink[((x ^ (x >>> 16)) >>> 0) % ink.length]
}
