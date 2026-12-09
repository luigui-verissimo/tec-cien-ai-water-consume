import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  EdgesGeometry,
  GridHelper,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'

export type FirstRackSceneOptions = {
  onContextLost?: () => void
}

export type FirstRackSceneController = {
  resize: (width: number, height: number) => void
  dispose: () => void
}

const CAMERA_START = new Vector3(3.4, 2.2, 4.9)
const CAMERA_TARGET = new Vector3(2.35, 1.55, 3.65)
const LOOK_AT_POINT = new Vector3(0, 0.12, 0)

function buildRackModel(): { group: Group; thermalLight: PointLight } {
  const group = new Group()

  const cabinetMaterial = new MeshStandardMaterial({
    color: new Color('#102138'),
    metalness: 0.45,
    roughness: 0.52,
  })
  const cabinetEdgeMaterial = new LineBasicMaterial({
    color: new Color('#5d97d8'),
    transparent: true,
    opacity: 0.75,
  })
  const bayMaterial = new MeshStandardMaterial({
    color: new Color('#091322'),
    metalness: 0.25,
    roughness: 0.78,
  })
  const bladeMaterial = new MeshStandardMaterial({
    color: new Color('#1c385c'),
    metalness: 0.55,
    roughness: 0.38,
  })
  const bladeTrimMaterial = new LineBasicMaterial({
    color: new Color('#84bfff'),
    transparent: true,
    opacity: 0.55,
  })
  const ledCyanMaterial = new MeshStandardMaterial({
    color: new Color('#9eead6'),
    emissive: new Color('#9eead6'),
    emissiveIntensity: 1.4,
    roughness: 0.2,
  })
  const ledAmberMaterial = new MeshStandardMaterial({
    color: new Color('#ffd39b'),
    emissive: new Color('#ffab5c'),
    emissiveIntensity: 1.35,
    roughness: 0.25,
  })

  const cabinetGeometry = new BoxGeometry(1.18, 2.15, 1.02)
  const cabinet = new Mesh(cabinetGeometry, cabinetMaterial)
  cabinet.position.y = 0.08
  group.add(cabinet)

  const cabinetEdges = new LineSegments(new EdgesGeometry(cabinetGeometry), cabinetEdgeMaterial)
  cabinet.add(cabinetEdges)

  const bayGeometry = new BoxGeometry(1.02, 1.9, 0.08)
  const frontBay = new Mesh(bayGeometry, bayMaterial)
  frontBay.position.set(0, 0.08, 0.49)
  group.add(frontBay)

  const bladeGeometry = new BoxGeometry(0.94, 0.2, 0.86)
  const bladeEdgeGeometry = new EdgesGeometry(bladeGeometry)
  const ledGeometry = new BoxGeometry(0.055, 0.038, 0.03)
  const thermalBarGeometry = new BoxGeometry(0.24, 0.03, 0.03)

  const bladeCount = 6
  const startY = -0.68
  const spacing = 0.3

  for (let i = 0; i < bladeCount; i += 1) {
    const blade = new Mesh(bladeGeometry, bladeMaterial)
    blade.position.set(0, startY + i * spacing, 0.08)
    group.add(blade)

    const bladeEdges = new LineSegments(bladeEdgeGeometry, bladeTrimMaterial)
    blade.add(bladeEdges)

    const statusLed = new Mesh(ledGeometry, ledCyanMaterial)
    statusLed.position.set(0.36, 0.03, 0.44)
    blade.add(statusLed)

    const thermalIndicator = new Mesh(thermalBarGeometry, ledAmberMaterial)
    thermalIndicator.position.set(-0.24, -0.02, 0.44)
    blade.add(thermalIndicator)
  }

  const basePlinth = new Mesh(
    new BoxGeometry(1.36, 0.1, 1.2),
    new MeshStandardMaterial({
      color: new Color('#0c1729'),
      metalness: 0.3,
      roughness: 0.65,
    }),
  )
  basePlinth.position.y = -1.04
  group.add(basePlinth)

  const floorGrid = new GridHelper(4.8, 12, 0x3a6aa3, 0x183152)
  floorGrid.position.y = -1.09
  group.add(floorGrid)

  const thermalLight = new PointLight(0xffb56b, 1.5, 5.5)
  thermalLight.position.set(-1.15, 0.25, 1.35)
  group.add(thermalLight)

  return { group, thermalLight }
}

