import test from 'node:test'
import assert from 'node:assert/strict'
import { preset, field, svg } from '../src/patterns.js'
import { zip } from '../src/archive.js'

test('All 72 presets render in every aspect ratio', () => {
  for (let i = 0; i < 72; i++) {
    for (let ratio = 0; ratio < 5; ratio++) {
      const settings = { ...preset(i), ratio }
      const { P, m } = field(settings)
      assert.equal(m, settings.size)
      assert.ok(P.length > 0 && P.every(pair => pair.every(Number.isFinite)))
    }
  }
})

test('Transparent SVG and ZIP exports', async () => {
  const settings = preset(0)
  assert.ok(!svg(settings, true).includes(settings.bg))
  assert.ok(svg(settings).includes(settings.bg))
  const data = await zip([settings], true).text()
  assert.ok(data.startsWith('PK'))
  assert.ok(data.includes(svg(settings, true)))
})

import { colors, squareColor } from '../src/colors.js'

test('All eleven brand combinations use the requested hex values', () => {
  const six = ['#79D0D3','#E83C21','#58AE36','#DBB90F','#F36625','#C97DDA']
  const seven = [...six, '#258FFF']
  assert.deepEqual(colors, [
    ['#001847','#258FFF'], ['#001847','#F0F7FC'],
    ['#001847',seven], ['#F0F7FC',six],
    ...seven.map(bg => [bg,'#F0F7FC'])
  ])
  for (const [bg, ink] of colors) {
    const design = { ...preset(0), bg, ink }
    assert.ok(svg(design).includes('path fill="' + bg + '"'))
    const transparent = svg(design,true)
    const fills = [...transparent.matchAll(/fill="(#[0-9A-F]+)"/g)].map(m => m[1])
    assert.deepEqual(new Set(fills),new Set([ink].flat()))
  }
})

test('Multicolor assignments match the renderer, survive saving and remix independently', () => {
  for (const [bg, ink] of colors.slice(2,4)) {
    const design = { ...preset(5), bg, ink, mix: 17 }
    const copy = JSON.parse(JSON.stringify(design))
    const output = svg(copy, true)
    const fills = [...output.matchAll(/fill="(#[0-9A-F]+)"/g)].map(m => m[1])
    assert.deepEqual(fills, field(design).P.map((_,i) => squareColor(design,i)))
    const next = { ...design, mix: 18 }
    assert.notEqual(svg(next,true) === output,true)
    assert.deepEqual(field(next),field(design))
  }
})
