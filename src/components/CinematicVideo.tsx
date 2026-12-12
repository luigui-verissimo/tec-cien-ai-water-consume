import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../scene/detectWebGL'

export type VideoVariant = 'chip-to-rack' | 'datacenter-corridor' | 'server-to-fans'

type CinematicVideoProps = {
  src: string
  variant: VideoVariant
  ariaLabel: string
  caption: string
  className?: string
  scrollScale?: number
  objectPosition?: string
  shouldPlay?: boolean
  isLocked?: boolean
  isCompleted?: boolean
  onVideoEnded?: () => void
  onSkip?: () => void
  onReplay?: () => void
  onVideoError?: () => void
}

let activeVideoElement: HTMLVideoElement | null = null

function pauseOtherVideos(current: HTMLVideoElement) {
  if (activeVideoElement && activeVideoElement !== current && !activeVideoElement.paused) {
    activeVideoElement.pause()
  }
  activeVideoElement = current
}

function formatSeconds(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const rounded = Math.floor(seconds)
  const mins = Math.floor(rounded / 60)
  const secs = rounded % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function SchematicBackdrop({ variant }: { variant: VideoVariant }) {
  if (variant === 'chip-to-rack') {
    return (
      <svg className="media-schematic" viewBox="0 0 960 540" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="chipGlow" cx="30%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#84bfff" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#0e2242" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#050b19" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="960" height="540" fill="url(#chipGlow)" />
        <g stroke="#5f97d9" strokeOpacity="0.24" strokeWidth="1" fill="none">
          <path d="M120 270 H360 L430 200 H680" className="trace-flow" />
          <path d="M120 300 H340 L420 350 H720" className="trace-flow" />
          <path d="M120 240 H310 L390 150 H640" className="trace-flow" />
        </g>
        <g stroke="#91bfff" strokeOpacity="0.45" fill="#091529">
          <rect x="140" y="195" width="150" height="150" rx="12" />
          <rect x="168" y="223" width="94" height="94" rx="6" fill="#0d2240" />
        </g>
        <g stroke="#78d8bd" strokeOpacity="0.38" fill="#081426">
          <rect x="590" y="110" width="230" height="320" rx="10" />
          <rect x="614" y="138" width="182" height="36" rx="4" />
          <rect x="614" y="188" width="182" height="36" rx="4" />
          <rect x="614" y="238" width="182" height="36" rx="4" />
          <rect x="614" y="288" width="182" height="36" rx="4" />
          <rect x="614" y="338" width="182" height="36" rx="4" />
        </g>
        <g fill="#ffd39b" opacity="0.85">
          <rect x="628" y="152" width="44" height="6" rx="3" />
          <rect x="628" y="202" width="58" height="6" rx="3" />
          <rect x="628" y="252" width="38" height="6" rx="3" />
          <rect x="628" y="302" width="64" height="6" rx="3" />
          <rect x="628" y="352" width="48" height="6" rx="3" />
        </g>
      </svg>
    )
  }

  if (variant === 'datacenter-corridor') {
    return (
      <svg className="media-schematic" viewBox="0 0 960 540" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="corridorDepth" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#091529" />
            <stop offset="50%" stopColor="#0e2444" />
            <stop offset="100%" stopColor="#050b19" />
          </linearGradient>
        </defs>
        <rect width="960" height="540" fill="url(#corridorDepth)" />
        <g stroke="#5f97d9" strokeOpacity="0.28" fill="none">
          <path d="M90 60 L390 210 L390 330 L90 480 Z" fill="#081326" />
          <path d="M870 60 L570 210 L570 330 L870 480 Z" fill="#081326" />
          <line x1="170" y1="100" x2="170" y2="440" />
          <line x1="255" y1="142" x2="255" y2="398" />
          <line x1="330" y1="180" x2="330" y2="360" />
          <line x1="790" y1="100" x2="790" y2="440" />
          <line x1="705" y1="142" x2="705" y2="398" />
          <line x1="630" y1="180" x2="630" y2="360" />
          <line x1="390" y1="330" x2="90" y2="480" />
          <line x1="570" y1="330" x2="870" y2="480" />
        </g>
        <g fill="#78d8bd" opacity="0.65">
          <circle cx="130" cy="180" r="3" />
          <circle cx="212" cy="205" r="2.5" />
          <circle cx="292" cy="226" r="2" />
          <circle cx="830" cy="180" r="3" />
          <circle cx="748" cy="205" r="2.5" />
          <circle cx="668" cy="226" r="2" />
        </g>
      </svg>
    )
  }

  return (
    <svg className="media-schematic" viewBox="0 0 960 540" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="thermalSwap" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#ffd39b" stopOpacity="0.26" />
          <stop offset="50%" stopColor="#84bfff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#78d8bd" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <rect width="960" height="540" fill="url(#thermalSwap)" />
      <g stroke="#ffd39b" strokeOpacity="0.45" strokeWidth="1.5" fill="none">
        <path d="M120 180 C280 180, 340 240, 500 240 C660 240, 720 180, 840 180" className="trace-flow" />
        <path d="M120 270 C280 270, 340 270, 500 270 C660 270, 720 270, 840 270" className="trace-flow" />
        <path d="M120 360 C280 360, 340 300, 500 300 C660 300, 720 360, 840 360" className="trace-flow" />
      </g>
      <g stroke="#78d8bd" strokeOpacity="0.5" fill="#081529">
        <circle cx="480" cy="270" r="88" />
        <circle cx="480" cy="270" r="56" strokeDasharray="10 8" />
        <circle cx="480" cy="270" r="16" fill="#78d8bd" fillOpacity="0.25" />
      </g>
    </svg>
  )
}

export default function CinematicVideo({
  src,
  variant,
  ariaLabel,
  caption,
  className = '',
  scrollScale = 1,
  objectPosition = 'center center',
  shouldPlay = false,
  isLocked = false,
  isCompleted = false,
  onVideoEnded,
  onSkip,
  onReplay,
  onVideoError,
}: CinematicVideoProps) {
  const containerRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const savedTimeRef = useRef<number>(0)

  const [shouldLoadSource, setShouldLoadSource] = useState(false)
  const [playbackFailed, setPlaybackFailed] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => prefersReducedMotion())
  const [manualPlayRequested, setManualPlayRequested] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasEnded, setHasEnded] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => {
      setReducedMotion(mediaQuery.matches)
      if (mediaQuery.matches && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause()
        setIsPlaying(false)
      }
    }
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  // Attach source ahead of entering viewport (or immediately when guided stage activates).
  useEffect(() => {
    if (shouldPlay && !shouldLoadSource) {
      setShouldLoadSource(true)
      return
    }
    const container = containerRef.current
    if (!container || shouldLoadSource) return

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadSource(true)
      return
    }

    const preloadObserver = new IntersectionObserver(
      entries => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadSource(true)
          preloadObserver.disconnect()
        }
      },
      { rootMargin: '600px 0px', threshold: 0 },
    )

    preloadObserver.observe(container)
    return () => preloadObserver.disconnect()
  }, [shouldLoadSource, shouldPlay])

  // Ensure muted/playsInline attributes and preload="auto" once source is attached.
  useEffect(() => {
    const video = videoRef.current
    if (!video || !shouldLoadSource) return
    video.defaultMuted = true
    video.muted = true
    video.playsInline = true
    video.preload = reducedMotion && !manualPlayRequested ? 'metadata' : 'auto'
  }, [shouldLoadSource, reducedMotion, manualPlayRequested])

  const attemptPlay = useCallback(() => {
    const video = videoRef.current
    if (!video || !shouldLoadSource || playbackFailed) return
    if (typeof document !== 'undefined' && document.hidden) return

    video.defaultMuted = true
    video.muted = true
    video.playsInline = true

    if (savedTimeRef.current > 0 && video.currentTime === 0 && savedTimeRef.current < (video.duration || Infinity)) {
      try {
        video.currentTime = savedTimeRef.current
      } catch {
        // Ignore seek errors before metadata finishes loading.
      }
    }

    pauseOtherVideos(video)
    if (video.paused) {
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false)
        })
      }
    }
  }, [shouldLoadSource, playbackFailed])

  // Synchronize actual video playback with guided stage state & tab visibility.
  useEffect(() => {
    const video = videoRef.current
    if (!video || !shouldLoadSource || playbackFailed) return

    const activePlayDesired = (shouldPlay && !reducedMotion) || manualPlayRequested

    if (activePlayDesired) {
      if (hasEnded && shouldPlay) {
        // Explicit replay resets to 0 and clears ended marker.
        setHasEnded(false)
        savedTimeRef.current = 0
        setCurrentTime(0)
        try {
          video.currentTime = 0
        } catch {
          // Ignore seek errors before metadata is loaded.
        }
      }
      attemptPlay()
    } else {
      if (!video.paused) {
        savedTimeRef.current = video.currentTime
        video.pause()
      }
      if (activeVideoElement === video) activeVideoElement = null
      setIsPlaying(false)
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (!video.paused) {
          savedTimeRef.current = video.currentTime
          video.pause()
        }
        setIsPlaying(false)
      } else if ((shouldPlay && !reducedMotion) || manualPlayRequested) {
        attemptPlay()
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [shouldPlay, shouldLoadSource, playbackFailed, reducedMotion, manualPlayRequested, hasEnded, attemptPlay])

  // Smoothly update playback progress bar while the MP4 is playing.
  useEffect(() => {
    if (!isPlaying) return
    let rafId = 0

    const tick = () => {
      const video = videoRef.current
      if (video) {
        const nextTime = video.currentTime
        savedTimeRef.current = nextTime
        setCurrentTime(nextTime)
        if (Number.isFinite(video.duration) && video.duration > 0) {
          setDuration(video.duration)
        }
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [isPlaying])

  const handleReplayClick = () => {
    const video = videoRef.current
    setHasEnded(false)
    savedTimeRef.current = 0
    setCurrentTime(0)
    if (video) {
      try {
        video.currentTime = 0
      } catch {
        // Ignore before metadata loads.
      }
    }
    if (reducedMotion) {
      setManualPlayRequested(true)
      setShouldLoadSource(true)
    } else {
      onReplay?.()
      attemptPlay()
    }
  }

  const handleSkipClick = () => {
    const video = videoRef.current
    if (video && !video.paused) {
      savedTimeRef.current = video.currentTime
      video.pause()
    }
    setManualPlayRequested(false)
    setIsPlaying(false)
    onSkip?.()
  }

  const progressRatio =
    hasEnded
      ? 1
      : duration > 0
        ? Math.min(Math.max(currentTime / duration, 0), 1)
        : 0

  const effectiveScale = reducedMotion ? 1 : scrollScale

  return (
    <figure className={`cinematic-media ${className}`} ref={containerRef} aria-label={ariaLabel}>
      <div className="cinematic-media-frame">
        {!playbackFailed ? (
          <video
            ref={videoRef}
            className="cinematic-video"
            src={shouldLoadSource ? src : undefined}
            muted
            playsInline
            preload="none"
            style={{
              objectPosition,
              transform: `scale(${effectiveScale.toFixed(3)})`,
            }}
            onLoadedMetadata={event => {
              const v = event.currentTarget
              if (Number.isFinite(v.duration) && v.duration > 0) {
                setDuration(v.duration)
              }
            }}
            onCanPlay={() => {
              if ((shouldPlay && !reducedMotion) || manualPlayRequested) {
                attemptPlay()
              }
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={event => {
              const v = event.currentTarget
              savedTimeRef.current = v.currentTime
              setCurrentTime(v.currentTime)
              if (Number.isFinite(v.duration) && v.duration > 0) {
                setDuration(v.duration)
              }
            }}
            onEnded={() => {
              setIsPlaying(false)
              setHasEnded(true)
              setManualPlayRequested(false)
              if (duration > 0) setCurrentTime(duration)
              if (activeVideoElement === videoRef.current) activeVideoElement = null
              onVideoEnded?.()
            }}
            onError={() => {
              if (!shouldLoadSource) return
              setPlaybackFailed(true)
              setIsPlaying(false)
              onVideoError?.()
            }}
          />
        ) : (
          <SchematicBackdrop variant={variant} />
        )}
        <div className="cinematic-media-scrim" aria-hidden="true" />
      </div>

      <div className="cinematic-guided-bar">
        <div
          className="cinematic-progress-track"
          role="progressbar"
          aria-label={`Progresso do vídeo: ${caption}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progressRatio * 100)}
        >
          <div
            className="cinematic-progress-fill"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>

        <div className="cinematic-guided-controls">
          <span className="cinematic-guided-status" aria-live="polite">
            {playbackFailed
              ? 'Vídeo indisponível · Navegação liberada'
              : reducedMotion && !isPlaying
                ? 'Movimento reduzido ativo · Navegação livre'
                : hasEnded
                  ? 'Vídeo concluído · Role para continuar ↓'
                  : isCompleted && !isPlaying
                    ? 'Etapa liberada · Role para continuar ↓'
                    : isPlaying || isLocked
                      ? `Reproduzindo · ${formatSeconds(currentTime)} / ${formatSeconds(duration || 10)}`
                      : 'Aguardando reprodução da etapa'}
          </span>

          <div className="cinematic-guided-actions">
            {isLocked && !playbackFailed && (
              <button type="button" className="guided-skip-button" onClick={handleSkipClick}>
                Pular vídeo <span aria-hidden="true">→</span>
              </button>
            )}
            {(hasEnded || isCompleted || (reducedMotion && !isPlaying)) && !playbackFailed && !isLocked && (
              <button type="button" className="guided-replay-button" onClick={handleReplayClick}>
                <span aria-hidden="true">↺ </span>
                {reducedMotion ? 'Reproduzir vídeo' : 'Ver novamente'}
              </button>
            )}
          </div>
        </div>
      </div>

      <figcaption className="cinematic-media-caption">{caption}</figcaption>
    </figure>
  )
}
