import { useRef, useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion'
import { useTheme } from 'next-themes'

/* ─────────────────────────────────────────────────────────────────────────
   ThemeToggle — Celestial Morph
   
   Dark mode  → Cracked Moon: cool cyan corona, crater details, cold glow
   Light mode → Plasma Sun:   radiating spikes, warm orange halo, heat shimmer
   
   On click:
   1. Burst ring erupts from toggle center
   2. Full-page radial wipe overlay expands from toggle position
   3. Theme flips — all Tailwind dark: classes apply
   4. Overlay fades out, revealing the new theme
   ───────────────────────────────────────────────────────────────────────── */

// ── Sun Ray SVG ────────────────────────────────────────────────────────────
function SunRays({ size = 44 }) {
  const rays = 12
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      className="absolute inset-0 animate-spin-slow"
      aria-hidden="true"
    >
      {Array.from({ length: rays }).map((_, i) => {
        const angle = (i / rays) * 360
        const isLong = i % 3 === 0
        const r1 = 18, r2 = isLong ? 22 : 20
        const rad = (angle * Math.PI) / 180
        const x1 = 22 + r1 * Math.cos(rad)
        const y1 = 22 + r1 * Math.sin(rad)
        const x2 = 22 + r2 * Math.cos(rad)
        const y2 = 22 + r2 * Math.sin(rad)
        return (
          <line
            key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="rgba(255,140,0,0.8)"
            strokeWidth={isLong ? 1.5 : 0.8}
            strokeLinecap="round"
          />
        )
      })}
    </svg>
  )
}

// ── Moon Craters ───────────────────────────────────────────────────────────
function MoonCraters() {
  const craters = [
    { cx: 14, cy: 12, r: 2.5, opacity: 0.3 },
    { cx: 24, cy: 18, r: 1.5, opacity: 0.2 },
    { cx: 18, cy: 26, r: 2,   opacity: 0.25 },
    { cx: 28, cy: 13, r: 1,   opacity: 0.15 },
    { cx: 12, cy: 22, r: 1.2, opacity: 0.2 },
  ]
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" className="absolute inset-0" aria-hidden="true">
      {craters.map((c, i) => (
        <circle
          key={i}
          cx={c.cx} cy={c.cy} r={c.r}
          fill="none"
          stroke={`rgba(150,220,255,${c.opacity})`}
          strokeWidth="1"
        />
      ))}
      {/* Moon terminator shadow */}
      <path
        d="M20,2 A18,18 0 0 0 20,38 A10,18 0 0 1 20,2"
        fill="rgba(0,30,60,0.25)"
      />
    </svg>
  )
}

// ── Page Transition Overlay ────────────────────────────────────────────────
function TransitionOverlay({ isAnimating, origin, targetTheme }) {
  const isDarkTarget = targetTheme === 'dark'

  return (
    <AnimatePresence>
      {isAnimating && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[9999] pointer-events-none"
          style={{
            background: isDarkTarget
              ? 'radial-gradient(circle, #0A0A0A 0%, #0A1A2A 60%, #0A0A0A 100%)'
              : 'radial-gradient(circle, #FFF8F0 0%, #F5F0E8 60%, #EDEAE0 100%)',
            // Radial wipe from toggle position
            clipPath: `circle(0% at ${origin.x}px ${origin.y}px)`,
          }}
          animate={{
            clipPath: `circle(200% at ${origin.x}px ${origin.y}px)`,
          }}
          exit={{ opacity: 0 }}
          transition={{
            clipPath: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
            opacity:  { duration: 0.4, delay: 0.3 },
          }}
        />
      )}
    </AnimatePresence>
  )
}

// ── Burst Ring ─────────────────────────────────────────────────────────────
function BurstRing({ isBursting, isDark }) {
  return (
    <AnimatePresence>
      {isBursting && (
        <motion.div
          key="burst"
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            border: `2px solid ${isDark ? '#00E5FF' : '#FF8C00'}`,
            boxShadow: isDark
              ? '0 0 20px rgba(0,229,255,0.8)'
              : '0 0 20px rgba(255,140,0,0.8)',
          }}
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 3.5, opacity: 0 }}
          exit={{}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      )}
    </AnimatePresence>
  )
}

