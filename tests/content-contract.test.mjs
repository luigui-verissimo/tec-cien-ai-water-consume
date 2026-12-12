import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { AI_FINAL_RESPONSE, JOURNEY_STEPS, SOURCES } from '../src/content/journey.ts'

test('o percurso principal segue as cinco etapas após a interação e cada identificador é único', () => {
  assert.deepEqual(JOURNEY_STEPS.map(step => step.id), [
    'computation',
    'energy-heat',
    'cooling',
    'water-footprint',
    'ai-response',
  ])
  assert.equal(new Set(JOURNEY_STEPS.map(step => step.id)).size, JOURNEY_STEPS.length)
})

test('a resposta final da IA corresponde exatamente ao texto aprovado e sem conteúdo de chips', () => {
  assert.equal(AI_FINAL_RESPONSE, 'Acho que já foi respondido😅')
  const serialized = JSON.stringify(JOURNEY_STEPS).toLowerCase()
  assert.equal(serialized.includes('fabricação de chips'), false)
  assert.equal(serialized.includes('transmissão de dados'), false)
})

test('fontes exibidas no site estão registradas para revisão científica', async () => {
  const registry = await readFile(new URL('../docs/SCIENTIFIC_SOURCES.md', import.meta.url), 'utf8')
  for (const source of SOURCES) {
    assert.ok(registry.includes(source.url), `Fonte ${source.id} ausente do registro científico`)
  }
})

test('referências externas são HTTPS e usam origens institucionais previstas', () => {
  const allowedHosts = new Set(['www.iea.org', 'www.energy.gov'])
  for (const source of SOURCES) {
    const url = new URL(source.url)
    assert.equal(url.protocol, 'https:')
    assert.ok(allowedHosts.has(url.hostname), `Origem inesperada: ${url.hostname}`)
    assert.equal(url.username, '')
    assert.equal(url.password, '')
  }
})
