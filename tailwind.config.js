/** @type {import('tailwindcss').Config} */
export default {
  // next-themes injects class="dark" on <html>
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ── Raw brand palette ────────────────────────────────────────
      colors: {
        plasma:   '#FF4D00',
        cyan:     '#00E5FF',
        void:     '#0A0A0A',
        charcoal: '#141414',
        steel:    '#1E1E1E',
        iron:     '#2A2A2A',
        ash:      '#6B6B6B',
        bone:     '#F0EDE8',
        ghost:    '#3A3A3A',

        // Light mode raw values
        'light-bg':      '#F4F1EB',
        'light-surface': '#E8E4DB',
        'light-raised':  '#FFFFFF',
        'light-border':  '#CCC8BF',
        'light-muted':   '#7A7570',
        'light-body':    '#1C1916',
        'light-plasma':  '#C43500',
        'light-cyan':    '#006E9C',

        // ── SEMANTIC tokens (CSS var–backed, flip on .dark) ─────────
        // Use these in components: bg-surface, text-body, border-divide, etc.
        // They resolve via CSS custom properties defined in index.css
        surface:    'var(--c-surface)',
        raised:     'var(--c-raised)',
        divide:     'var(--c-border)',
        body:       'var(--c-body)',
        secondary:  'var(--c-secondary)',
        accent:     'var(--c-accent)',
        'accent-2': 'var(--c-accent2)',
      },

      fontFamily: {
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
        body:    ['DM Sans', 'system-ui', 'sans-serif'],
      },

      boxShadow: {
        'plasma-sm':  '0 0 15px rgba(255,77,0,0.3)',
        'plasma-md':  '0 0 30px rgba(255,77,0,0.5)',
        'plasma-lg':  '0 0 60px rgba(255,77,0,0.4)',
        'cyan-sm':    '0 0 15px rgba(0,229,255,0.3)',
        'glass':      '0 8px 32px rgba(0,0,0,0.6)',
        'light-card': '0 4px 24px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.06)',
        'light-glow': '0 0 20px rgba(196,53,0,0.2)',
        'sun-glow':   '0 0 40px rgba(255,140,0,0.6)',
        'moon-glow':  '0 0 40px rgba(0,229,255,0.5)',
      },

      keyframes: {
        'spin-slow':    { to: { transform: 'rotate(360deg)' } },
        'toggle-burst': {
          '0%':   { transform: 'scale(1)',   opacity: '1' },
          '100%': { transform: 'scale(4)',   opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        textShimmer: {
          '0%,100%': { backgroundPosition: '0% center' },
          '50%':     { backgroundPosition: '100% center' },
        },
        scanLine: {
          '0%':   { transform: 'translateY(0)',    opacity: '0' },
          '10%':  { opacity: '0.6' },
          '90%':  { opacity: '0.6' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
      },
      animation: {
        'spin-slow':    'spin-slow 12s linear infinite',
        'toggle-burst': 'toggle-burst 0.6s ease-out forwards',
        'float':        'float 6s ease-in-out infinite',
        'text-shimmer': 'textShimmer 3s ease infinite',
        'scan-line':    'scanLine 4s linear infinite',
      },
    },
  },
  plugins: [],
}
