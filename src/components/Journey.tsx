import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import {
  AI_FINAL_RESPONSE,
  HEAT_PATH,
  INFRASTRUCTURE_NOTES,
  JOURNEY_STEPS,
  SOURCES,
  SUSTAINABILITY_PILLARS,
  type JourneyStep,
} from '../content/journey'
import { useSectionReveal } from '../hooks/useScrollNarrative'
import { shouldLoad3DRack } from '../scene/detectWebGL'
import CinematicVideo from './CinematicVideo'

const Rack3DCanvas = lazy(() => import('./Rack3DCanvas'))

function RackFallback() {
  return (
    <div className="rack-scene" aria-hidden="true">
      <div className="rack"><i /><i /><i /><i /><i /></div>
      <div className="rack"><i /><i /><i /><i /><i /></div>
      <div className="rack"><i /><i /><i /><i /><i /></div>
      <span className="rack-caption">Processamento → calor → refrigeração</span>
    </div>
  )
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

function getStep(id: JourneyStep['id']): JourneyStep {
  return JOURNEY_STEPS.find(step => step.id === id) ?? JOURNEY_STEPS[0]
}

export default function Journey() {
  const processingStep = getStep('computation')
  const energyStep = getStep('energy-heat')
  const coolingStep = getStep('cooling')
  const waterStep = getStep('water-footprint')
  const impactStep = getStep('ai-response')

  const step = processingStep
  const [heatIndex, setHeatIndex] = useState(0)
  const [use3D, setUse3D] = useState(() => step.id === 'computation' && shouldLoad3DRack())
  const handleFallback = useCallback(() => setUse3D(false), [])

  const sec1Ref = useRef<HTMLElement>(null)
  const sec2Ref = useRef<HTMLElement>(null)
  const sec3Ref = useRef<HTMLElement>(null)
  const sec4Ref = useRef<HTMLElement>(null)
  const sec5Ref = useRef<HTMLElement>(null)
  const sec6Ref = useRef<HTMLElement>(null)

  const sec1 = useSectionReveal(sec1Ref)
  const sec2 = useSectionReveal(sec2Ref)
  const sec3 = useSectionReveal(sec3Ref)
  const sec4 = useSectionReveal(sec4Ref)
  const sec5 = useSectionReveal(sec5Ref)
  const sec6 = useSectionReveal(sec6Ref)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => {
      if (preference.matches) setUse3D(false)
    }
    preference.addEventListener('change', onChange)
    return () => preference.removeEventListener('change', onChange)
  }, [])

  const video1Scale = 1.05 - sec1.depth * 0.05
  const video2Scale = 1.04 - sec2.depth * 0.04
  const video3Scale = 1.04 - sec4.depth * 0.04

  return (
    <div className="story-stream">
      {/* 01 — THE PROCESSING */}
      <section
        id="processamento"
        ref={sec1Ref}
        className={`chapter chapter-processing ${sec1.hasEntered ? 'is-revealed' : ''}`}
        aria-labelledby="chapter-01-title"
      >
        <div className="chapter-stage-full">
          <CinematicVideo
            src="/media/chip-to-rack.mp4"
            variant="chip-to-rack"
            ariaLabel="Visualização do processamento de IA indo do chip ao rack físico"
            caption="Video 01 · Do chip ao rack — o processamento digital exige hardware físico contínuo."
            className="stage-video-hero"
            scrollScale={video1Scale}
          />
          <div className="chapter-overlay-copy">
            <p className="chapter-index">01 · O Processamento</p>
            <h2 id="chapter-01-title">{processingStep.title}</h2>
            <p className="chapter-lead">{processingStep.lead}</p>
            <p className="chapter-body">{processingStep.body}</p>
          </div>
        </div>
      </section>

      {/* 02 — THE INFRASTRUCTURE */}
      <section
        id="infraestrutura"
        ref={sec2Ref}
        className={`chapter chapter-infrastructure ${sec2.hasEntered ? 'is-revealed' : ''}`}
        aria-labelledby="chapter-02-title"
      >
        <div className="chapter-split-asymmetric">
          <div className="infra-corridor-pane">
            <CinematicVideo
              src="/media/datacenter-corridor.mp4"
              variant="datacenter-corridor"
              ariaLabel="Corredor de servidores em um data center"
              caption="Video 02 · Corredor de data center — escala física de racks e distribuição elétrica."
              className="stage-video-tall"
              scrollScale={video2Scale}
            />
          </div>

          <div className="infra-rack-pane">
            <div className="chapter-copy-block">
              <p className="chapter-index">{INFRASTRUCTURE_NOTES.eyebrow}</p>
              <h2 id="chapter-02-title">{INFRASTRUCTURE_NOTES.title}</h2>
              <p className="chapter-lead">{INFRASTRUCTURE_NOTES.lead}</p>
              <p className="chapter-body">{INFRASTRUCTURE_NOTES.body}</p>
            </div>

            <div className="rack-inspection-block" aria-label={INFRASTRUCTURE_NOTES.rackLabel}>
              <div className="rack-inspection-meta">
                <span>{INFRASTRUCTURE_NOTES.rackLabel}</span>
              </div>
              {sec2.hasEntered ? (
                use3D ? (
                  <SceneErrorBoundary fallback={<RackFallback />} onError={handleFallback}>
                    <Suspense fallback={<RackFallback />}>
                      <Rack3DCanvas onFallback={handleFallback} />
                    </Suspense>
                  </SceneErrorBoundary>
                ) : (
                  <RackFallback />
                )
              ) : (
                <RackFallback />
              )}
              <p className="rack-inspection-note">{INFRASTRUCTURE_NOTES.rackCaption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — ENERGY AND HEAT */}
      <section
        id="energia-calor"
        ref={sec3Ref}
        className={`chapter chapter-energy ${sec3.hasEntered ? 'is-revealed' : ''}`}
        aria-labelledby="chapter-03-title"
      >
        <div className="chapter-wide-band">
          <div className="chapter-centered-header">
            <p className="chapter-index">03 · Energia e Calor</p>
            <h2 id="chapter-03-title">{energyStep.title}</h2>
            <p className="chapter-lead">{energyStep.lead}</p>
            <p className="chapter-body">{energyStep.body}</p>
          </div>

          <div className="energy-stream" aria-label="Relação qualitativa entre eletricidade, processamento e calor">
            <div className="energy-node">
              <span className="energy-step-num">01 · Entrada</span>
              <h3>Eletricidade</h3>
              <p>Alimenta continuamente os servidores e sistemas auxiliares.</p>
            </div>
            <div className="energy-connector" aria-hidden="true">
              <span className="connector-line" />
            </div>
            <div className="energy-node">
              <span className="energy-step-num">02 · Operação</span>
              <h3>Processamento</h3>
              <p>Executa cálculos intensivos de treinamento e inferência.</p>
            </div>
            <div className="energy-connector is-thermal" aria-hidden="true">
              <span className="connector-line" />
            </div>
            <div className="energy-node is-thermal">
              <span className="energy-step-num">03 · Saída térmica</span>
              <h3>Calor contínuo</h3>
              <p>Exige retirada constante para preservar os equipamentos.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — COOLING SYSTEMS */}
      <section
        id="refrigeracao"
        ref={sec4Ref}
        className={`chapter chapter-cooling ${sec4.hasEntered ? 'is-revealed' : ''}`}
        aria-labelledby="chapter-04-title"
      >
        <div className="chapter-split-cooling">
          <div className="cooling-control-pane">
            <div className="chapter-copy-block">
              <p className="chapter-index">04 · Sistemas de Refrigeração</p>
              <h2 id="chapter-04-title">{coolingStep.title}</h2>
              <p className="chapter-lead">{coolingStep.lead}</p>
              <p className="chapter-body">{coolingStep.body}</p>
            </div>

            <div className="heat-explorer" aria-label="Explore as etapas de retirada de calor">
              <p className="visual-label">Etapas térmicas · Exemplo com torre</p>
              <div className="heat-options" role="group" aria-label="Etapas da retirada de calor">
                {HEAT_PATH.map((stage, index) => (
                  <button
                    key={stage.label}
                    type="button"
                    className={index === heatIndex ? 'heat-option is-active' : 'heat-option'}
                    aria-pressed={index === heatIndex}
                    onClick={() => setHeatIndex(index)}
                  >
                    <span className="heat-number">0{index + 1}</span>
                    <span>{stage.label}</span>
                  </button>
                ))}
              </div>
              <p className="heat-description" role="status">
                {HEAT_PATH[heatIndex].description}
              </p>
              <p className="visual-note">Exemplo conceitual com torre; não é medida real.</p>
            </div>
          </div>

          <div className="cooling-video-pane">
            <CinematicVideo
              src="/media/server-to-fans.mp4"
              variant="server-to-fans"
              ariaLabel="Fluxo térmico dos servidores aos ventiladores e sistema de resfriamento"
              caption="Video 03 · Dos servidores aos ventiladores — o gerenciamento térmico retira calor das salas."
              className="stage-video-panel"
              scrollScale={video3Scale}
            />
          </div>
        </div>
      </section>

      {/* 05 — DIRECT AND INDIRECT WATER CONSUMPTION */}
      <section
        id="pegada-hidrica"
        ref={sec5Ref}
        className={`chapter chapter-water ${sec5.hasEntered ? 'is-revealed' : ''}`}
        aria-labelledby="chapter-05-title"
      >
        <div className="chapter-water-canvas">
          <div className="water-header">
            <p className="chapter-index">05 · Consumo Direto e Indireto</p>
            <h2 id="chapter-05-title">{waterStep.title}</h2>
            <p className="chapter-lead">{waterStep.lead}</p>
            <p className="chapter-body">{waterStep.body}</p>
          </div>

          <div className="water-axes" aria-label="Frentes direta e indireta da pegada hídrica">
            <div className="water-axis-column">
              <span className="axis-tag">Uso direto · No local</span>
              <h3>Refrigeração da instalação</h3>
              <p>
                Água captada para resfriamento do data center, como ocorre em sistemas evaporativos
                com torres. Parte dessa água evapora ao dissipar o calor.
              </p>
            </div>

            <div className="water-axis-divider" aria-hidden="true" />

            <div className="water-axis-column">
              <span className="axis-tag">Uso indireto · Fora do local</span>
              <h3>Geração de eletricidade</h3>
              <p>
                Água associada à produção da energia elétrica que abastece o data center, variando
                conforme a matriz energética de cada região.
              </p>
            </div>
          </div>

          <p className="methodological-note">
            Dados locais ausentes: sem volume por pergunta nem medições públicas de instalações específicas.
          </p>
        </div>
      </section>

      {/* 06 — THE ENVIRONMENTAL IMPACT & SYNTHESIS */}
      <section
        id="impacto"
        ref={sec6Ref}
        className={`chapter chapter-impact ${sec6.hasEntered ? 'is-revealed' : ''}`}
        aria-labelledby="chapter-06-title"
      >
        <div className="impact-container">
          <div className="impact-synthesis">
            <div className="impact-copy">
              <p className="chapter-index">06 · Impacto Ambiental e Conclusão</p>
              <h2 id="chapter-06-title">{impactStep.title}</h2>
              <p className="chapter-lead">{impactStep.lead}</p>
              <p className="chapter-body">{impactStep.body}</p>
            </div>

            <div className="ai-response-quote-block">
              <span className="visual-label">Resposta da IA</span>
              <p className="ai-response-quote">{AI_FINAL_RESPONSE}</p>
              <p className="visual-note">Fatores físicos e limites explicados sem inventar consumo.</p>
            </div>
          </div>

          <div className="impact-pillars">
            {SUSTAINABILITY_PILLARS.map(pillar => (
              <div className="pillar-item" key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.detail}</p>
              </div>
            ))}
          </div>

          <div className="impact-bottom-band">
            <div className="inquiry-list">
              <h3>Próximas perguntas da investigação</h3>
              <ul>
                <li>Qual tecnologia de refrigeração é usada?</li>
                <li>De onde vem a eletricidade da instalação?</li>
                <li>Quais dados ambientais e hídricos são públicos?</li>
              </ul>
            </div>

            <details className="source-details" open>
              <summary>Fontes científicas verificadas (revisão editorial pendente)</summary>
              <ul>
                {SOURCES.map(source => (
                  <li key={source.id}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </section>
    </div>
  )
}
