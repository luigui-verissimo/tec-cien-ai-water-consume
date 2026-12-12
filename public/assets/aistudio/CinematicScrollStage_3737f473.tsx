import { useEffect, useRef, useState } from 'react'

export type CinemaSceneId = 'chip' | 'servers' | 'processing' | 'energy-heat' | 'fans'

export type CinemaScene = {
  id: CinemaSceneId
  indexLabel: string
  label: string
  eyebrow: string
  title: string
  description: string
  note?: string
  start: number
  end: number
}

export const CINEMA_SCENES: readonly CinemaScene[] = [
  {
    id: 'chip',
    indexLabel: '01',
    label: 'Chip',
    eyebrow: '01 / CHIP',
    title: 'Tudo começa no silício.',
    description: 'Processadores executam bilhões de operações por segundo.',
    start: 0,
    end: 0.22,
  },
  {
    id: 'servers',
    indexLabel: '02',
    label: 'Servidores',
    eyebrow: '02 / SERVIDORES',
    title: 'Do chip ao corredor real.',
    description: 'Racks em data centers conectam milhares de máquinas.',
    start: 0.22,
    end: 0.45,
  },
  {
    id: 'processing',
    indexLabel: '03',
    label: 'Processamento',
    eyebrow: '03 / PROCESSAMENTO',
    title: 'Infraestrutura em carga ativa.',
    description: 'Cada solicitação aciona placas, memória e energia elétrica.',
    start: 0.45,
    end: 0.66,
  },
  {
    id: 'energy-heat',
    indexLabel: '04',
    label: 'Energia e calor',
    eyebrow: '04 / ENERGIA E CALOR',
    title: 'Eletricidade gera calor contínuo.',
    description: 'Sem retirada térmica, os servidores superaquecem.',
    note: 'Representação visual qualitativa · sem medição real',
    start: 0.66,
    end: 0.83,
  },
  {
    id: 'fans',
    indexLabel: '05',
    label: 'Ventoinhas',
    eyebrow: '05 / VENTOINHAS',
    title: 'Ventoinhas expulsam o ar quente.',
    description: 'Fluxo forçado remove o calor direto dos equipamentos.',
    start: 0.83,
    end: 1.0,
  },
]

type CinematicScrollStageProps = {
  onVideoError: () => void
  onOpenSchematic3D?: () => void
  schematicActive?: boolean
}

function clamp01(value: number): number {
  return Math.min(Math.max(value, 0), 1)
}

function mapRange(value: number, inMin: number, inMax: number, outMin: number, outMax: number): number {
  if (inMax <= inMin) return outMin
  const t = clamp01((value - inMin) / (inMax - inMin))
  return outMin + t * (outMax - outMin)
}

function setVideoTargetTime(video: HTMLVideoElement | null, targetSeconds: number) {
  if (!video || video.readyState < 2 || Number.isNaN(targetSeconds)) return
  const maxDuration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration - 0.05 : targetSeconds
  const clamped = Math.min(Math.max(targetSeconds, 0), maxDuration)
  if (Math.abs(video.currentTime - clamped) > 0.03) {
    video.currentTime = clamped
  }
}

