export type Rack3DEnvironment = {
  reducedMotion: boolean
  webglSupported: boolean
}

export function canUse3DRack(env: Rack3DEnvironment): boolean {
  return !env.reducedMotion && env.webglSupported
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) return false
    const loseContext = gl.getExtension('WEBGL_lose_context')
    loseContext?.loseContext()
    return true
  } catch {
    return false
  }
}

export function shouldLoad3DRack(): boolean {
  if (prefersReducedMotion()) return false
  return canUse3DRack({
    reducedMotion: false,
    webglSupported: detectWebGLSupport(),
  })
}
