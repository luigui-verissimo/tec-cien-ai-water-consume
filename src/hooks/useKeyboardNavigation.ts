import { useEffect } from 'react'

export type NavigationPage = 'opening' | 'journey'

export type NavigationState = {
  page: NavigationPage
  step: number
  openingReady: boolean
}

export type ArrowTargetLike = {
  tagName?: string
  isContentEditable?: boolean
  getAttribute?: (name: string) => string | null
  closest?: (selector: string) => unknown
}

const IGNORED_TAG_NAMES = new Set(['INPUT', 'TEXTAREA', 'SELECT', 'AUDIO', 'VIDEO'])
const IGNORED_ROLES = new Set([
  'slider',
  'spinbutton',
  'textbox',
  'searchbox',
  'combobox',
  'listbox',
  'menu',
  'menubar',
  'radiogroup',
  'radio',
  'tablist',
  'tab',
  'tree',
  'treegrid',
  'grid',
  'scrollbar',
])
const IGNORED_ANCESTOR_SELECTOR = [
  'input',
  'textarea',
  'select',
  'audio',
  'video',
  '[contenteditable]:not([contenteditable="false"])',
  '[data-arrow-nav="ignore"]',
  ...Array.from(IGNORED_ROLES, role => `[role="${role}"]`),
].join(', ')

export function shouldIgnoreArrowTarget(target: ArrowTargetLike | null): boolean {
  if (!target) return false
  const tagName = target.tagName?.toUpperCase()
  if (tagName && IGNORED_TAG_NAMES.has(tagName)) return true
  if (target.isContentEditable) return true

  const contentEditable = target.getAttribute?.('contenteditable')
  if (contentEditable !== null && contentEditable !== undefined && contentEditable !== 'false') {
    return true
  }

  const role = target.getAttribute?.('role')
  if (role && IGNORED_ROLES.has(role)) return true

  if (typeof target.closest === 'function' && target.closest(IGNORED_ANCESTOR_SELECTOR)) {
    return true
  }

  return false
}

export function getNextNavigationState(
  state: NavigationState,
  direction: 'next' | 'previous',
  totalSteps: number,
): NavigationState {
  if (totalSteps <= 0) return state

  if (direction === 'next') {
    if (state.page === 'opening') {
      return state.openingReady ? { ...state, page: 'journey', step: 0 } : state
    }
    return state.step < totalSteps - 1 ? { ...state, step: state.step + 1 } : state
  }

  if (state.page === 'opening') return state
  if (state.step <= 0) return { ...state, page: 'opening', step: 0 }
  return { ...state, step: state.step - 1 }
}

type UseKeyboardNavigationOptions = {
  onNext: () => void
  onPrevious: () => void
}

export function useKeyboardNavigation({ onNext, onPrevious }: UseKeyboardNavigationOptions) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) return
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return

      const activeTarget = (event.target ?? document.activeElement) as ArrowTargetLike | null
      if (shouldIgnoreArrowTarget(activeTarget)) return

      event.preventDefault()
      if (event.key === 'ArrowRight') {
        onNext()
      } else {
        onPrevious()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onNext, onPrevious])
}
