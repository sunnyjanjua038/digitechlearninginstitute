import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './hooks/useTheme.jsx'
import { initAnalytics } from './lib/analytics.js'
import { installWhatsAppTracking } from './lib/whatsapp.js'

initAnalytics()
installWhatsAppTracking()

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
)

// Pre-rendered pages arrive with HTML inside #root: attach to it. The dev
// server and the 404 fallback page arrive empty: render from scratch.
if (container.firstElementChild) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
