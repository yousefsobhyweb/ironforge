import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Icosahedron } from '@react-three/drei'
import * as THREE from 'three'

/* ─────────────────────────────────────────────────────────────────────────
   FitnessOrb — theme-aware
   isDark  → neon plasma core, cyan rings, dark particle field
   isLight → warm metallic core, amber rings, bright reflective surface
   ───────────────────────────────────────────────────────────────────────── */

function EnergyRing({ color, tiltX = 0, tiltZ = 0, speed = 1, radius = 2.2, tube = 0.015 }) {
  const ref = useRef()
  useFrame((_, delta) => { if (ref.current) ref.current.rotation.z += delta * speed })
  return (
    <mesh ref={ref} rotation={[tiltX, 0, tiltZ]}>
      <torusGeometry args={[radius, tube, 4, 128]} />
      <meshBasicMaterial color={color} transparent opacity={0.7} />
    </mesh>
  )
}

function OrbitParticle({ radius, speed, offset, color, size = 0.05 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * radius
      ref.current.position.y = Math.sin(t * 0.7) * radius * 0.4
      ref.current.position.z = Math.sin(t) * radius
    }
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

function OrbitLight({ radius, speed, offset, color, intensity = 3 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * radius
      ref.current.position.y = Math.sin(t * 0.5) * radius * 0.5
      ref.current.position.z = Math.sin(t) * radius
    }
  })
  return <pointLight ref={ref} color={color} intensity={intensity} distance={8} />
}

export default function FitnessOrb({ mouseXY = { x: 0, y: 0 }, isDark = true }) {
  const groupRef = useRef()
  const coreRef  = useRef()

  // Theme-driven colors
  const colors = useMemo(() => isDark ? {
    core:      '#FF4D00',
    coreEmit:  '#FF2000',
    ring1:     '#FF4D00',
    ring2:     '#00E5FF',
    ring3:     '#FF8C42',
    p1:        '#FF4D00',
    p2:        '#00E5FF',
    p3:        '#FF8C42',
    p4:        '#ffffff',
    light1:    '#FF4D00',
    light2:    '#00E5FF',
    light3:    '#FF8C42',
    wireframe: '#00E5FF',
    ambient:   0.2,
    l1i: 4, l2i: 3, l3i: 2,
    metalness: 0.9, roughness: 0.1, emissiveInt: 0.4,
  } : {
    core:      '#FF8C42',
    coreEmit:  '#FF6000',
    ring1:     '#D93800',
    ring2:     '#006E9C',
    ring3:     '#FF8C00',
    p1:        '#D93800',
    p2:        '#006E9C',
    p3:        '#FF8C00',
    p4:        '#CCCCCC',
    light1:    '#FF8C00',
    light2:    '#FFD080',
    light3:    '#FF6030',
    wireframe: '#006E9C',
    ambient:   1.2,
    l1i: 3, l2i: 2, l3i: 1.5,
    metalness: 0.6, roughness: 0.3, emissiveInt: 0.2,
  }, [isDark])

  const wireframeGeometry = useMemo(() => new THREE.IcosahedronGeometry(1.5, 1), [])

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseXY.x * 0.6, 0.04)
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouseXY.y * 0.4, 0.04)
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.1
      coreRef.current.rotation.z += delta * 0.07
      coreRef.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.03)
    }
  })

  return (
    <group ref={groupRef}>
      <ambientLight intensity={colors.ambient} color="#ffffff" />
      <OrbitLight radius={3.5} speed={0.4}  offset={0}           color={colors.light1} intensity={colors.l1i} />
      <OrbitLight radius={3.0} speed={-0.3} offset={Math.PI}     color={colors.light2} intensity={colors.l2i} />
      <OrbitLight radius={2.5} speed={0.6}  offset={Math.PI / 2} color={colors.light3} intensity={colors.l3i} />

      {/* Core */}
      <Icosahedron ref={coreRef} args={[1.4, 4]}>
        <MeshDistortMaterial
          color={colors.core}
          emissive={colors.coreEmit}
          emissiveIntensity={colors.emissiveInt}
          metalness={colors.metalness}
          roughness={colors.roughness}
          distort={0.25} speed={2}
          transparent opacity={0.95}
        />
      </Icosahedron>

      {/* Inner wireframe */}
      <mesh geometry={wireframeGeometry} rotation={[0.3, 0.5, 0.1]}>
        <meshBasicMaterial color={colors.wireframe} wireframe transparent opacity={0.08} />
      </mesh>

      {/* Outer shell */}
      <Icosahedron args={[1.65, 2]}>
        <meshBasicMaterial color={colors.core} wireframe transparent opacity={0.06} />
      </Icosahedron>

      {/* Rings */}
      <EnergyRing color={colors.ring1} tiltX={Math.PI / 2}  tiltZ={0}           speed={0.8}   radius={2.2} tube={0.018} />
      <EnergyRing color={colors.ring2} tiltX={Math.PI / 3}  tiltZ={Math.PI / 4} speed={-0.5}  radius={2.5} tube={0.012} />
      <EnergyRing color={colors.ring3} tiltX={Math.PI / 6}  tiltZ={-Math.PI/3}  speed={0.35}  radius={2.8} tube={0.008} />

      {/* Particles */}
      <OrbitParticle radius={2.4} speed={1.2}  offset={0}              color={colors.p1} size={0.06} />
      <OrbitParticle radius={2.8} speed={-0.8} offset={Math.PI * 0.66} color={colors.p2} size={0.05} />
      <OrbitParticle radius={3.0} speed={0.6}  offset={Math.PI * 1.33} color={colors.p3} size={0.04} />
      <OrbitParticle radius={2.2} speed={-1.4} offset={Math.PI * 0.33} color={colors.p4} size={0.035} />
    </group>
  )
}
