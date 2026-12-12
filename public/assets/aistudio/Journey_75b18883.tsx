import { Component, lazy, Suspense, useCallback, useEffect, useState, type ReactNode, type RefObject } from 'react'
import { AI_FINAL_RESPONSE, HEAT_PATH, SOURCES, type JourneyStep } from '../content/journey'
import { shouldLoad3DRack } from '../scene/detectWebGL'
import CinematicScrollStage from './CinematicScrollStage'

const Rack3DCanvas = lazy(() => import('./Rack3DCanvas'))

function RackFallback() {
  return (
    <div className="rack-scene" aria-hidden="true">
      <div className="rack"><i /><i /><i /><i /><i /></div>
      <div className="rack"><i /><i /><i /><i /><i /></div>
      <div className="rack"><i /><i /><i /><i /><i /></div>
      <div className="rack-fans">
        <span className="fan-rotor" />
        <span className="fan-rotor" />
        <span className="fan-rotor" />
      </div>
      <span className="rack-caption">Processamento → calor → ventoinhas</span>
    </div>
  )
}

class SceneErrorBoundary extends Component<{ fallback: ReactNode; onError: () => void; children: ReactNode }, { hasError: boolean }> {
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

type JourneyProps = {
  step: JourneyStep
  stepIndex: number
  totalSteps: number
  headingRef: RefObject<HTMLHeadingElement | null>
  onNext: () => void
  onPrevious: () => void
  onRestart: () => void
}

export default function Journey({ step, stepIndex, totalSteps, headingRef, onNext, onPrevious, onRestart }: JourneyProps) {
  const [heatIndex, setHeatIndex] = useState(0)
  const [videoError, setVideoError] = useState(false)
  const [showSchematic3D, setShowSchematic3D] = useState(false)
  const [use3D, setUse3D] = useState(() => step.id === 'computation' && shouldLoad3DRack())
  const sources = SOURCES.filter(source => step.sourceIds.includes(source.id))

  const handleFallback = useCallback(() => {
    setUse3D(false)
    setShowSchematic3D(false)
  }, [])
  const handleVideoError = useCallback(() => setVideoError(true), [])

  useEffect(() => {
    setVideoError(false)
    setShowSchematic3D(false)
  }, [step.id])

  useEffect(() => {
    if (step.id !== 'computation' || typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => {
      if (preference.matches) setUse3D(false)
    }
    preference.addEventListener('change', onChange)
    return () => preference.removeEventListener('change', onChange)
  }, [step.id])

  return (
    <main className="journey" data-step={step.id} aria-keyshortcuts="ArrowLeft ArrowRight">
      <header className="journey-header">
        <span className="event-brand">TEC<span>//</span>CIEN</span>
        <span className="journey-progress">Etapa {stepIndex + 1} de {totalSteps}</span>
      </header>
      {step.id === 'computation' ? (
        <div className="cinema-experience">
          <div className="cinema-intro-strip">
            <p className="journey-eyebrow">{step.eyebrow}</p>
            <h1 ref={headingRef} tabIndex={-1}>{step.title}</h1>
            <p className="cinema-intro-lead">Do chip às ventoinhas: acompanhe a escala física da IA.</p>
          </div>
          {!videoError ? (
            <CinematicScrollStage
              onVideoError={handleVideoError}
              onOpenSchematic3D={use3D ? () => setShowSchematic3D(prev => !prev) : undefined}
              schematicActive={showSchematic3D}
            />
          ) : (
            <div className="journey-visual">
              <RackFallback />
            </div>
          )}
          {showSchematic3D && use3D && (
            <div className="schematic-3d-drawer" role="region" aria-label="Esquema 3D complementar do rack">
              <SceneErrorBoundary fallback={<RackFallback />} onError={handleFallback}>
                <Suspense fallback={<RackFallback />}>
                  <Rack3DCanvas onFallback={handleFallback} />
                </Suspense>
              </SceneErrorBoundary>
            </div>
          )}
        </div>
      ) : (
        <div className="journey-layout">
          <div className="journey-copy">
            <p className="journey-eyebrow">{step.eyebrow}</p>
            <h1 ref={headingRef} tabIndex={-1}>{step.title}</h1>
            <p className="journey-lead">{step.lead}</p>
            <p className="journey-body">{step.body}</p>
            {step.id === 'ai-response' && (
              <div className="inquiry-box">
                <h2>Próximas perguntas</h2>
                <ul>
                  <li>Qual refrigeração é usada?</li>
                  <li>De onde vem a energia?</li>
                  <li>Quais dados são públicos?</li>
                </ul>
              </div>
            )}
          </div>
          <div className="journey-visual" aria-label={step.id === 'cooling' ? 'Explore as etapas de retirada de calor' : undefined}>
          {step.id === 'energy-heat' && (
            <div className="concept-diagram" aria-label="Relação qualitativa entre eletricidade, processamento e calor">
              <p className="visual-label">Energia → calor</p>
              <div className="concept-chain">
                <div className="concept-node">
                  <span className="concept-tag">Entrada</span>
                  <strong>Eletricidade</strong>
                  <p>Alimenta os servidores.</p>
                </div>
                <div className="concept-node">
                  <span className="concept-tag">Operação</span>
                  <strong>Processamento</strong>
                  <p>Executa tarefas de IA.</p>
                </div>
                <div className="concept-node is-thermal">
                  <span className="concept-tag">Saída térmica</span>
                  <strong>Calor contínuo</strong>
                  <p>Exige retirada contínua.</p>
                </div>
              </div>
            </div>
          )}
          {step.id === 'cooling' && (
            <div className="heat-explorer">
              <p className="visual-label">Etapas térmicas</p>
              <div className="heat-options" role="group" aria-label="Etapas da retirada de calor">
                {HEAT_PATH.map((stage, index) => (
                  <button
                    key={stage.label}
                    type="button"
                    className={index === heatIndex ? 'heat-option is-active' : 'heat-option'}
                    aria-pressed={index === heatIndex}
                    onClick={() => setHeatIndex(index)}
                  >
                    <span className="heat-number">0{index + 1}</span>{stage.label}
                  </button>
                ))}
              </div>
              <p className="heat-description" role="status">{HEAT_PATH[heatIndex].description}</p>
              <p className="visual-note">Exemplo conceitual com torre; não é medida real.</p>
            </div>
          )}
          {step.id === 'water-footprint' && (
            <div className="concept-diagram" aria-label="Frentes direta e indireta da pegada hídrica">
              <p className="visual-label">Frentes de uso</p>
              <div className="footprint-grid">
                <div className="concept-node">
                  <span className="concept-tag">Direta</span>
                  <strong>Refrigeração local</strong>
                  <p>Água usada na instalação, como em torres.</p>
                </div>
                <div className="concept-node">
                  <span className="concept-tag">Indireta</span>
                  <strong>Geração elétrica</strong>
                  <p>Água ligada à produção de eletricidade.</p>
                </div>
              </div>
              <p className="visual-note">Dados locais ausentes: sem volume por pergunta.</p>
            </div>
          )}
          {step.id === 'ai-response' && (
            <div className="ai-response-card">
              <p className="visual-label">Resposta da IA</p>
              <p className="ai-response-quote">{AI_FINAL_RESPONSE}</p>
              <p className="visual-note">Fatores físicos e limites explicados sem inventar consumo.</p>
            </div>
          )}
        </div>
      </div>
      )}
      <footer className="journey-footer">
        <div className="journey-navigation-slot">
          <nav className="journey-nav desktop-sr-only-control" aria-label="Navegação da investigação">
            <button type="button" className="secondary-button" onClick={onPrevious}>← Voltar</button>
            {stepIndex < totalSteps - 1 ? (
              <button type="button" className="primary-button" onClick={onNext}>Continuar <span aria-hidden="true">→</span></button>
            ) : (
              <button type="button" className="primary-button" onClick={onRestart}>Voltar à pergunta <span aria-hidden="true">↺</span></button>
            )}
          </nav>
          <p className="keyboard-nav-hint" aria-hidden="true">
            {stepIndex < totalSteps - 1
              ? <>Use <kbd>←</kbd> e <kbd>→</kbd> para navegar entre as etapas</>
              : <>Use <kbd>←</kbd> para voltar às etapas anteriores</>}
          </p>
        </div>
        <details className="source-details">
          <summary>Fontes desta etapa</summary>
          <ul>{sources.map(source => (
            <li key={source.id}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>
          ))}</ul>
        </details>
      </footer>
    </main>
  )
}
