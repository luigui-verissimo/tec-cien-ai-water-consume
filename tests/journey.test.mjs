import assert from 'node:assert/strict'
import test from 'node:test'
import { clampStep, HEAT_PATH, JOURNEY_STEPS, SOURCES } from '../src/content/journey.ts'

test('navegação permanece dentro das cinco etapas da jornada', () => {
  assert.equal(clampStep(-1), 0)
  assert.equal(clampStep(2), 2)
  assert.equal(clampStep(99), JOURNEY_STEPS.length - 1)
})

test('cada etapa tem fontes rastreáveis', () => {
  const ids = new Set(SOURCES.map(source => source.id))
  assert.equal(ids.size, SOURCES.length)
  for (const step of JOURNEY_STEPS) {
    assert.ok(step.eyebrow && step.title && step.lead && step.body)
    assert.ok(step.sourceIds.length > 0, `${step.id} sem fonte`)
    for (const sourceId of step.sourceIds) assert.ok(ids.has(sourceId), `${step.id}: ${sourceId} desconhecida`)
  }
  for (const source of SOURCES) assert.match(source.url, /^https:\/\//)
})

test('a interação térmica explica as três etapas sem números simulados', () => {
  assert.deepEqual(HEAT_PATH.map(stage => stage.label), ['Servidores', 'Retirada de calor', 'Dissipação'])
  for (const stage of HEAT_PATH) assert.ok(stage.description.length > 30)
})
