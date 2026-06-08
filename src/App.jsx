import { useTheme } from 'next-themes'
import { useState, useEffect } from 'react'
import Navbar   from './components/layout/Navbar'
import Footer   from './components/layout/Footer'
import Hero     from './components/sections/Hero'
import Stats    from './components/sections/Stats'
import Programs from './components/sections/Programs'
import Trainers from './components/sections/Trainers'
import Pricing  from './components/sections/Pricing'

export default function App() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  // Default dark until mounted (avoids flash)
  const isDark = mounted ? resolvedTheme === 'dark' : true

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-light-bg dark:bg-void">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Programs isDark={isDark} />
        <Trainers isDark={isDark} />
        <Pricing  isDark={isDark} />
      </main>
      <Footer />
    </div>
  )
}
