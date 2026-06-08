import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 1200

export default function ParticleField({ isDark = true }) {
  const pointsRef = useRef()

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const colors    = new Float32Array(PARTICLE_COUNT * 3)
    const sizes     = new Float32Array(PARTICLE_COUNT)

    // Dark: plasma orange + cyan + dim ash
    // Light: warm amber + deep teal + soft gray
    const c1 = new THREE.Color(isDark ? '#FF4D00' : '#D93800')
    const c2 = new THREE.Color(isDark ? '#00E5FF' : '#006E9C')
    const c3 = new THREE.Color(isDark ? '#3A3A3A' : '#AAAAAA')

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi   = Math.acos(2 * Math.random() - 1)
      const r     = 4 + Math.random() * 8
      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)

      const roll = Math.random()
      const col  = roll < 0.15 ? c1 : roll < 0.30 ? c2 : c3
      colors[i * 3]     = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b

      sizes[i] = 0.5 + Math.random() * 1.5
    }
    return { positions, colors, sizes }
  }, [isDark])

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02
      pointsRef.current.rotation.x += delta * 0.005
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[colors, 3]}    />
        <bufferAttribute attach="attributes-size"     args={[sizes, 1]}     />
      </bufferGeometry>
      <pointsMaterial
        size={0.04} vertexColors transparent
        opacity={isDark ? 0.6 : 0.4}
        sizeAttenuation depthWrite={false}
      />
    </points>
  )
}
