import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../scene/detectWebGL'

export type GuidedStageId = 'computation' | 'infrastructure' | 'cooling'

export const GUIDED_STAGE_ORDER: readonly { stageId: GuidedStageId; anchorId: string }[] = [
  { stageId: 'computation', anchorId: 'processamento' },
  { stageId: 'infrastructure', anchorId: 'infraestrutura' },
  { stageId: 'cooling', anchorId: 'refrigeracao' },
]

function getStickyTop(): number {
  if (typeof window === 'undefined') return 60
  return window.innerWidth <= 768 ? 56 : 60
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false
  return Boolean(target.closest('button, a, summary, input, textarea, select, [role="button"]'))
}

export function useGuidedVideoStages() {
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion())
  const [completedStages, setCompletedStages] = useState<Set<GuidedStageId>>(() => new Set())
  const [failedStages, setFailedStages] = useState<Set<GuidedStageId>>(() => new Set())
  const [lockedStageId, setLockedStageId] = useState<GuidedStageId | null>(null)
  const [activeStageId, setActiveStageId] = useState<GuidedStageId | null>(null)
  const [replayingStageId, setReplayingStageId] = useState<GuidedStageId | null>(null)

  const sectionRefs = useRef<Record<GuidedStageId, HTMLElement | null>>({
    computation: null,
    infrastructure: null,
    cooling: null,
  })
  const lockYRef = useRef<number>(0)
  const prevScrollYRef = useRef<number>(0)
  const touchStartYRef = useRef<number | null>(null)
  const hashBypassRef = useRef<{ targetId: string | null; until: number }>({
    targetId: null,
    until: 0,
  })

  const completedRef = useRef(completedStages)
  const failedRef = useRef(failedStages)
  const lockedRef = useRef(lockedStageId)
  const reducedMotionRef = useRef(reducedMotion)

  completedRef.current = completedStages
  failedRef.current = failedStages
  lockedRef.current = lockedStageId
  reducedMotionRef.current = reducedMotion

  const setSectionRef = useCallback(
    (stageId: GuidedStageId) => (el: HTMLElement | null) => {
      sectionRefs.current[stageId] = el
    },
    [],
  )

  // Track prefers-reduced-motion changes dynamically and unlock immediately if enabled.
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setReducedMotion(mq.matches)
      if (mq.matches) {
        setLockedStageId(null)
        setActiveStageId(null)
        setReplayingStageId(null)
      }
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Allow intentional anchor link jumps (e.g. clicking "#impacto" in the topbar) without trapping intermediate stages.
  useEffect(() => {
    if (typeof window === 'undefined') return

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      if (!target) return
      const href = target.getAttribute('href')
      if (!href || href.length <= 1) return
      const targetId = href.slice(1)
      hashBypassRef.current = { targetId, until: performance.now() + 1800 }

      const isGuidedTarget = GUIDED_STAGE_ORDER.some(item => item.anchorId === targetId)
      if (!isGuidedTarget && lockedRef.current) {
        setLockedStageId(null)
        setActiveStageId(null)
      }
    }

    const onHashChange = () => {
      const targetId = window.location.hash.replace(/^#/, '')
      if (!targetId) return
      hashBypassRef.current = { targetId, until: performance.now() + 1400 }
    }

    document.addEventListener('click', onAnchorClick, true)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      document.removeEventListener('click', onAnchorClick, true)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  // Evaluate scroll position to lock onto an incomplete guided video chapter or unlock when scrolling upward.
  useEffect(() => {
    if (typeof window === 'undefined') return

    const evaluateScroll = () => {
      if (reducedMotionRef.current) return

      const stickyTop = getStickyTop()
      const currentLocked = lockedRef.current

      if (currentLocked) {
        const lockedEl = sectionRefs.current[currentLocked]
        if (!lockedEl) {
          setLockedStageId(null)
          return
        }

        const rect = lockedEl.getBoundingClientRect()
        const dynamicLockY = Math.max(0, Math.round(window.scrollY + rect.top - stickyTop))
        lockYRef.current = dynamicLockY

        // Allow visitor to scroll UP freely back to previous sections.
        if (rect.top > stickyTop + 130) {
          setLockedStageId(null)
          setActiveStageId(null)
          return
        }

        // Prevent scrolling downward past the pinned video stage until ended/skipped.
        if (window.scrollY > dynamicLockY + 2) {
          window.scrollTo({ top: dynamicLockY, behavior: 'instant' as ScrollBehavior })
        }
        return
      }

      // Check if an explicit anchor jump is still traveling to a target section.
      const now = performance.now()
      const bypass = hashBypassRef.current
      const bypassActive = now < bypass.until
      const prevScrollY = prevScrollYRef.current
      prevScrollYRef.current = window.scrollY

      for (const { stageId, anchorId } of GUIDED_STAGE_ORDER) {
        if (completedRef.current.has(stageId) || failedRef.current.has(stageId)) continue

        if (bypassActive && bypass.targetId && bypass.targetId !== anchorId) {
          continue
        }

        const el = sectionRefs.current[stageId]
        if (!el) continue
        const rect = el.getBoundingClientRect()
        const anchorY = Math.max(0, Math.round(window.scrollY + rect.top - stickyTop))

        // Lock when entering the stage from above, or when a fast downward flick crosses its anchor.
        const isInStageBand = rect.top <= stickyTop + 28 && rect.bottom > stickyTop + 140
        const crossedDownward = !bypassActive && prevScrollY < anchorY && window.scrollY >= anchorY

        if (isInStageBand || crossedDownward) {
          lockYRef.current = anchorY
          if (window.scrollY > anchorY + 2 || crossedDownward) {
            window.scrollTo({ top: anchorY, behavior: 'instant' as ScrollBehavior })
            prevScrollYRef.current = anchorY
          }
          if (bypassActive && bypass.targetId === anchorId) {
            hashBypassRef.current = { targetId: null, until: 0 }
          }
          setLockedStageId(stageId)
          setActiveStageId(stageId)
          return
        }
      }
    }

    const onScroll = () => evaluateScroll()
    const onResize = () => evaluateScroll()

    evaluateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // Block downward wheel, touch swipe, and keyboard scroll attempts while a stage is actively locked.
  useEffect(() => {
    if (typeof window === 'undefined' || !lockedStageId || reducedMotion) return

    const clampToLock = () => {
      const lockY = lockYRef.current
      if (window.scrollY > lockY + 2) {
        window.scrollTo({ top: lockY, behavior: 'instant' as ScrollBehavior })
      }
    }

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 0 && window.scrollY >= lockYRef.current - 4) {
        event.preventDefault()
        clampToLock()
      }
    }

    const onTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null
    }

    const onTouchMove = (event: TouchEvent) => {
      const lastY = touchStartYRef.current
      const currentY = event.touches[0]?.clientY
      if (lastY == null || currentY == null) return
      const delta = currentY - lastY
      touchStartYRef.current = currentY

      // Finger moving up (delta < 0) attempts to scroll page downward.
      if (delta < -1 && window.scrollY >= lockYRef.current - 4) {
        event.preventDefault()
        clampToLock()
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const downwardKeys = ['ArrowDown', 'PageDown', 'End']
      const isSpaceForward = event.key === ' ' && !event.shiftKey && !isInteractiveTarget(event.target)

      if ((downwardKeys.includes(event.key) || isSpaceForward) && window.scrollY >= lockYRef.current - 4) {
        event.preventDefault()
        clampToLock()
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown', onKeyDown)
      touchStartYRef.current = null
    }
  }, [lockedStageId, reducedMotion])

  const completeStage = useCallback((stageId: GuidedStageId) => {
    setCompletedStages(prev => {
      if (prev.has(stageId)) return prev
      const next = new Set(prev)
      next.add(stageId)
      return next
    })
    setLockedStageId(current => (current === stageId ? null : current))
    setActiveStageId(current => (current === stageId ? null : current))
    setReplayingStageId(current => (current === stageId ? null : current))
  }, [])

  const markVideoFailed = useCallback((stageId: GuidedStageId) => {
    setFailedStages(prev => {
      if (prev.has(stageId)) return prev
      const next = new Set(prev)
      next.add(stageId)
      return next
    })
    setLockedStageId(current => (current === stageId ? null : current))
    setActiveStageId(current => (current === stageId ? null : current))
    setReplayingStageId(current => (current === stageId ? null : current))
  }, [])

  const replayStage = useCallback((stageId: GuidedStageId) => {
    if (reducedMotionRef.current) return
    setActiveStageId(stageId)
    setReplayingStageId(stageId)
  }, [])

  const getStageState = useCallback(
    (stageId: GuidedStageId) => {
      const isCompleted = completedStages.has(stageId)
      const isFailed = failedStages.has(stageId)
      const isLocked = lockedStageId === stageId && !isCompleted && !isFailed && !reducedMotion
      const shouldPlay =
        !reducedMotion &&
        !isFailed &&
        ((activeStageId === stageId && !isCompleted) || replayingStageId === stageId)

      return {
        isLocked,
        isCompleted,
        isFailed,
        shouldPlay,
        reducedMotion,
      }
    },
    [completedStages, failedStages, lockedStageId, activeStageId, replayingStageId, reducedMotion],
  )

  return {
    setSectionRef,
    completeStage,
    markVideoFailed,
    replayStage,
    getStageState,
  }
}