export default function CinematicScrollStage({
  onVideoError,
  onOpenSchematic3D,
  schematicActive = false,
}: CinematicScrollStageProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const chipVideoRef = useRef<HTMLVideoElement>(null)
  const corridorVideoRef = useRef<HTMLVideoElement>(null)
  const fansVideoRef = useRef<HTMLVideoElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const thermalWashRef = useRef<HTMLDivElement>(null)
  const hudLayerRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLParagraphElement>(null)

  const [activeSceneIndex, setActiveSceneIndex] = useState(0)
  const activeIndexRef = useRef(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let targetProgress = 0
    let smoothProgress = 0
    let rafId: number | null = null

    const computeScrollTarget = () => {
      const rect = track.getBoundingClientRect()
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1)
      const scrolled = clamp01(-rect.top / scrollable)
      targetProgress = scrolled
    }

    const applySceneVisuals = (progress: number) => {
      const sceneIndex = CINEMA_SCENES.findIndex(
        (scene, idx) => progress < scene.end || idx === CINEMA_SCENES.length - 1,
      )
      const resolvedIndex = sceneIndex === -1 ? 0 : sceneIndex
      if (resolvedIndex !== activeIndexRef.current) {
        activeIndexRef.current = resolvedIndex
        setActiveSceneIndex(resolvedIndex)
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(progress, 0.02)})`
      }
      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = `${1 - clamp01(progress * 10)}`
      }

      // Layer opacities for seamless cross-dissolves across the 5 scenes
      const chipOpacity =
        progress < 0.22
          ? 1
          : progress < 0.28
            ? 1 - mapRange(progress, 0.22, 0.28, 0, 1)
            : progress >= 0.42 && progress < 0.68
              ? progress < 0.48
                ? mapRange(progress, 0.42, 0.48, 0, 1)
                : progress > 0.62
                  ? 1 - mapRange(progress, 0.62, 0.68, 0, 1)
                  : 1
              : 0

      const corridorOpacity =
        progress >= 0.2 && progress <= 0.48
          ? progress < 0.27
            ? mapRange(progress, 0.2, 0.27, 0, 1)
            : progress > 0.42
              ? 1 - mapRange(progress, 0.42, 0.48, 0, 1)
              : 1
          : 0

      const fansOpacity =
        progress >= 0.62
          ? progress < 0.68
            ? mapRange(progress, 0.62, 0.68, 0, 1)
            : 1
          : 0

      const chipVideo = chipVideoRef.current
      const corridorVideo = corridorVideoRef.current
      const fansVideo = fansVideoRef.current

      if (chipVideo) {
        chipVideo.style.opacity = chipOpacity.toFixed(3)
        const scale =
          progress < 0.28
            ? mapRange(progress, 0, 0.28, 1.07, 1.0)
            : mapRange(progress, 0.42, 0.68, 1.02, 1.0)
        chipVideo.style.transform = `scale(${scale.toFixed(4)})`
        const chipTime =
          progress < 0.35
            ? mapRange(progress, 0, 0.26, 0.1, 3.1)
            : mapRange(progress, 0.43, 0.67, 2.2, 8.2)
        setVideoTargetTime(chipVideo, chipTime)
      }

      if (corridorVideo) {
        corridorVideo.style.opacity = corridorOpacity.toFixed(3)
        const scale = mapRange(progress, 0.2, 0.48, 1.0, 1.08)
        corridorVideo.style.transform = `scale(${scale.toFixed(4)})`
        setVideoTargetTime(corridorVideo, mapRange(progress, 0.2, 0.48, 0.2, 8.6))
      }

      if (fansVideo) {
        fansVideo.style.opacity = fansOpacity.toFixed(3)
        const scale = mapRange(progress, 0.62, 1.0, 1.0, 1.06)
        fansVideo.style.transform = `scale(${scale.toFixed(4)})`
        setVideoTargetTime(fansVideo, mapRange(progress, 0.62, 1.0, 0.4, 8.7))
      }

      if (hudLayerRef.current) {
        const hudOpacity =
          progress >= 0.44 && progress <= 0.68
            ? progress < 0.5
              ? mapRange(progress, 0.44, 0.5, 0, 1)
              : progress > 0.62
                ? 1 - mapRange(progress, 0.62, 0.68, 0, 1)
                : 1
            : 0
        hudLayerRef.current.style.opacity = hudOpacity.toFixed(3)
      }

      if (thermalWashRef.current) {
        const thermalOpacity =
          progress >= 0.64
            ? progress < 0.74
              ? mapRange(progress, 0.64, 0.74, 0, 0.9)
              : progress > 0.85
                ? mapRange(progress, 0.85, 1.0, 0.9, 0.45)
                : 0.9
            : 0
        thermalWashRef.current.style.opacity = thermalOpacity.toFixed(3)
      }
    }

    const tick = () => {
      if (reducedMotion) {
        smoothProgress = targetProgress
      } else {
        smoothProgress += (targetProgress - smoothProgress) * 0.14
        if (Math.abs(targetProgress - smoothProgress) < 0.0005) {
          smoothProgress = targetProgress
        }
      }
      applySceneVisuals(smoothProgress)
      rafId = requestAnimationFrame(tick)
    }

    computeScrollTarget()
    applySceneVisuals(targetProgress)
    rafId = requestAnimationFrame(tick)

    window.addEventListener('scroll', computeScrollTarget, { passive: true })
    window.addEventListener('resize', computeScrollTarget, { passive: true })

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', computeScrollTarget)
      window.removeEventListener('resize', computeScrollTarget)
    }
  }, [])

  const jumpToScene = (scene: CinemaScene) => {
    const track = trackRef.current
    if (!track) return
    const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1)
    const midProgress = scene.indexLabel === '05' ? 0.96 : (scene.start + scene.end) * 0.5
    const trackTop = track.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: trackTop + midProgress * scrollable,
      behavior: 'smooth',
    })
  }

  const activeScene = CINEMA_SCENES[activeSceneIndex]

  return (
    <section
      ref={trackRef}
      className="cinema-scroll-track"
      aria-label="Narrativa visual da infraestrutura física até as ventoinhas"
    >
      <div className="cinema-sticky-stage">
        <div className="cinema-video-stack" aria-hidden="true">
          <video
            ref={chipVideoRef}
            className="cinema-video"
            src="/media/chip-to-rack.mp4"
            muted
            playsInline
            preload="auto"
            onError={onVideoError}
          />
          <video
            ref={corridorVideoRef}
            className="cinema-video"
            src="/media/datacenter-corridor.mp4"
            muted
            playsInline
            preload="auto"
            onError={onVideoError}
          />
          <video
            ref={fansVideoRef}
            className="cinema-video"
            src="/media/server-to-fans.mp4"
            muted
            playsInline
            preload="auto"
            onError={onVideoError}
          />
          <div ref={hudLayerRef} className="cinema-hud-layer">
            <span className="hud-badge">Processamento paralelo ativo</span>
            <div className="hud-reticle" />
          </div>
          <div ref={thermalWashRef} className="cinema-thermal-wash" />
          <div className="cinema-vignette" />
        </div>

        <div className="cinema-overlay">
          <div className="cinema-caption-card" key={activeScene.id}>
            <p className="cinema-eyebrow">{activeScene.eyebrow}</p>
            <h2 className="cinema-title">{activeScene.title}</h2>
            <p className="cinema-description">{activeScene.description}</p>
            {activeScene.note && <p className="cinema-note">{activeScene.note}</p>}
          </div>

          <div className="cinema-controls-bar">
            <nav className="cinema-rail" aria-label="Cenas da infraestrutura física">
              {CINEMA_SCENES.map((scene, index) => (
                <button
                  key={scene.id}
                  type="button"
                  className={index === activeSceneIndex ? 'cinema-rail-btn is-active' : 'cinema-rail-btn'}
                  aria-current={index === activeSceneIndex ? 'step' : undefined}
                  onClick={() => jumpToScene(scene)}
                >
                  <span className="rail-num">{scene.indexLabel}</span>
                  <span className="rail-label">{scene.label}</span>
                </button>
              ))}
            </nav>

            <div className="cinema-meta-actions">
              {onOpenSchematic3D && (
                <button
                  type="button"
                  className="cinema-schematic-btn"
                  aria-pressed={schematicActive}
                  onClick={onOpenSchematic3D}
                >
                  {schematicActive ? 'Fechar esquema 3D' : 'Esquema 3D'}
                </button>
              )}
              <p ref={scrollHintRef} className="cinema-scroll-hint">
                Role para avançar ↓
              </p>
            </div>
          </div>

          <div className="cinema-progress-track" aria-hidden="true">
            <div ref={progressBarRef} className="cinema-progress-fill" />
          </div>
        </div>
      </div>
    </section>
  )
}
