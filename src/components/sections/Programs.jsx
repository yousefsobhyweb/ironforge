import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Flame, Wind, Dumbbell, Zap, Heart, Mountain } from 'lucide-react'

const PROGRAMS = [
  { id:'hiit',     name:'HIIT',       full:'High-Intensity Interval Training', icon:Flame,    accentDark:'#FF4D00', accentLight:'#C43500', duration:'45 min', level:'All Levels',   sessions:'12 / week', description:'Maximum calorie burn in minimum time. Alternating bursts of all-out effort with strategic rest periods.', tags:['Cardio','Fat Burn','Endurance'], featured:true },
  { id:'strength', name:'Strength',   full:'Power Lifting & Hypertrophy',      icon:Dumbbell, accentDark:'#FF8C42', accentLight:'#B85A00', duration:'60 min', level:'Intermediate', sessions:'5 / week',  description:'Progressive overload programming designed by elite powerlifters. Build raw strength and muscle mass.', tags:['Muscle','Power','Mass'], featured:false },
  { id:'yoga',     name:'Yoga Flow',  full:'Mobility & Mind-Body',             icon:Wind,     accentDark:'#00E5FF', accentLight:'#006E9C', duration:'60 min', level:'All Levels',   sessions:'7 / week',  description:'Deepen flexibility, restore balance, and sharpen mental clarity with Vinyasa and Yin practices.', tags:['Flexibility','Recovery','Mental'], featured:false },
  { id:'boxing',   name:'Boxing',     full:'Combat Fitness & Technique',       icon:Zap,      accentDark:'#FF4D00', accentLight:'#C43500', duration:'50 min', level:'Beginner+',    sessions:'8 / week',  description:'Coordination, speed, and explosive power through technical boxing drills and heavy bag circuits.', tags:['Cardio','Coordination','Power'], featured:false },
  { id:'cardio',   name:'Cardio X',   full:'Athletic Conditioning',            icon:Heart,    accentDark:'#00E5FF', accentLight:'#006E9C', duration:'40 min', level:'All Levels',   sessions:'14 / week', description:'Sport-specific conditioning that builds the aerobic base and lactate threshold elite athletes depend on.', tags:['Endurance','Athletic','Stamina'], featured:false },
  { id:'crossfit', name:'CrossForge', full:'Functional Fitness & WODs',        icon:Mountain, accentDark:'#FF8C42', accentLight:'#B85A00', duration:'55 min', level:'Advanced',     sessions:'6 / week',  description:'Constantly varied functional movements at high intensity. Every WOD is a new battle.', tags:['Functional','Community','WODs'], featured:true },
]

function ProgramCard({ program, index, isDark }) {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const accent = isDark ? program.accentDark : program.accentLight

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springCfg = { stiffness: 150, damping: 20, mass: 0.5 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springCfg)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springCfg)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left - rect.width / 2)  / (rect.width / 2))
    mouseY.set((e.clientY - rect.top  - rect.height / 2) / (rect.height / 2))
  }
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); setHovered(false) }

  return (
    <motion.div ref={cardRef}
      className="relative cursor-pointer"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative rounded-2xl overflow-hidden border border-light-border dark:border-iron bg-light-surface dark:bg-charcoal h-full"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        {/* Glow overlay */}
        <motion.div className="absolute inset-0 pointer-events-none rounded-2xl"
          animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.3 }}
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${accent}18 0%, transparent 60%)`,
            boxShadow: hovered ? `0 0 40px ${accent}25, inset 0 1px 0 ${accent}35` : 'none',
          }}
          aria-hidden="true"
        />
        {/* Border glow */}
        <motion.div className="absolute inset-0 rounded-2xl pointer-events-none"
          animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.3 }}
          style={{ border: `1px solid ${accent}45` }}
          aria-hidden="true"
        />

        <div className="relative z-10 p-6 flex flex-col h-full min-h-[280px]">
          <div className="flex items-start justify-between mb-5">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: `${accent}18`, border: `1px solid ${accent}30` }}
            >
              <program.icon size={22} strokeWidth={2} style={{ color: accent }} />
            </div>
            {program.featured && (
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full"
                style={{ background: `${accent}20`, color: accent, border: `1px solid ${accent}40` }}
              >Popular</span>
            )}
          </div>

          <h3 className="font-display text-3xl text-light-body dark:text-bone leading-none mb-1">{program.name}</h3>
          <p className="text-light-muted dark:text-ash text-xs uppercase tracking-widest mb-4">{program.full}</p>

          <motion.p className="text-light-muted dark:text-ash text-sm leading-relaxed flex-1"
            animate={{ opacity: hovered ? 1 : 0.7, y: hovered ? 0 : 4 }} transition={{ duration: 0.3 }}
          >
            {program.description}
          </motion.p>

          <div className="mt-5 pt-4 border-t border-light-border dark:border-iron flex items-center justify-between">
            <div className="flex gap-4">
              <div>
                <div className="text-xs text-light-muted dark:text-ash uppercase tracking-wider">Duration</div>
                <div className="text-light-body dark:text-bone text-sm font-semibold">{program.duration}</div>
              </div>
              <div>
                <div className="text-xs text-light-muted dark:text-ash uppercase tracking-wider">Sessions</div>
                <div className="text-light-body dark:text-bone text-sm font-semibold">{program.sessions}</div>
              </div>
            </div>
            <span className="text-xs font-medium px-3 py-1 rounded-full border"
              style={{ color: accent, borderColor: `${accent}40` }}
            >{program.level}</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {program.tags.map((tag) => (
              <span key={tag} className="text-[10px] uppercase tracking-widest text-light-muted dark:text-ash px-2 py-0.5 rounded bg-light-bg dark:bg-steel border border-light-border dark:border-iron">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Programs({ isDark = true }) {
  return (
    <section id="programs" className="section-padding border-t border-light-border dark:border-iron/40 relative overflow-hidden bg-light-bg dark:bg-void">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, var(--c-glow) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="container-ironforge relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <motion.div className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            >
              <div className="w-8 h-px bg-light-plasma dark:bg-plasma" aria-hidden="true" />
              <span className="text-light-plasma dark:text-plasma text-xs font-bold uppercase tracking-[0.2em]">What We Offer</span>
            </motion.div>
            <motion.h2 className="font-display text-5xl md:text-6xl text-light-body dark:text-bone leading-none"
              initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              FORGE YOUR<br /><span className="text-plasma-gradient">PROGRAM.</span>
            </motion.h2>
          </div>
          <motion.p className="text-light-muted dark:text-ash text-sm leading-relaxed max-w-sm md:text-right"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Six elite programs. One goal: maximum results. Hover any card to explore.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROGRAMS.map((program, i) => (
            <ProgramCard key={program.id} program={program} index={i} isDark={isDark} />
          ))}
        </div>

        <motion.div className="mt-12 text-center"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <a href="#pricing"
            className="inline-flex items-center gap-2 text-light-plasma dark:text-plasma border border-light-plasma/40 dark:border-plasma/40 hover:border-light-plasma dark:hover:border-plasma hover:bg-light-plasma/10 dark:hover:bg-plasma/10 text-sm font-bold uppercase tracking-widest px-8 py-3 rounded-md transition-all duration-200"
          >
            View All Programs & Pricing <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
