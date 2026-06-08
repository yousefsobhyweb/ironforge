import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * useMouseParallax
 * Returns normalized mouse position { x, y } in range [-1, 1]
 * with lerp smoothing for buttery camera/parallax effects.
 *
 * @param {number} smoothing - lerp factor (0.01 = very smooth, 0.1 = responsive)
 * @returns {{ x: number, y: number }} normalized & smoothed mouse position
 */
export function useMouseParallax(smoothing = 0.05) {
  // Raw mouse position (updated immediately on mousemove)
  const rawRef = useRef({ x: 0, y: 0 })

  // Smoothed position (lerped in rAF loop)
  const [smooth, setSmooth] = useState({ x: 0, y: 0 })
  const smoothRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)

  // Handle mouse movement — normalize to [-1, 1]
  const handleMouseMove = useCallback((e) => {
    rawRef.current = {
      x:  (e.clientX / window.innerWidth)  * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
    }
  }, [])

  // Animation loop — lerp smoothed toward raw
  useEffect(() => {
    const loop = () => {
      const dx = rawRef.current.x - smoothRef.current.x
      const dy = rawRef.current.y - smoothRef.current.y

      // Only update state if change is meaningful (avoid micro re-renders)
      if (Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        smoothRef.current = {
          x: smoothRef.current.x + dx * smoothing,
          y: smoothRef.current.y + dy * smoothing,
        }
        setSmooth({ ...smoothRef.current })
      }

      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [handleMouseMove, smoothing])

  return smooth
}
