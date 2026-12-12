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

test('vídeos estratégicos, navegação guiada e preferência de movimento reduzido são respeitados', async () => {
  const [journeySource, videoSource, guidedHookSource, cssSource] = await Promise.all([
    readFile(new URL('../src/components/Journey.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/CinematicVideo.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/hooks/useGuidedVideoStages.ts', import.meta.url), 'utf8'),
    readFile(new URL('../src/styles.css', import.meta.url), 'utf8'),
  ])

  assert.ok(journeySource.includes('/assets/aistudio/chip-to-rack_052ce9ca.mp4'))
  assert.ok(journeySource.includes('/assets/aistudio/datacenter-corridor_be9f4b54.mp4'))
  assert.ok(journeySource.includes('/assets/aistudio/server-to-fans_8e4787e7.mp4'))
  assert.ok(videoSource.includes('preload="none"'))
  assert.ok(videoSource.includes('IntersectionObserver'))
  assert.ok(videoSource.includes('prefersReducedMotion'))
  assert.ok(videoSource.includes('onEnded'))
  assert.ok(videoSource.includes('Pular vídeo'))
  assert.equal(videoSource.includes('\n            loop\n'), false)
  assert.ok(guidedHookSource.includes('GUIDED_STAGE_ORDER'))
  assert.ok(cssSource.includes('@media (prefers-reduced-motion: reduce)'))
})
