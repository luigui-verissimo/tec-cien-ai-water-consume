import { useEffect, useRef, type RefObject } from 'react'
import { OPENING_QUESTION, useOpening, type OpeningPhase } from '../hooks/useOpening'

type OpeningProps = {
  onExplore: () => void
  exploreButton: RefObject<HTMLButtonElement | null>
  onPhaseChange?: (phase: OpeningPhase) => void
}

export default function Opening({ onExplore, exploreButton, onPhaseChange }: OpeningProps) {
  const { phase, text, start, finish, reset } = useOpening()
  const startButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    onPhaseChange?.(phase)
  }, [phase, onPhaseChange])

  function restart() {
    reset()
    requestAnimationFrame(() => startButton.current?.focus())
  }

  return (
    <section id="abertura" className="opening" data-state={phase} aria-labelledby="opening-title">
      <div className="atmosphere" aria-hidden="true">
        <div className="light light-blue" />
        <div className="light light-violet" />
        <div className="horizon" />
      </div>

      <div className="opening-content">
        <p className="opening-kicker">
          <span>TEC//CIEN</span>
          <span aria-hidden="true">·</span>
          <span>ETEC André Bogasian</span>
          <span aria-hidden="true">·</span>
          <span>Investigação científica</span>
        </p>

        <h1 id="opening-title">
          A água <span>por trás da IA</span>
        </h1>

        <p className="introduction">
          Toda consulta digital aciona servidores, eletricidade, calor e água no mundo físico.
        </p>

        <div className="conversation" role="group" aria-label="Prompt de abertura">
          <div className="question-area">
            <span className="question-measure" aria-hidden="true">
              {OPENING_QUESTION}
              <span>▌</span>
            </span>
            <span className="question-visible">
              {phase === 'idle' ? (
                <span className="question-placeholder">O que existe além da tela?</span>
              ) : (
                text
              )}
              <span aria-hidden="true" className={`cursor ${phase === 'typing' ? 'is-typing' : ''}`}>
                ▌
              </span>
            </span>
          </div>

          <div className="conversation-controls">
            <div className="prompt-actions">
              {phase === 'idle' && <span className="prompt-hint">Acione o prompt ou role para investigar</span>}
              {phase === 'typing' && (
                <button type="button" className="text-button" onClick={finish}>
                  Mostrar pergunta completa
                </button>
              )}
              {phase === 'ready' && <span className="prompt-hint">Pergunta completa</span>}
            </div>
            <button
              type="button"
              ref={startButton}
              className="start-button"
              onClick={start}
              disabled={phase !== 'idle'}
              aria-label="Iniciar apresentação"
              title="Iniciar apresentação"
            >
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>

        <div className="below-conversation">
          <span className="presenter-note">
            {phase === 'ready'
              ? 'Uma pergunta. Seis etapas físicas para investigar.'
              : 'Role livremente para percorrer toda a infraestrutura.'}
          </span>
          <button
            type="button"
            className="text-button restart-button"
            onClick={restart}
            style={{ visibility: phase === 'idle' ? 'hidden' : 'visible' }}
          >
            <span aria-hidden="true">↺ </span>Reiniciar
          </button>
        </div>

        <div className="opening-actions">
          <button
            type="button"
            className="explore-button"
            ref={exploreButton}
            onClick={onExplore}
          >
            Iniciar investigação <span aria-hidden="true">↓</span>
          </button>
        </div>

        <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
          {phase === 'ready' ? OPENING_QUESTION : ''}
        </div>
      </div>
    </section>
  )
}
