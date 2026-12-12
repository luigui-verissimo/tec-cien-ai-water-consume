import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { canUse3DRack, shouldLoad3DRack } from '../src/scene/detectWebGL.ts'

test('utilitário de preferências respeita prefers-reduced-motion e suporte WebGL', () => {
  assert.equal(canUse3DRack({ reducedMotion: false, webglSupported: true }), true)
  assert.equal(canUse3DRack({ reducedMotion: true, webglSupported: true }), false)
  assert.equal(canUse3DRack({ reducedMotion: false, webglSupported: false }), false)
  assert.equal(canUse3DRack({ reducedMotion: true, webglSupported: false }), false)
  assert.equal(shouldLoad3DRack(), false)
})

test('bloco de inspeção espacial e cena 3D foram removidos da jornada narrativa', async () => {
  const [journeySource, contentSource] = await Promise.all([
    readFile(new URL('../src/components/Journey.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/content/journey.ts', import.meta.url), 'utf8'),
  ])
  assert.equal(journeySource.includes('Rack3DCanvas'), false)
  assert.equal(journeySource.includes('rack-inspection-block'), false)
  assert.equal(journeySource.includes('className="rack-scene"'), false)
  assert.equal(journeySource.includes("from 'three'"), false)
  assert.equal(contentSource.includes('Inspeção espacial'), false)
  assert.equal(contentSource.includes('Arquitetura física que sustenta o processamento em escala.'), false)
})
