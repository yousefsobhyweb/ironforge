import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Zap, Star, Crown } from 'lucide-react'

const PLANS = [
  { id:'starter', name:'Starter', icon:Zap,   tagline:'Begin your journey',        monthlyPrice:39,  popular:false, accentDark:'#6B6B6B', accentLight:'#7A7570', features:['Full gym floor access','2 group classes / week','Locker room & showers','Fitness assessment','Mobile app access'],                                                                    cta:'Get Started',   ctaStyle:'ghost'   },
  { id:'forge',   name:'Forge',   icon:Star,  tagline:'Most popular — best value', monthlyPrice:79,  popular:true,  accentDark:'#FF4D00', accentLight:'#C43500', features:['Everything in Starter','Unlimited group classes','2 PT sessions / month','Nutrition coaching','Recovery & sauna suite','Guest passes (2/month)','Priority class booking'],          cta:'Start Forging', ctaStyle:'primary' },
  { id:'elite',   name:'Elite',   icon:Crown, tagline:'For serious athletes',       monthlyPrice:149, popular:false, accentDark:'#00E5FF', accentLight:'#006E9C', features:['Everything in Forge','Unlimited PT sessions','Custom program design','Dedicated locker','VIP recovery suite','Unlimited guest passes','Direct coach messaging','Body comp scans'], cta:'Go Elite',      ctaStyle:'cyan'    },
]

function FeatureItem({ feature, index, accent }) {
  return (
    <motion.li className="flex items-start gap-3"
      initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.3 + index * 0.06 }}
    >
      <motion.div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
        style={{ background: `${accent}20`, border: `1px solid ${accent}50` }}
        initial={{ scale: 0, rotate: -180 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.35 + index * 0.06 }}
      >
        <Check size={10} strokeWidth={3} style={{ color: accent }} />
      </motion.div>
      <span className="text-light-muted dark:text-bone/80 text-sm leading-snug">{feature}</span>
    </motion.li>
  )
}

