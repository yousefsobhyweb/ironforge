import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'
import { cn } from '../../utils/cn'
import ThemeToggle from '../ThemeToggle'

const NAV_LINKS = [
  { label: 'About',    href: '#stats'    },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Pricing',  href: '#pricing'  },
]

function NavLink({ href, label, onClick }) {
  return (
    <a href={href} onClick={onClick}
      className="relative group text-light-muted dark:text-ash hover:text-light-body dark:hover:text-bone transition-colors duration-200 text-sm font-medium tracking-wide uppercase"
    >
      {label}
      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-light-plasma dark:bg-plasma group-hover:w-full transition-all duration-300 ease-out" />
    </a>
  )
}

function LogoMark() {
  return (
    <a href="#" className="flex items-center gap-2 group" aria-label="IRONFORGE home">
      <div className="relative w-8 h-8 flex items-center justify-center">
        <div className="absolute inset-0 bg-light-plasma dark:bg-plasma rounded-sm rotate-12 opacity-80 group-hover:rotate-0 transition-transform duration-300" />
        <Zap size={16} className="relative text-white dark:text-void" strokeWidth={3} />
      </div>
      <span className="font-display text-xl tracking-widest text-light-body dark:text-bone leading-none">
        IRON<span className="text-light-plasma dark:text-plasma">FORGE</span>
      </span>
    </a>
  )
}

const mobileItemVariants = {
  hidden:  { opacity: 0, x: -24 },
  visible: (i) => ({ opacity: 1, x: 0, transition: { delay: i * 0.07, duration: 0.35 } }),
  exit:    { opacity: 0, x: -16, transition: { duration: 0.2 } },
}

function MobileMenu({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div key="backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-light-bg/80 dark:bg-void/80 backdrop-blur-sm z-40 md:hidden"
            onClick={onClose} aria-hidden="true"
          />
          <motion.nav key="drawer"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            className="fixed top-0 right-0 h-full w-72 bg-light-surface dark:bg-charcoal border-l border-light-border dark:border-iron z-50 md:hidden flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-light-border dark:border-iron">
              <LogoMark />
              <button onClick={onClose}
                className="p-2 text-light-muted dark:text-ash hover:text-light-body dark:hover:text-bone hover:bg-light-surface dark:hover:bg-ghost rounded-md transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 flex flex-col gap-1 px-4 py-6">
              {NAV_LINKS.map((link, i) => (
                <motion.a key={link.href} href={link.href} onClick={onClose}
                  custom={i} variants={mobileItemVariants} initial="hidden" animate="visible" exit="exit"
                  className="flex items-center gap-3 px-4 py-3 text-light-muted dark:text-ash hover:text-light-body dark:hover:text-bone hover:bg-light-bg dark:hover:bg-steel rounded-md transition-colors duration-200 text-sm font-medium tracking-widest uppercase group"
                >
                  <span className="w-5 h-px bg-light-plasma dark:bg-plasma opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  {link.label}
                </motion.a>
              ))}
            </div>
            <motion.div className="px-6 py-6 border-t border-light-border dark:border-iron"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            >
              <a href="#pricing" onClick={onClose}
                className="flex items-center justify-center gap-2 w-full bg-light-plasma dark:bg-plasma text-white dark:text-void font-bold text-sm tracking-widest uppercase px-6 py-3 rounded-md hover:brightness-110 active:scale-95 transition-all duration-200"
              >
                <Zap size={15} strokeWidth={2.5} /> Join Now
              </a>
            </motion.div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-light-raised/80 dark:bg-charcoal/80 backdrop-blur-xl border-b border-light-border dark:border-iron shadow-light-card dark:shadow-none'
            : 'bg-transparent border-b border-transparent',
        )}
      >
        <div className="container-ironforge">
          <div className="flex items-center justify-between h-16">
            <LogoMark />
            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => <NavLink key={link.href} {...link} />)}
            </nav>
            <div className="hidden md:flex items-center gap-3">
              <a href="#" className="text-sm font-medium text-light-muted dark:text-ash hover:text-light-body dark:hover:text-bone transition-colors uppercase tracking-wide">
                Sign In
              </a>
              <ThemeToggle />
              <motion.a href="#pricing"
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-1.5 bg-light-plasma dark:bg-plasma text-white dark:text-void font-bold text-sm tracking-widest uppercase px-5 py-2.5 rounded-md hover:brightness-110 transition-all duration-200 shadow-light-glow dark:shadow-plasma-sm"
              >
                <Zap size={14} strokeWidth={3} /> Join Now
              </motion.a>
            </div>
            <button onClick={() => setMenuOpen(true)}
              className="md:hidden p-2 text-light-muted dark:text-ash hover:text-light-body dark:hover:text-bone hover:bg-light-surface dark:hover:bg-steel rounded-md transition-colors"
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
        {scrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-light-plasma/30 dark:via-plasma/30 to-transparent" />
        )}
      </motion.header>
      <MobileMenu isOpen={menuOpen} onClose={closeMenu} />
    </>
  )
}
