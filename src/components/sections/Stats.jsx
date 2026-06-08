import { motion } from 'framer-motion'
import { useCountUp } from '../../hooks/useScrollAnimation'
import { TrendingUp, Users, Award, Clock } from 'lucide-react'

const STATS = [
  { id: 'members',  value: 10000, suffix: '+', label: 'Active Members',  sub: 'Across all locations',     icon: Users,     color: 'accent'  },
  { id: 'trainers', value: 57,    suffix: '+', label: 'Expert Trainers', sub: 'Certified & world-class',  icon: Award,     color: 'accent2' },
  { id: 'programs', value: 24,    suffix: '',  label: 'Programs',        sub: 'For every fitness goal',   icon: TrendingUp,color: 'accent'  },
  { id: 'hours',    value: 18,    suffix: '/7',label: 'Hours Open',      sub: 'Train on your schedule',   icon: Clock,     color: 'accent2' },
]

function StatCard({ stat, index }) {
  const counterRef = useCountUp(stat.value, { duration: 2.2 })
  const isAccent = stat.color === 'accent'

  return (
    <motion.div
      className="relative group p-6 rounded-xl border border-light-border dark:border-iron bg-light-surface dark:bg-charcoal hover:border-light-plasma/40 dark:hover:border-plasma/30 hover:bg-light-raised dark:hover:bg-[#181818] overflow-hidden transition-all duration-300"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
    >
      {/* Card glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
        style={{ background: isAccent
          ? 'radial-gradient(ellipse at top left, var(--c-glow) 0%, transparent 60%)'
          : 'radial-gradient(ellipse at top left, var(--c-glow2) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Top accent line */}
      <div className={`absolute top-0 left-6 right-6 h-px transition-all duration-300 ${
        isAccent
          ? 'bg-gradient-to-r from-transparent via-light-plasma/50 dark:via-plasma/60 to-transparent group-hover:via-light-plasma dark:group-hover:via-plasma'
          : 'bg-gradient-to-r from-transparent via-light-cyan/50 dark:via-cyan/60 to-transparent group-hover:via-light-cyan dark:group-hover:via-cyan'
      }`} aria-hidden="true" />

      {/* Icon */}
      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg mb-4 ${
        isAccent
          ? 'bg-light-plasma/10 dark:bg-plasma/10 text-light-plasma dark:text-plasma'
          : 'bg-light-cyan/10 dark:bg-cyan/10 text-light-cyan dark:text-cyan'
      }`}>
        <stat.icon size={18} strokeWidth={2} />
      </div>

      {/* Counter */}
      <div className="flex items-end gap-1 mb-1">
        <span ref={counterRef}
          className={`font-display text-5xl leading-none ${
            isAccent ? 'text-light-plasma dark:text-plasma' : 'text-light-cyan dark:text-cyan'
          }`}
        >0</span>
        {stat.suffix && (
          <span className={`font-display text-3xl leading-none mb-0.5 ${
            isAccent ? 'text-light-plasma/70 dark:text-plasma/70' : 'text-light-cyan/70 dark:text-cyan/70'
          }`}>{stat.suffix}</span>
        )}
      </div>

      <div className="text-light-body dark:text-bone font-semibold text-base mb-0.5">{stat.label}</div>
      <div className="text-light-muted dark:text-ash text-xs uppercase tracking-wider">{stat.sub}</div>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section id="stats" className="section-padding border-t border-light-border dark:border-iron/40 relative overflow-hidden bg-light-bg dark:bg-void">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 100% 50%, var(--c-glow) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="container-ironforge relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: brand statement */}
          <div>
            <motion.div className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            >
              <div className="w-8 h-px bg-light-plasma dark:bg-plasma" aria-hidden="true" />
              <span className="text-light-plasma dark:text-plasma text-xs font-bold uppercase tracking-[0.2em]">By The Numbers</span>
            </motion.div>

            <motion.h2 className="font-display text-5xl md:text-6xl text-light-body dark:text-bone leading-none mb-6"
              initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              NUMBERS<br />DON'T<br />
              <span className="text-plasma-gradient">LIE.</span>
            </motion.h2>

            <motion.p className="text-light-muted dark:text-ash text-base leading-relaxed max-w-md mb-8"
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Since 2015, we've built the most results-driven fitness community
              in the region. Every metric here represents a life transformed,
              a goal crushed, a limit broken.
            </motion.p>

            <motion.div className="flex items-start gap-4"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex flex-col items-center gap-1 mt-1" aria-hidden="true">
                <div className="w-px h-16 bg-gradient-to-b from-light-plasma dark:from-plasma to-transparent" />
                <div className="w-1.5 h-1.5 rounded-full bg-light-plasma dark:bg-plasma" />
              </div>
              <blockquote className="text-light-body dark:text-bone text-lg font-medium leading-snug italic">
                "Your only competition is who you were yesterday."
              </blockquote>
            </motion.div>
          </div>

          {/* Right: stat grid */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => <StatCard key={stat.id} stat={stat} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