// ── Main Toggle Component ──────────────────────────────────────────────────
export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [isBursting, setIsBursting] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [overlayOrigin, setOverlayOrigin] = useState({ x: 0, y: 0 })
  const [nextTheme, setNextTheme] = useState('light')
  const buttonRef = useRef(null)

  // Avoid hydration mismatch — render only after mount
  useEffect(() => { setMounted(true) }, [])

  const isDark = mounted ? resolvedTheme === 'dark' : true

  const handleToggle = useCallback(() => {
    if (isAnimating) return

    const target = isDark ? 'light' : 'dark'
    setNextTheme(target)

    // Get toggle button center position for radial wipe origin
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      setOverlayOrigin({
        x: rect.left + rect.width  / 2,
        y: rect.top  + rect.height / 2,
      })
    }

    // 1. Burst ring
    setIsBursting(true)
    setTimeout(() => setIsBursting(false), 600)

    // 2. Start overlay wipe
    setIsAnimating(true)

    // 3. Switch theme at midpoint of animation
    setTimeout(() => {
      setTheme(target)
    }, 350)

    // 4. End overlay
    setTimeout(() => {
      setIsAnimating(false)
    }, 900)
  }, [isDark, isAnimating, setTheme])

  // Spring-driven hover scale
  const scale = useMotionValue(1)
  const springScale = useSpring(scale, { stiffness: 300, damping: 20 })

  if (!mounted) {
    // Render a placeholder to prevent layout shift
    return <div className="w-11 h-11 rounded-full bg-steel border border-iron" aria-hidden="true" />
  }

  return (
    <>
      {/* ── Page Transition Overlay ──────────────────────────────── */}
      <TransitionOverlay
        isAnimating={isAnimating}
        origin={overlayOrigin}
        targetTheme={nextTheme}
      />

      {/* ── Toggle Button ────────────────────────────────────────── */}
      <motion.button
        ref={buttonRef}
        onClick={handleToggle}
        onHoverStart={() => scale.set(1.12)}
        onHoverEnd={() => scale.set(1)}
        onTapStart={() => scale.set(0.92)}
        onTap={() => scale.set(1)}
        style={{ scale: springScale }}
        className="relative w-11 h-11 rounded-full flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plasma focus-visible:ring-offset-2 focus-visible:ring-offset-void dark:focus-visible:ring-offset-void"
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={!isDark}
        disabled={isAnimating}
      >
        {/* Burst ring (erupts from toggle on click) */}
        <BurstRing isBursting={isBursting} isDark={isDark} />

        {/* ── Celestial body ──────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {isDark ? (
            /* ── MOON ──────────────────────────────────────────────── */
            <motion.div
              key="moon"
              className="relative w-9 h-9 rounded-full overflow-hidden"
              initial={{ scale: 0.5, rotate: -30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.3, rotate: 30, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              aria-hidden="true"
            >
              {/* Moon base */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle at 38% 38%, #C8E8FF 0%, #7AB8D8 40%, #2A6888 80%, #0A2030 100%)',
                  boxShadow: 'inset -4px -4px 8px rgba(0,0,0,0.6), inset 2px 2px 6px rgba(180,230,255,0.3)',
                }}
              />

              {/* Crater details */}
              <MoonCraters />

              {/* Cyan corona glow ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  boxShadow: '0 0 12px 3px rgba(0,229,255,0.5), 0 0 24px 6px rgba(0,180,220,0.25)',
                }}
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          ) : (
            /* ── SUN ────────────────────────────────────────────────── */
            <motion.div
              key="sun"
              className="relative w-9 h-9"
              initial={{ scale: 0.3, rotate: 90, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.3, rotate: -90, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              aria-hidden="true"
            >
              {/* Rotating rays */}
              <SunRays size={44} />

              {/* Sun core */}
              <div
                className="absolute inset-[4px] rounded-full"
                style={{
                  background: 'radial-gradient(circle at 40% 35%, #FFF4A0 0%, #FFD040 30%, #FF8C00 65%, #D93800 100%)',
                  boxShadow: 'inset -3px -3px 6px rgba(200,60,0,0.4), inset 2px 2px 4px rgba(255,255,200,0.5)',
                }}
              />

              {/* Orange corona glow */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  boxShadow: '0 0 14px 4px rgba(255,140,0,0.7), 0 0 28px 8px rgba(255,77,0,0.35)',
                }}
                animate={{ opacity: [0.8, 1, 0.8], scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ambient background halo on the button itself */}
        <div
          className="absolute inset-0 rounded-full -z-10 transition-all duration-500"
          style={{
            background: isDark
              ? 'rgba(0, 229, 255, 0.08)'
              : 'rgba(255, 140, 0, 0.12)',
            border: isDark
              ? '1px solid rgba(0,229,255,0.2)'
              : '1px solid rgba(255,140,0,0.3)',
          }}
        />
      </motion.button>
    </>
  )
}
