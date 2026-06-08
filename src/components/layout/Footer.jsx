import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Send, CheckCircle, AlertCircle, MapPin, Phone, Mail } from 'lucide-react'

const InstagramIcon = (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
const TwitterIcon  = (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
const YoutubeIcon  = (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
const FacebookIcon = (p) => <svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>

const FOOTER_LINKS = {
  'Quick Links': [
    { label: 'About IRONFORGE',  href: '#stats'    },
    { label: 'Our Programs',     href: '#programs' },
    { label: 'Meet the Coaches', href: '#trainers' },
    { label: 'Membership Plans', href: '#pricing'  },
    { label: 'Success Stories',  href: '#'         },
    { label: 'Blog & Tips',      href: '#'         },
  ],
  Programs: [
    { label: 'HIIT Classes',      href: '#programs' },
    { label: 'Strength Training', href: '#programs' },
    { label: 'Yoga & Mobility',   href: '#programs' },
    { label: 'Boxing & Combat',   href: '#programs' },
    { label: 'Cardio X',          href: '#programs' },
    { label: 'CrossForge WODs',   href: '#programs' },
  ],
}

const SOCIAL_LINKS = [
  { Icon: InstagramIcon, href: '#', label: 'Instagram', hoverClass: 'hover:text-[#E1306C] hover:border-[#E1306C]/40' },
  { Icon: TwitterIcon,   href: '#', label: 'Twitter',   hoverClass: 'hover:text-[#1DA1F2] hover:border-[#1DA1F2]/40' },
  { Icon: YoutubeIcon,   href: '#', label: 'YouTube',   hoverClass: 'hover:text-[#FF0000] hover:border-[#FF0000]/40' },
  { Icon: FacebookIcon,  href: '#', label: 'Facebook',  hoverClass: 'hover:text-[#1877F2] hover:border-[#1877F2]/40' },
]

// ── Newsletter Form ────────────────────────────────────────────────────────
function NewsletterForm() {
  const [email,   setEmail]   = useState('')
  const [status,  setStatus]  = useState('idle')
  const [message, setMessage] = useState('')

  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim())        { setStatus('error'); setMessage('Please enter your email address.'); return }
    if (!isValidEmail(email)) { setStatus('error'); setMessage('Please enter a valid email address.'); return }
    setStatus('loading')
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('success')
    setMessage('Welcome to the IRONFORGE community! 🔥')
    setEmail('')
  }

  return (
    <div>
      <h3 className="font-display text-2xl text-light-body dark:text-bone mb-2 uppercase tracking-wider">Get Stronger Tips</h3>
      <p className="text-light-muted dark:text-ash text-sm leading-relaxed mb-4">
        Weekly training insights, nutrition tips, and early access to new programs. No spam — ever.
      </p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex gap-2">
          <div className="flex-1">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email" type="email" value={email}
              onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle') }}
              placeholder="your@email.com"
              disabled={status === 'loading' || status === 'success'}
              className={`w-full bg-light-bg dark:bg-steel border rounded-lg px-4 py-3 text-sm text-light-body dark:text-bone placeholder:text-light-muted/50 dark:placeholder:text-ash/50 focus:outline-none focus:ring-1 transition-colors duration-200 disabled:opacity-50 ${
                status === 'error'   ? 'border-red-400 focus:border-red-400 focus:ring-red-400/30'
                : status === 'success' ? 'border-green-500/60'
                : 'border-light-border dark:border-iron focus:border-light-plasma/60 dark:focus:border-plasma/60 focus:ring-light-plasma/20 dark:focus:ring-plasma/20'
              }`}
            />
          </div>
          <motion.button type="submit"
            disabled={status === 'loading' || status === 'success'}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="flex items-center justify-center px-5 py-3 rounded-lg bg-light-plasma dark:bg-plasma text-white dark:text-void font-bold text-sm uppercase tracking-widest hover:brightness-110 disabled:opacity-60 transition-all duration-200 flex-shrink-0"
          >
            {status === 'loading'
              ? <motion.div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} />
              : <Send size={15} strokeWidth={2.5} />
            }
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          {status !== 'idle' && message && (
            <motion.p key={status} role={status === 'error' ? 'alert' : 'status'}
              className={`flex items-center gap-2 mt-2 text-xs font-medium ${
                status === 'error' ? 'text-red-400' : status === 'success' ? 'text-green-500' : 'text-light-muted dark:text-ash'
              }`}
              initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            >
              {status === 'success' && <CheckCircle size={13} />}
              {status === 'error'   && <AlertCircle size={13} />}
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </form>
    </div>
  )
}

// ── Link Column ────────────────────────────────────────────────────────────
function LinkColumn({ title, links }) {
  return (
    <div>
      <h4 className="font-display text-lg text-light-body dark:text-bone tracking-wider mb-4 uppercase">{title}</h4>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href}
              className="text-light-muted dark:text-ash text-sm hover:text-light-plasma dark:hover:text-plasma transition-colors duration-200 hover:translate-x-1 inline-block"
            >{link.label}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ── Main Footer ────────────────────────────────────────────────────────────
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-light-border dark:border-iron/40 relative overflow-hidden bg-light-surface dark:bg-charcoal">
      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, var(--c-accent), transparent)' }}
        aria-hidden="true"
      />

      <div className="container-ironforge py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <a href="#" className="inline-flex items-center gap-2 mb-5 group" aria-label="IRONFORGE home">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-light-plasma dark:bg-plasma rounded-sm rotate-12 opacity-80 group-hover:rotate-0 transition-transform duration-300" />
                <Zap size={16} className="relative text-white dark:text-void" strokeWidth={3} />
              </div>
              <span className="font-display text-xl tracking-widest text-light-body dark:text-bone">
                IRON<span className="text-light-plasma dark:text-plasma">FORGE</span>
              </span>
            </a>

            <p className="text-light-muted dark:text-ash text-sm leading-relaxed mb-6 max-w-xs">
              Premium gym & fitness facility built for those who refuse to settle for average. Since 2015.
            </p>

            {/* Contact */}
            <address className="not-italic flex flex-col gap-3 mb-6">
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-light-muted dark:text-ash text-sm hover:text-light-body dark:hover:text-bone transition-colors"
              >
                <MapPin size={14} className="text-light-plasma dark:text-plasma mt-0.5 flex-shrink-0" />
                <span>42 Iron Ave, Suite 100<br />New York, NY 10001</span>
              </a>
              <a href="tel:+12125550100" className="flex items-center gap-2.5 text-light-muted dark:text-ash text-sm hover:text-light-plasma dark:hover:text-plasma transition-colors">
                <Phone size={14} className="text-light-plasma dark:text-plasma flex-shrink-0" />
                +1 (212) 555-0100
              </a>
              <a href="mailto:hello@ironforge.gym" className="flex items-center gap-2.5 text-light-muted dark:text-ash text-sm hover:text-light-plasma dark:hover:text-plasma transition-colors">
                <Mail size={14} className="text-light-plasma dark:text-plasma flex-shrink-0" />
                hello@ironforge.gym
              </a>
            </address>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ Icon, href, label, hoverClass }) => (
                <a key={label} href={href} aria-label={label}
                  className={`w-9 h-9 rounded-lg bg-light-bg dark:bg-steel border border-light-border dark:border-iron flex items-center justify-center text-light-muted dark:text-ash ${hoverClass} transition-all duration-200 hover:scale-110 hover:-translate-y-0.5`}
                >
                  <Icon width={16} height={16} style={{ width: 16, height: 16, flexShrink: 0 }} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <LinkColumn title="Quick Links" links={FOOTER_LINKS['Quick Links']} />

          {/* Col 3: Programs */}
          <LinkColumn title="Programs" links={FOOTER_LINKS.Programs} />

          {/* Col 4: Newsletter + Hours */}
          <div>
            <NewsletterForm />
            <div className="mt-8 p-4 bg-light-bg dark:bg-steel border border-light-border dark:border-iron rounded-xl">
              <h4 className="font-display text-base text-light-body dark:text-bone tracking-wider mb-3 uppercase">Hours</h4>
              <dl className="flex flex-col gap-1 text-sm">
                {[
                  ['Mon – Fri', '5:00 AM – 11:00 PM'],
                  ['Saturday',  '6:00 AM – 10:00 PM'],
                  ['Sunday',    '7:00 AM – 9:00 PM' ],
                ].map(([day, time]) => (
                  <div key={day} className="flex justify-between">
                    <dt className="text-light-muted dark:text-ash">{day}</dt>
                    <dd className="text-light-body dark:text-bone font-medium">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-light-border dark:border-iron/40">
        <div className="container-ironforge py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-light-muted dark:text-ash text-xs">
            © {year} <span className="text-light-body dark:text-bone font-medium">IRONFORGE Fitness</span>. All rights reserved.
          </p>
          <nav aria-label="Legal links">
            <ul className="flex items-center gap-5">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-light-muted dark:text-ash text-xs hover:text-light-plasma dark:hover:text-plasma transition-colors duration-200">{item}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
