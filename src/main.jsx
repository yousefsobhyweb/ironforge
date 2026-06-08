import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './components/ThemeProvider.jsx'

/* ─────────────────────────────────────────────────────────────────────────
   ThemeProvider MUST be the outermost wrapper so next-themes can inject
   the 'dark' class onto <html> before any component renders.
   ───────────────────────────────────────────────────────────────────────── */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
