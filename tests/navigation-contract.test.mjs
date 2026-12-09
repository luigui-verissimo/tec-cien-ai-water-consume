import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { JOURNEY_STEPS } from '../src/content/journey.ts'
import { getNextNavigationState, shouldIgnoreArrowTarget } from '../src/hooks/useKeyboardNavigation.ts'

test('ArrowRight na abertura só avança quando phase está ready', () => {
  const idle = { page: 'opening', step: 0, openingReady: false }
  assert.deepEqual(getNextNavigationState(idle, 'next', JOURNEY_STEPS.length), idle)
  assert.deepEqual(getNextNavigationState(idle, 'previous', JOURNEY_STEPS.length), idle)

  const ready = { page: 'opening', step: 0, openingReady: true }
  assert.deepEqual(getNextNavigationState(ready, 'next', JOURNEY_STEPS.length), {
    page: 'journey',
    step: 0,
    openingReady: true,
  })
  assert.deepEqual(getNextNavigationState(ready, 'previous', JOURNEY_STEPS.length), ready)
})

test('setas percorrem as cinco etapas uma a uma e respeitam os limites das extremidades', () => {
  const total = JOURNEY_STEPS.length

  const atFirst = { page: 'journey', step: 0, openingReady: true }
  assert.deepEqual(getNextNavigationState(atFirst, 'previous', total), {
    page: 'opening',
    step: 0,
    openingReady: true,
  })

  let current = atFirst
  for (let expected = 1; expected < total; expected += 1) {
    current = getNextNavigationState(current, 'next', total)
    assert.equal(current.page, 'journey')
    assert.equal(current.step, expected)
  }

  // Extremidade final: ArrowRight não ultrapassa a última etapa (ai-response).
  assert.deepEqual(getNextNavigationState(current, 'next', total), current)
  assert.equal(JOURNEY_STEPS[current.step].id, 'ai-response')

  // ArrowLeft volta uma etapa por vez.
  const previous = getNextNavigationState(current, 'previous', total)
  assert.equal(previous.step, total - 2)
})

test('setas não são capturadas em inputs, editáveis e controles interativos', () => {
  assert.equal(shouldIgnoreArrowTarget({ tagName: 'INPUT' }), true)
  assert.equal(shouldIgnoreArrowTarget({ tagName: 'TEXTAREA' }), true)
  assert.equal(shouldIgnoreArrowTarget({ tagName: 'SELECT' }), true)
  assert.equal(shouldIgnoreArrowTarget({ tagName: 'DIV', isContentEditable: true }), true)
  assert.equal(shouldIgnoreArrowTarget({ tagName: 'DIV', getAttribute: name => (name === 'contenteditable' ? 'true' : null) }), true)
  assert.equal(shouldIgnoreArrowTarget({ tagName: 'DIV', getAttribute: name => (name === 'role' ? 'slider' : null) }), true)
  assert.equal(shouldIgnoreArrowTarget({ tagName: 'SPAN', closest: () => ({}) }), true)

  assert.equal(shouldIgnoreArrowTarget({ tagName: 'MAIN', getAttribute: () => null, closest: () => null }), false)
  assert.equal(shouldIgnoreArrowTarget({ tagName: 'BUTTON', getAttribute: () => null, closest: () => null }), false)
  assert.equal(shouldIgnoreArrowTarget(null), false)
})

test('controles permanecem acessíveis para tecnologias assistivas e preservam toque', async () => {
  const [openingSource, journeySource, cssSource] = await Promise.all([
    readFile(new URL('../src/components/Opening.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/Journey.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/styles.css', import.meta.url), 'utf8'),
  ])

  assert.ok(openingSource.includes('aria-keyshortcuts'))
  assert.ok(journeySource.includes('aria-keyshortcuts="ArrowLeft ArrowRight"'))
  assert.ok(journeySource.includes('desktop-sr-only-control'))
  assert.ok(cssSource.includes('clip-path:inset(50%)'))
  assert.ok(cssSource.includes('@media(any-pointer:coarse)'))
  assert.equal(cssSource.includes('.desktop-sr-only-control{display:none'), false)
})
