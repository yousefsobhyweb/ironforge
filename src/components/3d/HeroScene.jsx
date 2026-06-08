import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, AdaptiveEvents, Preload } from '@react-three/drei'
import FitnessOrb from './FitnessOrb'
import ParticleField from './ParticleField'

function SceneFallback() {
  return (
    <mesh>
      <icosahedronGeometry args={[1.4, 1]} />
      <meshBasicMaterial color="#FF4D00" wireframe />
    </mesh>
  )
}

export default function HeroScene({ mouseXY, isDark = true }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 2]}
      frameloop="always"
      style={{ background: 'transparent' }}
    >
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
      <Suspense fallback={null}>
        <ParticleField isDark={isDark} />
      </Suspense>
      <Suspense fallback={<SceneFallback />}>
        <FitnessOrb mouseXY={mouseXY} isDark={isDark} />
      </Suspense>
      <Preload all />
    </Canvas>
  )
}
