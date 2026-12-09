import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { canUse3DRack, shouldLoad3DRack } from '../src/scene/detectWebGL.ts'

test('decisão 3D respeita prefers-reduced-motion e suporte WebGL', () => {
  assert.equal(canUse3DRack({ reducedMotion: false, webglSupported: true }), true)
  assert.equal(canUse3DRack({ reducedMotion: true, webglSupported: true }), false)
  assert.equal(canUse3DRack({ reducedMotion: false, webglSupported: false }), false)
  assert.equal(canUse3DRack({ reducedMotion: true, webglSupported: false }), false)
  assert.equal(shouldLoad3DRack(), false)
})

test('Three.js é carregado sob demanda na etapa computation e Journey preserva fallback .rack-scene', async () => {
  const journeySource = await readFile(new URL('../src/components/Journey.tsx', import.meta.url), 'utf8')
  assert.ok(journeySource.includes("lazy(() => import('./Rack3DCanvas'))"))
  assert.ok(journeySource.includes("step.id === 'computation'"))
  assert.ok(journeySource.includes('className="rack-scene"'))
  assert.equal(journeySource.includes("from 'three'"), false)
})
