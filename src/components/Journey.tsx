import { useRef, useState } from 'react'
import {
  AI_FINAL_RESPONSE,
  HEAT_PATH,
  INFRASTRUCTURE_NOTES,
  JOURNEY_STEPS,
  SOURCES,
  SUSTAINABILITY_PILLARS,
  type JourneyStep,
} from '../content/journey'
import { useGuidedVideoStages } from '../hooks/useGuidedVideoStages'
import { useSectionReveal } from '../hooks/useScrollNarrative'
import CinematicVideo from './CinematicVideo'

function getStep(id: JourneyStep['id']): JourneyStep {
  return JOURNEY_STEPS.find(step => step.id === id) ?? JOURNEY_STEPS[0]
}

export default function Journey() {
  const processingStep = getStep('computation')
  const energyStep = getStep('energy-heat')
  const coolingStep = getStep('cooling')
  const waterStep = getStep('water-footprint')
  const impactStep = getStep('ai-response')

  const [heatIndex, setHeatIndex] = useState(0)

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

  const guided = useGuidedVideoStages()
  const attachGuided1 = guided.setSectionRef('computation')
  const attachGuided2 = guided.setSectionRef('infrastructure')
  const attachGuided4 = guided.setSectionRef('cooling')

  const stage1 = guided.getStageState('computation')
  const stage2 = guided.getStageState('infrastructure')
  const stage4 = guided.getStageState('cooling')

  const video1Scale = 1.04 - sec1.depth * 0.04
  const video2Scale = 1.03 - sec2.depth * 0.03
  const video3Scale = 1.03 - sec4.depth * 0.03

  return (
    <div className="story-stream">
      {/* 01 — THE PROCESSING (GUIDED STAGE 1) */}
      <section
        id="processamento"
        ref={el => {
          sec1Ref.current = el
          attachGuided1(el)
        }}
        className={`chapter chapter-processing guided-chapter ${sec1.hasEntered ? 'is-revealed' : ''} ${stage1.isLocked ? 'is-guided-locked' : ''} ${stage1.isCompleted ? 'is-guided-completed' : ''}`}
        data-guided-state={stage1.isLocked ? 'locked' : stage1.isCompleted ? 'completed' : 'ready'}
        aria-labelledby="chapter-01-title"
      >
        <div className="guided-stage-sticky">
          <div className="chapter-stage-full">
            <div className="stage-hero-visual">
              <CinematicVideo
                src="/assets/aistudio/chip-to-rack_052ce9ca.mp4"
                variant="chip-to-rack"
                ariaLabel="Visualização do processamento de IA indo do chip ao rack físico"
                caption="Do chip ao rack — o processamento digital exige hardware físico contínuo."
                className="stage-video-hero"
                scrollScale={video1Scale}
                objectPosition="center 42%"
                shouldPlay={stage1.shouldPlay}
                isLocked={stage1.isLocked}
                isCompleted={stage1.isCompleted}
                onVideoEnded={() => guided.completeStage('computation')}
                onSkip={() => guided.completeStage('computation')}
                onReplay={() => guided.replayStage('computation')}
                onVideoError={() => guided.markVideoFailed('computation')}
              />
              <div className="chapter-overlay-copy">
                <p className="chapter-index">01 · O Processamento</p>
                <h2 id="chapter-01-title">{processingStep.title}</h2>
                <p className="chapter-lead-compact">
                  Modelos de IA operam em data centers com servidores físicos dedicados.
                </p>
              </div>
            </div>

            <div className="stage-secondary-copy" aria-label="Explicação complementar sobre processamento">
              <p>{processingStep.lead}</p>
              <p>{processingStep.body}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — THE INFRASTRUCTURE (GUIDED STAGE 2) */}
      <section
        id="infraestrutura"
        ref={el => {
          sec2Ref.current = el
          attachGuided2(el)
        }}
        className={`chapter chapter-infrastructure guided-chapter ${sec2.hasEntered ? 'is-revealed' : ''} ${stage2.isLocked ? 'is-guided-locked' : ''} ${stage2.isCompleted ? 'is-guided-completed' : ''}`}
        data-guided-state={stage2.isLocked ? 'locked' : stage2.isCompleted ? 'completed' : 'ready'}
        aria-labelledby="chapter-02-title"
      >
        <div className="guided-stage-sticky">
          <div className="chapter-split-asymmetric">
            <div className="infra-corridor-pane">
              <CinematicVideo
                src="/assets/aistudio/datacenter-corridor_be9f4b54.mp4"
                variant="datacenter-corridor"
                ariaLabel="Corredor de servidores em um data center"
                caption="Corredor de data center — escala física de racks e distribuição elétrica."
                className="stage-video-corridor"
                scrollScale={video2Scale}
                objectPosition="center 46%"
                shouldPlay={stage2.shouldPlay}
                isLocked={stage2.isLocked}
                isCompleted={stage2.isCompleted}
                onVideoEnded={() => guided.completeStage('infrastructure')}
                onSkip={() => guided.completeStage('infrastructure')}
                onReplay={() => guided.replayStage('infrastructure')}
                onVideoError={() => guided.markVideoFailed('infrastructure')}
              />
            </div>

            <div className="infra-copy-pane">
              <div className="chapter-copy-block">
                <p className="chapter-index">{INFRASTRUCTURE_NOTES.eyebrow}</p>
                <h2 id="chapter-02-title">{INFRASTRUCTURE_NOTES.title}</h2>
                <p className="chapter-lead">{INFRASTRUCTURE_NOTES.lead}</p>
              </div>
              <p className="chapter-body chapter-secondary-detail">{INFRASTRUCTURE_NOTES.body}</p>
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

      {/* 04 — COOLING SYSTEMS (GUIDED STAGE 3) */}
      <section
        id="refrigeracao"
        ref={el => {
          sec4Ref.current = el
          attachGuided4(el)
        }}
        className={`chapter chapter-cooling guided-chapter ${sec4.hasEntered ? 'is-revealed' : ''} ${stage4.isLocked ? 'is-guided-locked' : ''} ${stage4.isCompleted ? 'is-guided-completed' : ''}`}
        data-guided-state={stage4.isLocked ? 'locked' : stage4.isCompleted ? 'completed' : 'ready'}
        aria-labelledby="chapter-04-title"
      >
        <div className="guided-stage-sticky">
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
                src="/assets/aistudio/server-to-fans_8e4787e7.mp4"
                variant="server-to-fans"
                ariaLabel="Fluxo térmico dos servidores aos ventiladores e sistema de resfriamento"
                caption="Dos servidores aos ventiladores — o gerenciamento térmico retira calor das salas."
                className="stage-video-panel"
                scrollScale={video3Scale}
                objectPosition="center center"
                shouldPlay={stage4.shouldPlay}
                isLocked={stage4.isLocked}
                isCompleted={stage4.isCompleted}
                onVideoEnded={() => guided.completeStage('cooling')}
                onSkip={() => guided.completeStage('cooling')}
                onReplay={() => guided.replayStage('cooling')}
                onVideoError={() => guided.markVideoFailed('cooling')}
              />
            </div>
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
