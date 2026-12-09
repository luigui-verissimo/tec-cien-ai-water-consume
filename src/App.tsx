import { useCallback, useEffect, useRef, useState } from 'react'
import Opening from './components/Opening'
import Journey from './components/Journey'
import { JOURNEY_STEPS } from './content/journey'
import { getNextNavigationState, useKeyboardNavigation, type NavigationPage } from './hooks/useKeyboardNavigation'
import type { OpeningPhase } from './hooks/useOpening'

export default function App() {
  const [nav, setNav] = useState<{ page: NavigationPage; step: number }>({ page: 'opening', step: 0 })
  const [openingPhase, setOpeningPhase] = useState<OpeningPhase>('idle')
  const previousPage = useRef<NavigationPage>('opening')
  const exploreButton = useRef<HTMLButtonElement>(null)
  const journeyHeading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (nav.page === 'journey') {
      journeyHeading.current?.focus()
    } else if (previousPage.current === 'journey') {
      requestAnimationFrame(() => exploreButton.current?.focus())
    }
    previousPage.current = nav.page
  }, [nav.page, nav.step])

  const openingReady = openingPhase === 'ready'

  const handleNext = useCallback(() => {
    setNav(current => {
      const next = getNextNavigationState(
        { page: current.page, step: current.step, openingReady },
        'next',
        JOURNEY_STEPS.length,
      )
      return { page: next.page, step: next.step }
    })
  }, [openingReady])

  const handlePrevious = useCallback(() => {
    setNav(current => {
      const prev = getNextNavigationState(
        { page: current.page, step: current.step, openingReady },
        'previous',
        JOURNEY_STEPS.length,
      )
      return { page: prev.page, step: prev.step }
    })
  }, [openingReady])

  const returnToOpening = useCallback(() => {
    setNav({ page: 'opening', step: 0 })
  }, [])

  useKeyboardNavigation({ onNext: handleNext, onPrevious: handlePrevious })

  return (
    <>
      <div hidden={nav.page !== 'opening'}>
        <Opening
          onExplore={() => setNav({ page: 'journey', step: 0 })}
          exploreButton={exploreButton}
          onPhaseChange={setOpeningPhase}
        />
      </div>
      {nav.page === 'journey' && (
        <Journey
          key={JOURNEY_STEPS[nav.step].id}
          step={JOURNEY_STEPS[nav.step]}
          stepIndex={nav.step}
          totalSteps={JOURNEY_STEPS.length}
          headingRef={journeyHeading}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onRestart={returnToOpening}
        />
      )}
    </>
  )
}
