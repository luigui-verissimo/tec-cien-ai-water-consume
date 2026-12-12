import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { CHAPTER_ANCHORS } from '../src/content/journey.ts'

test('narrativa contínua possui os seis capítulos esperados em ordem única', () => {
  assert.deepEqual(
    CHAPTER_ANCHORS.map(chapter => chapter.id),
    [
      'processamento',
      'infraestrutura',
      'energia-calor',
      'refrigeracao',
      'pegada-hidrica',
      'impacto',
    ],
  )
  assert.equal(new Set(CHAPTER_ANCHORS.map(chapter => chapter.id)).size, 6)
})

test('navegação principal usa rolagem vertical contínua sem bloqueio por setas', async () => {
  const [appSource, journeySource, openingSource] = await Promise.all([
    readFile(new URL('../src/App.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/Journey.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/Opening.tsx', import.meta.url), 'utf8'),
  ])

  assert.equal(appSource.includes('useKeyboardNavigation'), false)
  assert.ok(appSource.includes('<Opening'))
  assert.ok(appSource.includes('<Journey'))
  assert.ok(appSource.includes('scroll-progress-fill'))
  assert.ok(openingSource.includes('id="abertura"'))

  for (const chapter of CHAPTER_ANCHORS) {
    assert.ok(journeySource.includes(`id="${chapter.id}"`), `Seção ${chapter.id} ausente`)
  }
})

test('vídeos estratégicos e preferência de movimento reduzido são respeitados', async () => {
  const [journeySource, videoSource, cssSource] = await Promise.all([
    readFile(new URL('../src/components/Journey.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/CinematicVideo.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/styles.css', import.meta.url), 'utf8'),
  ])

  assert.ok(journeySource.includes('/media/chip-to-rack.mp4'))
  assert.ok(journeySource.includes('/media/datacenter-corridor.mp4'))
  assert.ok(journeySource.includes('/media/server-to-fans.mp4'))
  assert.ok(videoSource.includes('prefersReducedMotion'))
  assert.ok(cssSource.includes('@media (prefers-reduced-motion: reduce)'))
})
