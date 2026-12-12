import { useCallback, useMemo, useRef } from 'react'
import Journey from './components/Journey'
import Opening from './components/Opening'
import { CHAPTER_ANCHORS } from './content/journey'
import { useActiveChapter, useScrollProgress } from './hooks/useScrollNarrative'
import { prefersReducedMotion } from './scene/detectWebGL'

export default function App() {
  const exploreButton = useRef<HTMLButtonElement>(null)
  const scrollProgress = useScrollProgress()

  const sectionIds = useMemo(
    () => ['abertura', ...CHAPTER_ANCHORS.map(chapter => chapter.id)],
    [],
  )
  const activeId = useActiveChapter(sectionIds)

  const handleExplore = useCallback(() => {
    const target = document.getElementById('processamento')
    if (!target) return
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [])

  return (
    <div className="story-app">
      <header className="site-topbar" aria-label="Navegação principal">
        <a href="#abertura" className="topbar-brand">
          TEC<span>//</span>CIEN
        </a>

        <nav className="topbar-nav" aria-label="Capítulos da investigação">
          {CHAPTER_ANCHORS.slice(0, 5).map(chapter => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={activeId === chapter.id ? 'topbar-link is-active' : 'topbar-link'}
            >
              {chapter.navLabel}
            </a>
          ))}
        </nav>

        <a
          href="#impacto"
          className={activeId === 'impacto' ? 'topbar-action is-active' : 'topbar-action'}
        >
          Impacto e fontes
        </a>

        <div className="scroll-progress-track" aria-hidden="true">
          <div
            className="scroll-progress-fill"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      <main className="story-main">
        <Opening onExplore={handleExplore} exploreButton={exploreButton} />
        <Journey />
      </main>

      <footer className="site-footer">
        <span>TEC//CIEN · ETEC André Bogasian</span>
        <span>A Água por Trás da IA · Investigação educativa</span>
      </footer>
    </div>
  )
}