function BillingToggle({ isAnnual, onToggle }) {
  return (
    <div className="flex items-center gap-3">
      <button onClick={() => onToggle(false)}
        className={`text-sm font-medium uppercase tracking-wider transition-colors ${!isAnnual ? 'text-light-body dark:text-bone' : 'text-light-muted dark:text-ash'}`}
      >Monthly</button>
      <button onClick={() => onToggle(!isAnnual)}
        className={`relative w-12 h-6 rounded-full border transition-colors duration-300 ${isAnnual ? 'bg-light-plasma/20 dark:bg-plasma/20 border-light-plasma/60 dark:border-plasma/60' : 'bg-light-surface dark:bg-steel border-light-border dark:border-iron'}`}
        role="switch" aria-checked={isAnnual}
      >
        <motion.div className="absolute top-0.5 w-5 h-5 rounded-full bg-light-plasma dark:bg-plasma"
          animate={{ left: isAnnual ? 'calc(100% - 22px)' : '2px' }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        />
      </button>
      <button onClick={() => onToggle(true)}
        className={`flex items-center gap-2 text-sm font-medium uppercase tracking-wider transition-colors ${isAnnual ? 'text-light-body dark:text-bone' : 'text-light-muted dark:text-ash'}`}
      >
        Annual
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-light-plasma/20 dark:bg-plasma/20 text-light-plasma dark:text-plasma border border-light-plasma/30 dark:border-plasma/30">
          −20%
        </span>
      </button>
    </div>
  )
}

function PricingCard({ plan, isAnnual, index, isDark }) {
  const accent = isDark ? plan.accentDark : plan.accentLight
  const displayed = isAnnual ? Math.round(plan.monthlyPrice * 0.8) : plan.monthlyPrice

  return (
    <motion.div
      className={`relative rounded-2xl flex flex-col bg-light-surface dark:bg-charcoal ${plan.popular ? 'border-2' : 'border border-light-border dark:border-iron'}`}
      style={plan.popular ? { borderColor: `${accent}60` } : {}}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
    >
      {plan.popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-white dark:text-void text-[10px] font-bold uppercase tracking-widest whitespace-nowrap"
            style={{ background: accent }}
          >
            <Star size={10} fill="currentColor" /> Most Popular
          </span>
        </div>
      )}
      {plan.popular && (
        <div className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: `0 0 60px ${accent}20, 0 0 120px ${accent}10` }}
          aria-hidden="true"
        />
      )}

      <div className={`p-6 flex flex-col flex-1 ${plan.popular ? 'pt-8' : ''}`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
              style={{ background: `${accent}18`, border: `1px solid ${accent}30` }}
            >
              <plan.icon size={18} strokeWidth={2} style={{ color: accent }} />
            </div>
            <h3 className="font-display text-3xl leading-none mb-0.5" style={{ color: accent }}>{plan.name}</h3>
            <p className="text-light-muted dark:text-ash text-xs uppercase tracking-wider">{plan.tagline}</p>
          </div>
        </div>

        <div className="h-px mb-5" style={{ background: `linear-gradient(90deg, ${accent}40, transparent)` }} aria-hidden="true" />

        {/* Price */}
        <div className="flex items-end gap-1 mb-1">
          <span className="text-light-muted dark:text-ash text-lg font-medium mb-1">$</span>
          <motion.span key={displayed} className="font-display text-6xl leading-none text-light-body dark:text-bone"
            initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
          >{displayed}</motion.span>
          <span className="text-light-muted dark:text-ash text-sm mb-1.5">/ mo{isAnnual ? '*' : ''}</span>
        </div>
        {isAnnual && (
          <p className="text-light-muted dark:text-ash text-xs mb-5">
            *Billed annually — save <span className="font-semibold" style={{ color: accent }}>${plan.monthlyPrice * 12 - Math.round(plan.monthlyPrice * 0.8) * 12}/yr</span>
          </p>
        )}
        {!isAnnual && <div className="mb-5" />}

        {/* Features */}
        <ul className="flex flex-col gap-3 flex-1 mb-7">
          {plan.features.map((f, i) => <FeatureItem key={f} feature={f} index={i} accent={accent} />)}
        </ul>

        {/* CTA */}
        <motion.a href="#" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm tracking-widest uppercase transition-all duration-200 ${
            plan.ctaStyle === 'primary' ? 'text-white dark:text-void hover:brightness-110'
            : plan.ctaStyle === 'cyan'  ? 'text-white dark:text-void hover:brightness-110'
            : 'text-light-body dark:text-bone border border-light-border dark:border-iron hover:border-light-muted dark:hover:border-ash/40 bg-light-bg dark:bg-steel hover:bg-light-surface dark:hover:bg-ghost'
          }`}
          style={plan.ctaStyle !== 'ghost' ? { background: accent } : {}}
        >
          {plan.popular && <Zap size={14} strokeWidth={2.5} />}
          {plan.cta}
        </motion.a>
      </div>
    </motion.div>
  )
}

export default function Pricing({ isDark = true }) {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <section id="pricing" className="section-padding border-t border-light-border dark:border-iron/40 relative overflow-hidden bg-light-bg dark:bg-void">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, var(--c-glow) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="container-ironforge relative z-10">
        <div className="text-center mb-12">
          <motion.div className="inline-flex items-center gap-3 mb-5"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          >
            <div className="w-8 h-px bg-light-plasma dark:bg-plasma" aria-hidden="true" />
            <span className="text-light-plasma dark:text-plasma text-xs font-bold uppercase tracking-[0.2em]">Membership Plans</span>
            <div className="w-8 h-px bg-light-plasma dark:bg-plasma" aria-hidden="true" />
          </motion.div>
          <motion.h2 className="font-display text-5xl md:text-6xl text-light-body dark:text-bone leading-none mb-4"
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            INVEST IN YOUR<br /><span className="text-plasma-gradient">STRONGEST SELF.</span>
          </motion.h2>
          <motion.p className="text-light-muted dark:text-ash text-base max-w-md mx-auto mb-8"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            No hidden fees. No lock-in contracts. Cancel anytime.
          </motion.p>
          <motion.div className="flex justify-center"
            initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <BillingToggle isAnnual={isAnnual} onToggle={setIsAnnual} />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {PLANS.map((plan, i) => <PricingCard key={plan.id} plan={plan} isAnnual={isAnnual} index={i} isDark={isDark} />)}
        </div>

        <motion.p className="text-center text-light-muted dark:text-ash text-xs mt-8 max-w-md mx-auto"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          All plans include a 7-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  )
}
