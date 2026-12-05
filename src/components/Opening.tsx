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
    // React must re-enable the initial control before it can receive focus.
    requestAnimationFrame(() => startButton.current?.focus())
  }
  return (
    <main className="opening" data-state={phase} aria-keyshortcuts={phase === 'ready' ? 'ArrowRight' : undefined}>
      <div className="atmosphere" aria-hidden="true">
        <div className="light light-blue" /><div className="light light-violet" /><div className="horizon" />
      </div>
      <header className="opening-header">
        <span className="event-brand">TEC<span>//</span>CIEN</span>
      </header>
      <section className="opening-content" aria-labelledby="opening-title">
        <p className="eyebrow"><span />Uma investigação sobre o mundo físico da IA</p>
        <h1 id="opening-title">A ÁGUA<br /><span>POR TRÁS DA IA</span></h1>
        <p className="introduction">Toda investigação começa com uma pergunta.</p>
        <div className="conversation" role="group" aria-label="Prompt de abertura">
          <div className="question-area">
            <span className="question-measure" aria-hidden="true">{OPENING_QUESTION}<span>▌</span></span>
            <span className="question-visible">{phase === 'idle' ? <span className="question-placeholder">O que existe além da tela?</span> : text}<span aria-hidden="true" className={`cursor ${phase === 'typing' ? 'is-typing' : ''}`}>▌</span></span>
          </div>
          <div className="conversation-controls">
            <div className="prompt-actions">
              {phase === 'idle' && <span className="prompt-hint">Use a seta para iniciar</span>}
              {phase === 'typing' && <button type="button" className="text-button" onClick={finish}>Mostrar pergunta completa</button>}
              {phase === 'ready' && <span className="prompt-hint">Pergunta completa</span>}
            </div>
            <button type="button" ref={startButton} className="start-button" onClick={start} disabled={phase !== 'idle'} aria-label="Iniciar apresentação" title="Iniciar apresentação"><span aria-hidden="true">↑</span></button>
          </div>
        </div>
        <div className="below-conversation">
          <span className="presenter-note">{phase === 'ready' ? 'Uma pergunta. Um caminho para investigar.' : 'Você conduz o ritmo desta descoberta.'}</span>
          <button type="button" className="text-button restart-button" onClick={restart} style={{ visibility: phase === 'idle' ? 'hidden' : 'visible' }}><span aria-hidden="true">↺ </span>Reiniciar</button>
        </div>
        {phase === 'ready' && (
          <div className="opening-next">
            <button type="button" className="explore-button desktop-sr-only-control" ref={exploreButton} onClick={onExplore}>
              Seguir a pergunta <span aria-hidden="true">→</span>
            </button>
            <p className="keyboard-nav-hint" aria-hidden="true">Pressione <kbd>→</kbd> para continuar</p>
          </div>
        )}
        <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">{phase === 'ready' ? OPENING_QUESTION : ''}</div>
      </section>
    </main>
  )
}
