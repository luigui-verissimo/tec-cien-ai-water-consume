import { useEffect, useRef, useState } from 'react'

export const OPENING_QUESTION = 'Como uma IA realmente funciona?'
export type OpeningPhase = 'idle' | 'typing' | 'ready'

export function useOpening() {
  const [phase, setPhase] = useState<OpeningPhase>('idle')
  const [text, setText] = useState('')
  const phaseRef = useRef<OpeningPhase>('idle')
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  function clearTimer() {
    if (timer.current !== null) clearInterval(timer.current)
    timer.current = null
  }
  function finish() {
    if (phaseRef.current !== 'typing') return
    clearTimer()
    phaseRef.current = 'ready'
    setText(OPENING_QUESTION)
    setPhase('ready')
  }
  function start() {
    if (phaseRef.current !== 'idle') return
    phaseRef.current = 'typing'
    setPhase('typing')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish()
      return
    }
    let length = 0
    timer.current = setInterval(() => {
      length += 1
      setText(OPENING_QUESTION.slice(0, length))
      if (length >= OPENING_QUESTION.length) finish()
    }, 60)
  }
  function reset() {
    clearTimer()
    phaseRef.current = 'idle'
    setText('')
    setPhase('idle')
  }
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => { if (preference.matches) finish() }
    preference.addEventListener('change', onChange)
    return () => {
      clearTimer()
      preference.removeEventListener('change', onChange)
    }
  }, [])
  return { phase, text, start, finish, reset }
}
