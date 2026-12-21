import test from 'node:test'
import assert from 'node:assert/strict'
import { preset, field, svg } from '../src/patterns.js'
import { zip } from '../src/archive.js'

test('All 108 presets render in every aspect ratio', () => {
  for (let i = 0; i < 108; i++) {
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

import { colors, markColor } from '../src/colors.js'

test('All eleven brand combinations use the requested hex values', () => {
  const six = ['#79D0D3','#E8352C','#329151','#FFD150','#F6773D','#D893E8']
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
    assert.deepEqual(fills, field(design).P.map((_,i) => markColor(design,i)))
    const next = { ...design, mix: 18 }
    assert.notEqual(svg(next,true) === output,true)
    assert.deepEqual(field(next),field(design))
  }
})

test('Dots and squares share centers and colors in all 108 designs', () => {
  for (let i=0;i<108;i++) {
    const s={...preset(i),ink:colors[2][1]}
    assert.equal(s.shape,'dot')
    const dots=[...svg(s).matchAll(/<circle cx="([^"]+)" cy="([^"]+)" r="([^"]+)" fill="([^"]+)"/g)]
    const squares=[...svg({...s,shape:'square'}).matchAll(/<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)" fill="([^"]+)"/g)]
    assert.ok(dots.length>0)
    assert.equal(dots.length,squares.length)
    dots.forEach((dot,j)=>{
      const box=squares[j]
      assert.equal(+dot[3]*2,+box[3])
      assert.equal(box[3],box[4])
      assert.equal(dot[4],box[5])
      for(const a of [1,2]) assert.ok(Math.abs(+dot[a]-box[a]-dot[3]) < 1e-6)
    })
  }
})
