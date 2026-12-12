import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../scene/detectWebGL'

export type VideoVariant = 'chip-to-rack' | 'datacenter-corridor' | 'server-to-fans'

type CinematicVideoProps = {
  src: string
  variant: VideoVariant
  ariaLabel: string
  caption: string
  className?: string
  scrollScale?: number
}

function useMediaAvailable(src: string): boolean {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    let cancelled = false
    if (typeof fetch !== 'function') return

    fetch(src, { method: 'HEAD' })
      .then(response => {
        if (cancelled) return
        const contentType = response.headers.get('content-type') || ''
        setAvailable(response.ok && contentType.startsWith('video/'))
      })
      .catch(() => {
        if (!cancelled) setAvailable(false)
      })

    return () => {
      cancelled = true
    }
  }, [src])

  return available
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
}: CinematicVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaAvailable = useMediaAvailable(src)
  const [playbackFailed, setPlaybackFailed] = useState(false)
  const reducedMotion = prefersReducedMotion()
  const shouldShowVideo = mediaAvailable && !playbackFailed

  useEffect(() => {
    const container = containerRef.current
    const video = videoRef.current
    if (!container || !video || !shouldShowVideo) return

    if (reducedMotion) {
      video.pause()
      return
    }

    if (typeof IntersectionObserver === 'undefined') {
      video.play().catch(() => {})
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries[0]?.isIntersecting ?? false
        if (visible) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [shouldShowVideo, reducedMotion])

  return (
    <figure className={`cinematic-media ${className}`} ref={containerRef} aria-label={ariaLabel}>
      <div className="cinematic-media-frame" style={{ transform: `scale(${scrollScale.toFixed(3)})` }}>
        {shouldShowVideo ? (
          <video
            ref={videoRef}
            className="cinematic-video"
            src={src}
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setPlaybackFailed(true)}
          />
        ) : (
          <SchematicBackdrop variant={variant} />
        )}
        <div className="cinematic-media-scrim" aria-hidden="true" />
      </div>
      <figcaption className="cinematic-media-caption">{caption}</figcaption>
    </figure>
  )
}
