import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { code } from './code'

// All motion happens by mutating refs in useFrame, so React never re-renders per frame.
function useCodeScreen() {
  const { canvas, texture } = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 640
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    return { canvas, texture }
  }, [])
  const last = useRef(-1)
  useEffect(() => () => texture.dispose(), [texture])

  useFrame(({ clock }) => {
    // Type the file, hold it, then start again. Redraw only when the text changes.
    const step = Math.floor(clock.elapsedTime * 22) % (code.length + 90)
    const n = Math.min(step, code.length)
    if (n === last.current) return
    last.current = n
    const g = canvas.getContext('2d')!
    g.fillStyle = '#0c0c0f'
    g.fillRect(0, 0, 1024, 640)
    g.fillStyle = '#17171c'
    g.fillRect(0, 0, 1024, 62)
    g.font = '26px monospace'
    g.fillStyle = '#e4e4e7'
    g.fillText('Developer.java', 32, 40)
    g.fillStyle = '#f0474d'
    g.fillRect(24, 59, 210, 3)
    g.font = '30px monospace'
    const lines = code.slice(0, n).split('\n')
    lines.forEach((line, i) => {
      const y = 112 + i * 43
      g.fillStyle = '#52525b'
      g.fillText(String(i + 1).padStart(2, ' '), 22, y)
      let x = 92
      for (const part of line.split(/("[^"]*"?|\b(?:public|class|int|String)\b)/)) {
        g.fillStyle = part.startsWith('"') ? '#fca5a5' : /^(public|class|int|String)$/.test(part) ? '#f0474d' : '#e4e4e7'
        g.fillText(part, x, y)
        x += g.measureText(part).width
      }
      if (i === lines.length - 1) g.fillRect(x + 2, y - 26, 14, 32)
    })
    texture.needsUpdate = true
  })
  return texture
}

const keys = Array.from({ length: 5 }, (_, r) => Array.from({ length: 13 }, (_, c) => [(c - 6) * 0.25, -0.68 + r * 0.23] as const)).flat()

function Laptop() {
  const group = useRef<THREE.Group>(null)
  const screen = useCodeScreen()

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const { x, y } = pointer
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, -0.26 + x * 0.3, 3, dt)
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, 0.2 - y * 0.15, 3, dt)
    }
    const cam = state.camera
    cam.position.x = THREE.MathUtils.damp(cam.position.x, x * 0.3, 2, dt)
    cam.position.y = THREE.MathUtils.damp(cam.position.y, 0.5 + y * 0.2, 2, dt)
    cam.lookAt(0, 0, 0)
  })

  const body = <meshStandardMaterial color="#9a9aa6" metalness={0.85} roughness={0.34} />
  return (
    <group ref={group} rotation={[0.2, -0.32, 0]} scale={1.22}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
        <group position={[0, -0.85, 0.15]}>
          <RoundedBox args={[3.6, 0.14, 2.3]} radius={0.06}>{body}</RoundedBox>
          {keys.map(([kx, kz]) => (
            <mesh key={`${kx},${kz}`} position={[kx, 0.08, kz]}>
              <boxGeometry args={[0.2, 0.035, 0.18]} />
              <meshStandardMaterial color="#34343c" roughness={0.5} />
            </mesh>
          ))}
          <mesh position={[0, 0.073, 0.73]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.1, 0.55]} />
            <meshStandardMaterial color="#4a4a53" metalness={0.8} roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.02, 1.155]}>
            <boxGeometry args={[3.2, 0.025, 0.01]} />
            <meshBasicMaterial color="#f0474d" />
          </mesh>
          {/* Lid, hinged at the back edge and leaning slightly away. */}
          <group position={[0, 0.07, -1.12]} rotation={[-0.2, 0, 0]}>
            <RoundedBox args={[3.6, 2.3, 0.1]} radius={0.045} position={[0, 1.15, 0]}>{body}</RoundedBox>
            <mesh position={[0, 1.15, 0.053]}>
              <planeGeometry args={[3.44, 2.15]} />
              <meshBasicMaterial map={screen} toneMapped={false} />
            </mesh>
          </group>
        </group>
      </Float>
    </group>
  )
}

function Particles({ count = 450 }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    // Seeded so the layout is stable between renders.
    let s = 7
    const rand = () => (s = (s * 16807) % 2147483647) / 2147483647
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.2 + rand() * 2.6
      const t = rand() * Math.PI * 2
      const p = Math.acos(2 * rand() - 1)
      a.set([r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t)], i * 3)
    }
    return a
  }, [count])
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += Math.min(d, 0.05) * 0.035
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#e5383b" size={0.025} transparent opacity={0.75} depthWrite={false} />
    </points>
  )
}

// Window-wide pointer (-1..1), so the object reacts even over the text column.
const pointer = { x: 0, y: 0 }
window.addEventListener(
  'pointermove',
  (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
  },
  { passive: true },
)

export default function Scene({ active, onLost }: { active: boolean; onLost: () => void }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.5, 7], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 4, 5]} intensity={1.6} />
      <pointLight position={[-4, -2, 2]} intensity={40} color="#c1121f" />
      <Laptop />
      <Particles />
      {/* Built from light panels, so no HDR file is downloaded. */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.5} position={[0, 4, 2]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={4} color="#c1121f" position={[-5, 0, 1]} scale={[2, 6, 1]} />
        <Lightformer form="ring" intensity={2} position={[4, -1, 4]} scale={2} />
      </Environment>
    </Canvas>
  )
}
