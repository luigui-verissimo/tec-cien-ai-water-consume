export type Source = {
  id: string
  label: string
  url: string
}

export type JourneyStepId =
  | 'computation'
  | 'energy-heat'
  | 'cooling'
  | 'water-footprint'
  | 'ai-response'

export type JourneyStep = {
  id: JourneyStepId
  eyebrow: string
  title: string
  lead: string
  body: string
  sourceIds: readonly string[]
}

export const AI_FINAL_RESPONSE = 'Acho que já foi respondido😅'

export const SOURCES: readonly Source[] = [
  {
    id: 'iea-energy-ai',
    label: 'IEA, Energy and AI (2025)',
    url: 'https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai',
  },
  {
    id: 'doe-cooling',
    label: 'U.S. Department of Energy, Cooling Water Efficiency (2019)',
    url: 'https://www.energy.gov/cmei/femp/cooling-water-efficiency-opportunities-federal-data-centers',
  },
  {
    id: 'iea-powering-ai',
    label: 'IEA, Powering Artificial Intelligence (2026)',
    url: 'https://www.iea.org/files/cd360a30-aaef-43cd-84e6-a125c3a0bc67/PoweringArtificialIntelligence.pdf#page=31',
  },
]

export const JOURNEY_STEPS: readonly JourneyStep[] = [
  {
    id: 'computation',
    eyebrow: '01 / Computação',
    title: 'A resposta começa em máquinas reais.',
    lead: 'Modelos de IA são treinados e usados principalmente em data centers: instalações que reúnem servidores de computação e equipamentos auxiliares.',
    body: 'Servidores processam tarefas em racks para gerar respostas. Esta etapa apresenta a base física da computação, sem identificar qual instalação processaria uma pergunta específica.',
    sourceIds: ['iea-energy-ai'],
  },
  {
    id: 'energy-heat',
    eyebrow: '02 / Energia e calor',
    title: 'Energia gera calor contínuo.',
    lead: 'Servidores consomem eletricidade e liberam calor constante.',
    body: 'Retirar esse calor é essencial para manter os equipamentos operando.',
    sourceIds: ['iea-energy-ai', 'doe-cooling'],
  },
  {
    id: 'cooling',
    eyebrow: '03 / Refrigeração',
    title: 'Como o calor sai?',
    lead: 'Em sistemas com torre, a água absorve calor e parte evapora ao dissipá-lo.',
    body: 'Exemplo ilustrativo: nem todo data center usa essa tecnologia.',
    sourceIds: ['doe-cooling'],
  },
  {
    id: 'water-footprint',
    eyebrow: '04 / Pegada hídrica',
    title: 'Água direta e indireta.',
    lead: 'O uso hídrico pode ocorrer na refrigeração local e fora dela, na geração elétrica.',
    body: 'Tecnologia e matriz elétrica mudam o impacto. Sem dados públicos, não estimamos litros por pergunta.',
    sourceIds: ['doe-cooling', 'iea-powering-ai'],
  },
  {
    id: 'ai-response',
    eyebrow: '05 / Resposta da IA',
    title: 'O que há por trás?',
    lead: 'Toda resposta envolve servidores, energia, calor, refrigeração e água direta e indireta.',
    body: 'Medir o impacto exige dados locais e energéticos ainda ausentes.',
    sourceIds: ['iea-energy-ai', 'doe-cooling', 'iea-powering-ai'],
  },
]

export const HEAT_PATH = [
  { label: 'Servidores', description: 'O processamento gera calor contínuo.' },
  { label: 'Retirada de calor', description: 'A refrigeração retira o calor da sala.' },
  { label: 'Dissipação', description: 'Na torre, parte da água evapora.' },
] as const

export type ChapterAnchor = {
  id: string
  number: string
  navLabel: string
  title: string
}

export const CHAPTER_ANCHORS: readonly ChapterAnchor[] = [
  { id: 'processamento', number: '01', navLabel: 'Processamento', title: 'O Processamento' },
  { id: 'infraestrutura', number: '02', navLabel: 'Infraestrutura', title: 'A Infraestrutura' },
  { id: 'energia-calor', number: '03', navLabel: 'Energia', title: 'Energia e Calor' },
  { id: 'refrigeracao', number: '04', navLabel: 'Refrigeração', title: 'Sistemas de Refrigeração' },
  { id: 'pegada-hidrica', number: '05', navLabel: 'Água', title: 'Consumo Direto e Indireto' },
  { id: 'impacto', number: '06', navLabel: 'Impacto', title: 'O Impacto Ambiental' },
]

export const INFRASTRUCTURE_NOTES = {
  eyebrow: '02 · A Infraestrutura',
  title: 'Do silício aos corredores de racks.',
  lead: 'Para operar continuamente, milhares de servidores são organizados em corredores refrigerados com distribuição de energia e controle térmico.',
  body: 'Modelos de IA exigem alta densidade de processamento em racks conectados, concentrando carga elétrica e térmica em salas dedicadas.',
  rackLabel: 'Inspeção espacial · Rack de servidores',
  rackCaption: 'Arquitetura física que sustenta o processamento em escala.',
} as const

export const SUSTAINABILITY_PILLARS = [
  {
    title: 'Transparência de dados',
    detail: 'Avaliar consumo real depende de dados públicos de instalação, tecnologia térmica e matriz elétrica.',
  },
  {
    title: 'Gestão hídrica e energética',
    detail: 'Reduzir desperdício envolve eficiência de resfriamento, escolha de local e fontes elétricas de menor impacto.',
  },
  {
    title: 'Uso consciente da tecnologia',
    detail: 'Cada interação digital aciona cadeias físicas reais de eletricidade, calor e recursos naturais.',
  },
] as const

export function clampStep(index: number): number {
  return Math.min(Math.max(index, 0), JOURNEY_STEPS.length - 1)
}