export function createFirstRackScene(
  canvas: HTMLCanvasElement,
  options: FirstRackSceneOptions = {},
): FirstRackSceneController {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'default',
  })
  renderer.setClearColor(0x000000, 0)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))

  const scene = new Scene()

  const initialWidth = Math.max(canvas.clientWidth, 1)
  const initialHeight = Math.max(canvas.clientHeight, 1)
  const camera = new PerspectiveCamera(36, initialWidth / initialHeight, 0.1, 30)
  camera.position.copy(CAMERA_START)
  camera.lookAt(LOOK_AT_POINT)

  const ambientLight = new AmbientLight(0xbdd7ff, 0.9)
  scene.add(ambientLight)

  const keyLight = new DirectionalLight(0xe4f0ff, 1.75)
  keyLight.position.set(3.2, 4.5, 4.0)
  scene.add(keyLight)

  const rimLight = new DirectionalLight(0x74b4ff, 1.15)
  rimLight.position.set(-3.4, 2.2, -2.5)
  scene.add(rimLight)

  const { group: rackGroup, thermalLight } = buildRackModel()
  rackGroup.rotation.y = -0.22
  scene.add(rackGroup)

  let animationFrameId: number | null = null
  let isDisposed = false
  let elapsed = 0
  let lastTimestamp = performance.now()
  let introProgress = 0

  function resize(width: number, height: number) {
    if (isDisposed || width <= 0 || height <= 0) return
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
  }

  resize(initialWidth, initialHeight)

  function stopLoop() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId)
      animationFrameId = null
    }
  }

  function renderFrame(now: number) {
    if (isDisposed || document.hidden) {
      animationFrameId = null
      return
    }

    const delta = Math.min((now - lastTimestamp) / 1000, 0.05)
    lastTimestamp = now
    elapsed += delta
    introProgress = Math.min(introProgress + delta * 1.1, 1)

    // Ease-out guided camera arrival without free orbit controls.
    const eased = 1 - Math.pow(1 - introProgress, 3)
    camera.position.lerpVectors(CAMERA_START, CAMERA_TARGET, eased)
    camera.position.x += Math.sin(elapsed * 0.45) * 0.08 * eased
    camera.position.y += Math.cos(elapsed * 0.35) * 0.03 * eased
    camera.lookAt(LOOK_AT_POINT)

    thermalLight.intensity = 1.35 + Math.sin(elapsed * 1.6) * 0.2

    renderer.render(scene, camera)
    animationFrameId = requestAnimationFrame(renderFrame)
  }

  function startLoop() {
    if (isDisposed || document.hidden || animationFrameId !== null) return
    lastTimestamp = performance.now()
    animationFrameId = requestAnimationFrame(renderFrame)
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      stopLoop()
    } else {
      startLoop()
    }
  }

  function handleContextLost(event: Event) {
    event.preventDefault()
    stopLoop()
    options.onContextLost?.()
  }

  document.addEventListener('visibilitychange', handleVisibilityChange)
  canvas.addEventListener('webglcontextlost', handleContextLost)

  renderer.render(scene, camera)
  startLoop()

  function dispose() {
    if (isDisposed) return
    isDisposed = true
    stopLoop()
    document.removeEventListener('visibilitychange', handleVisibilityChange)
    canvas.removeEventListener('webglcontextlost', handleContextLost)

    const disposedGeometries = new Set<unknown>()
    const disposedMaterials = new Set<unknown>()

    scene.traverse(object => {
      if ('geometry' in object && object.geometry && typeof object.geometry === 'object' && 'dispose' in object.geometry) {
        if (!disposedGeometries.has(object.geometry)) {
          disposedGeometries.add(object.geometry)
          ;(object.geometry as { dispose: () => void }).dispose()
        }
      }
      if ('material' in object && object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material]
        for (const material of materials) {
          if (material && typeof material === 'object' && 'dispose' in material && !disposedMaterials.has(material)) {
            disposedMaterials.add(material)
            ;(material as { dispose: () => void }).dispose()
          }
        }
      }
    })

    renderer.dispose()
  }

  return { resize, dispose }
}
