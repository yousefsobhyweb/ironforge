import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const InstagramIcon = (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
const TwitterIcon  = (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
const LinkedinIcon = (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>

const TRAINERS = [
  { id:'alex',  name:'Alex Carter',    title:'Head of Strength',         specialty:'Powerlifting · Olympic Lifting', experience:'12 Years', clients:'340+', certs:['NSCA-CSCS','USA Weightlifting'], bio:'Former national powerlifting champion turned elite coach. Alex has trained professional athletes across 6 sports.', gradDark:'from-[#FF4D00] via-[#FF8C42] to-[#2A1000]', gradLight:'from-[#C43500] via-[#E06020] to-[#8B3000]', initials:'AC', accent:'#FF4D00', accentL:'#C43500' },
  { id:'maya',  name:'Maya Reyes',     title:'Yoga & Mobility',          specialty:'Vinyasa · Yin · Recovery',       experience:'9 Years',  clients:'500+', certs:['RYT-500','FRC Specialist'],    bio:'Trained in Mysore, India. Maya bridges elite athletic performance and mindful recovery with surgical precision.',  gradDark:'from-[#00E5FF] via-[#0077AA] to-[#001A2A]', gradLight:'from-[#006E9C] via-[#004E7A] to-[#002840]', initials:'MR', accent:'#00E5FF', accentL:'#006E9C' },
  { id:'james', name:'James Okoro',    title:'HIIT & Boxing Coach',      specialty:'Combat · Metabolic Conditioning', experience:'8 Years',  clients:'280+', certs:['USA Boxing','ACSM-CPT'],       bio:"Ex-professional boxer (28-4 record). James channels competitive fire into the most intense conditioning programs.", gradDark:'from-[#FF4D00] via-[#CC2200] to-[#1A0800]', gradLight:'from-[#C43500] via-[#9A2000] to-[#6A1500]', initials:'JO', accent:'#FF6A2A', accentL:'#C43500' },
  { id:'sara',  name:'Sara Mitchell',  title:'CrossForge & Nutrition',   specialty:'Functional · Nutrition',         experience:'10 Years', clients:'420+', certs:['CF-L3','Precision Nutrition'], bio:"CrossFit Games athlete turned coach. Sara's programming philosophy: specificity wins — every WOD has a purpose.", gradDark:'from-[#00E5FF] via-[#FF4D00] to-[#1A0A00]', gradLight:'from-[#006E9C] via-[#C43500] to-[#4A1500]', initials:'SM', accent:'#FF4D00', accentL:'#C43500' },
]

function TrainerCard({ trainer, index, isDark }) {
  const [hovered, setHovered] = useState(false)
  const accent = isDark ? trainer.accent : trainer.accentL

  return (
    <motion.article
      className="relative rounded-2xl overflow-hidden bg-light-surface dark:bg-charcoal border border-light-border dark:border-iron group cursor-pointer"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ minHeight: '420px' }}
    >
      {/* Avatar area */}
      <div className={`relative h-64 bg-gradient-to-br ${isDark ? trainer.gradDark : trainer.gradLight} overflow-hidden`}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.15) 0%, transparent 50%)' }} aria-hidden="true" />
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 300 256" fill="none" aria-hidden="true">
          <circle cx="150" cy="128" r="80"  stroke="white" strokeWidth="1" />
          <circle cx="150" cy="128" r="110" stroke="white" strokeWidth="0.5" />
          <line x1="0" y1="128" x2="300" y2="128" stroke="white" strokeWidth="0.5" />
          <line x1="150" y1="0"  x2="150" y2="256" stroke="white" strokeWidth="0.5" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full border-2 border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center">
            <span className="font-display text-4xl text-white/90 leading-none">{trainer.initials}</span>
          </div>
        </div>

        {/* Hover overlay */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute inset-0 bg-light-raised/90 dark:bg-void/85 backdrop-blur-sm flex flex-col justify-end p-5"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-light-body dark:text-bone text-xs leading-relaxed mb-4 line-clamp-4">{trainer.bio}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {trainer.certs.map((c) => (
                  <span key={c} className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border"
                    style={{ color: accent, borderColor: `${accent}50` }}
                  >{c}</span>
                ))}
              </div>
              <div className="flex gap-3">
                {[
                  { Icon: InstagramIcon, label: 'Instagram' },
                  { Icon: TwitterIcon,   label: 'Twitter'   },
                  { Icon: LinkedinIcon,  label: 'LinkedIn'  },
                ].map(({ Icon, label }) => (
                  <a key={label} href="#"
                    className="w-8 h-8 rounded-lg bg-light-surface dark:bg-steel border border-light-border dark:border-iron flex items-center justify-center text-light-muted dark:text-ash hover:text-light-plasma dark:hover:text-plasma hover:border-light-plasma/50 dark:hover:border-plasma/50 transition-colors"
                    aria-label={`${trainer.name} on ${label}`}
                  >
                    <Icon width={14} height={14} />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card body */}
      <div className="p-5">
        <h3 className="font-display text-2xl text-light-body dark:text-bone leading-none mb-1 group-hover:text-light-plasma dark:group-hover:text-plasma transition-colors duration-200">
          {trainer.name}
        </h3>
        <p className="text-light-muted dark:text-ash text-xs uppercase tracking-wider mb-3">{trainer.title}</p>
        <p className="text-light-body/70 dark:text-bone/70 text-sm mb-4">{trainer.specialty}</p>
        <div className="flex gap-5 pt-4 border-t border-light-border dark:border-iron">
          <div>
            <div className="text-light-muted dark:text-ash text-[10px] uppercase tracking-wider mb-0.5">Experience</div>
            <div className="font-display text-xl leading-none" style={{ color: accent }}>{trainer.experience}</div>
          </div>
          <div>
            <div className="text-light-muted dark:text-ash text-[10px] uppercase tracking-wider mb-0.5">Clients</div>
            <div className="font-display text-xl leading-none" style={{ color: accent }}>{trainer.clients}</div>
          </div>
        </div>
      </div>

      <motion.div className="absolute bottom-0 left-0 right-0 h-px"
        animate={{ background: hovered ? `linear-gradient(90deg, transparent, ${accent}, transparent)` : 'none' }}
        transition={{ duration: 0.3 }}
        aria-hidden="true"
      />
    </motion.article>
  )
}

export default function Trainers({ isDark = true }) {
  return (
    <section id="trainers" className="section-padding border-t border-light-border dark:border-iron/40 relative overflow-hidden bg-light-surface dark:bg-charcoal">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 100%, var(--c-glow2) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="container-ironforge relative z-10">
        <div className="text-center mb-12">
          <motion.div className="inline-flex items-center gap-3 mb-5"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          >
            <div className="w-8 h-px bg-light-plasma dark:bg-plasma" aria-hidden="true" />
            <span className="text-light-plasma dark:text-plasma text-xs font-bold uppercase tracking-[0.2em]">World-Class Coaches</span>
            <div className="w-8 h-px bg-light-plasma dark:bg-plasma" aria-hidden="true" />
          </motion.div>
          <motion.h2 className="font-display text-5xl md:text-6xl text-light-body dark:text-bone leading-none mb-4"
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            MEET YOUR<br /><span className="text-plasma-gradient">COACHES.</span>
          </motion.h2>
          <motion.p className="text-light-muted dark:text-ash text-base max-w-lg mx-auto"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Every trainer at IRONFORGE is hand-selected for expertise, results,
            and the rare ability to push you further than you thought possible.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRAINERS.map((t, i) => <TrainerCard key={t.id} trainer={t} index={i} isDark={isDark} />)}
        </div>

        <motion.div className="mt-12 text-center"
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <p className="text-light-muted dark:text-ash text-sm mb-4">Want to train with a specific coach?</p>
          <a href="#pricing" className="text-light-plasma dark:text-plasma text-sm font-bold uppercase tracking-widest hover:underline underline-offset-4">
            Book a Personal Session →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
