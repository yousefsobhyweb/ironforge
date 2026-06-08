import { ThemeProvider as NextThemesProvider } from 'next-themes'

/* ─────────────────────────────────────────────────────────────────────────
   ThemeProvider
   Wraps the entire app. next-themes handles:
   - System preference detection (prefers-color-scheme)
   - Persistence in localStorage
   - Zero-flash hydration via <html> class injection
   - SSR-safe (works with Vite too)

   attribute="class"  → toggles class="dark" on <html>
   defaultTheme="dark" → IRONFORGE defaults to dark
   enableSystem        → respects OS preference on first visit
   disableTransitionOnChange → we handle our own cinematic transition
   ───────────────────────────────────────────────────────────────────────── */
export function ThemeProvider({ children }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange={false}
    >
      {children}
    </NextThemesProvider>
  )
}
