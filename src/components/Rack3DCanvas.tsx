import { useEffect, useRef } from 'react'
import { createFirstRackScene } from '../scene/FirstRackScene'

type Rack3DCanvasProps = {
  onFallback: () => void
}

export default function Rack3DCanvas({ onFallback }: Rack3DCanvasProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = stageRef.current
    if (!canvas || !stage) return

    let controller: ReturnType<typeof createFirstRackScene> | null = null
    try {
      controller = createFirstRackScene(canvas, { onContextLost: onFallback })
    } catch {
      onFallback()
      return
    }

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(entries => {
            const entry = entries[0]
            if (!entry || !controller) return
            controller.resize(entry.contentRect.width, entry.contentRect.height)
          })
        : null

    observer?.observe(stage)

    return () => {
      observer?.disconnect()
      controller?.dispose()
    }
  }, [onFallback])

  return (
    <div className="rack-3d-stage" ref={stageRef}>
      <canvas className="rack-3d-canvas" ref={canvasRef} aria-hidden="true" />
      <span className="rack-caption">Processamento → calor → refrigeração</span>
    </div>
  )
}
