import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Flame, Shield, TrendingUp } from 'lucide-react'
import HeroScene from '../3d/HeroScene'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import { useTheme } from 'next-themes'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}
const wordVariants = {
  hidden:  { y: 80, opacity: 0, skewY: 3 },
  visible: { y: 0, opacity: 1, skewY: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}
const fadeVariants = {
  hidden:  { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
}

function TrustBadge({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 text-light-muted dark:text-ash">
      <Icon size={14} className="text-light-plasma dark:text-plasma flex-shrink-0" strokeWidth={2.5} />
      <span className="text-xs uppercase tracking-widest font-medium">{label}</span>
    </div>
  )
}

function HeadlineWord({ children, className = '' }) {
  return (
    <div className="overflow-hidden">
      <motion.div variants={wordVariants} className={className}>{children}</motion.div>
    </div>
  )
}

export default function Hero() {
  const mouseXY = useMouseParallax(0.05)
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <section id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-light-bg dark:bg-void"
    >
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-100 pointer-events-none hero-grid" aria-hidden="true" />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--hero-radial)' }} aria-hidden="true" />

      {/* Scan line */}
      <div className="scan-line" aria-hidden="true" />

      <div className="container-ironforge relative z-10 w-full pt-20 pb-16 md:pt-24 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 items-center min-h-[80vh]">

          {/* LEFT: Text */}
          <motion.div className="flex flex-col justify-center order-2 lg:order-1"
            variants={containerVariants} initial="hidden" animate="visible"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeVariants} className="mb-5">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-light-plasma/30 dark:border-plasma/30 bg-light-plasma/10 dark:bg-plasma/10 text-light-plasma dark:text-plasma text-xs font-bold tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-light-plasma dark:bg-plasma animate-pulse" />
                Est. 2015 · Premium Fitness
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-display leading-none mb-6 select-none">
              <HeadlineWord className="text-[clamp(4rem,10vw,8rem)] text-light-body dark:text-bone tracking-tight">
                FORGE
              </HeadlineWord>
              <HeadlineWord className="flex items-end gap-3 text-[clamp(4rem,10vw,8rem)] tracking-tight">
                <span className="text-light-body dark:text-bone">YOUR</span>
                <span className="text-plasma-gradient" style={{ fontSize: 'inherit' }}>LIMITS.</span>
              </HeadlineWord>
              <HeadlineWord className="text-[clamp(1.75rem,4vw,3rem)] text-light-muted dark:text-ash font-display tracking-[0.15em] mt-1">
                BREAK THE IRON.
              </HeadlineWord>
            </h1>

            {/* Body */}
            <motion.p variants={fadeVariants}
              className="text-light-muted dark:text-ash text-base md:text-lg leading-relaxed max-w-xl mb-8"
            >
              Elite training programs engineered for{' '}
              <span className="text-light-body dark:text-bone font-medium">results</span>.
              State-of-the-art equipment, world-class coaches, and a community
              that pushes you past every boundary you've ever set.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeVariants} className="flex flex-col sm:flex-row gap-3 mb-8">
              <motion.a href="#pricing" whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-light-plasma dark:bg-plasma text-white dark:text-void font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-md hover:brightness-110 shadow-light-glow dark:shadow-plasma-sm transition-all duration-200"
              >
                <Flame size={16} strokeWidth={2.5} /> Start Training
              </motion.a>
              <motion.a href="#programs" whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 bg-transparent text-light-body dark:text-bone font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-md border border-light-border dark:border-iron hover:border-light-plasma/50 dark:hover:border-plasma/50 hover:bg-light-surface dark:hover:bg-steel transition-all duration-200"
              >
                Explore Programs <ArrowDown size={14} className="-rotate-90" strokeWidth={2.5} />
              </motion.a>
            </motion.div>

            {/* Trust badges */}
            <motion.div variants={fadeVariants}
              className="flex flex-wrap gap-5 pt-6 border-t border-light-border/60 dark:border-iron/60"
            >
              <TrustBadge icon={TrendingUp} label="10,000+ Members" />
              <TrustBadge icon={Shield}     label="World-Class Equipment" />
              <TrustBadge icon={Flame}      label="50+ Expert Trainers" />
            </motion.div>
          </motion.div>

          {/* RIGHT: 3D Scene */}
          <motion.div className="relative order-1 lg:order-2 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: 'clamp(320px, 55vw, 680px)' }}
          >
            {/* Glow halo */}
            <div className="absolute inset-8 rounded-full pointer-events-none blur-3xl"
              style={{ background: isDark
                ? 'radial-gradient(circle, rgba(255,77,0,0.18) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(196,53,0,0.12) 0%, transparent 70%)'
              }}
              aria-hidden="true"
            />
            <div className="absolute inset-0">
              <HeroScene mouseXY={mouseXY} isDark={isDark} />
            </div>

            {/* Floating stat — members */}
            <motion.div
              className="absolute top-6 right-0 glass rounded-xl px-4 py-3 text-right pointer-events-none"
              initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4, duration: 0.7 }}
              style={{ animation: 'float 6s ease-in-out infinite', animationDelay: '0.5s' }}
            >
              <div className="text-xs text-light-muted dark:text-ash uppercase tracking-widest mb-0.5">Active Members</div>
              <div className="font-display text-3xl text-light-plasma dark:text-plasma leading-none">10K+</div>
            </motion.div>

            {/* Floating stat — programs */}
            <motion.div
              className="absolute bottom-8 left-0 glass rounded-xl px-4 py-3 pointer-events-none"
              initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.6, duration: 0.7 }}
              style={{ animation: 'float 6s ease-in-out infinite', animationDelay: '1.2s' }}
            >
              <div className="text-xs text-light-muted dark:text-ash uppercase tracking-widest mb-0.5">Programs</div>
              <div className="font-display text-3xl text-light-cyan dark:text-cyan leading-none">24+</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a href="#stats"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-light-muted dark:text-ash hover:text-light-plasma dark:hover:text-plasma transition-colors group"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 }}
      >
        <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
        <div className="w-5 h-8 border border-light-border dark:border-ash/40 group-hover:border-light-plasma/60 dark:group-hover:border-plasma/60 rounded-full flex items-start justify-center pt-1.5 transition-colors">
          <motion.div className="w-1 h-1.5 rounded-full bg-light-plasma dark:bg-plasma"
            animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.a>

      <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--c-bg))' }}
        aria-hidden="true"
      />
    </section>
  )
}
