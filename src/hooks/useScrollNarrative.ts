import { useEffect, useState, type RefObject } from 'react'
import { prefersReducedMotion } from '../scene/detectWebGL'

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (typeof window === 'undefined') return
    let rafId = 0

    const update = () => {
      rafId = 0
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = scrollHeight > 0 ? Math.min(Math.max(window.scrollY / scrollHeight, 0), 1) : 0
      setProgress(ratio)
    }

    const onScroll = () => {
      if (rafId !== 0) return
      rafId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return progress
}

export function useActiveChapter(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return

    const elements = sectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.65],
      },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}

export function useSectionReveal(ref: RefObject<HTMLElement | null>): {
  isVisible: boolean
  hasEntered: boolean
  depth: number
} {
  const [hasEntered, setHasEntered] = useState(() => prefersReducedMotion())
  const [isVisible, setIsVisible] = useState(false)
  const [depth, setDepth] = useState(() => (prefersReducedMotion() ? 1 : 0))

  useEffect(() => {
    const element = ref.current
    if (!element || typeof window === 'undefined') return

    if (prefersReducedMotion()) {
      setHasEntered(true)
      setIsVisible(true)
      setDepth(1)
      return
    }

    let rafId = 0

    const updateDepth = () => {
      rafId = 0
      const rect = element.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const raw = (vh - rect.top) / (vh + rect.height * 0.35)
      setDepth(Math.min(Math.max(raw, 0), 1))
    }

    const onScroll = () => {
      if (rafId !== 0) return
      rafId = window.requestAnimationFrame(updateDepth)
    }

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            entries => {
              const entry = entries[0]
              if (!entry) return
              setIsVisible(entry.isIntersecting)
              if (entry.isIntersecting) {
                setHasEntered(true)
                updateDepth()
              }
            },
            { threshold: [0, 0.12, 0.35], rootMargin: '0px 0px -8% 0px' },
          )
        : null

    observer?.observe(element)
    updateDepth()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer?.disconnect()
      if (rafId !== 0) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [ref])

  return { isVisible, hasEntered, depth }
}
