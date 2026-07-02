import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { TRPCProvider } from '@/providers/trpc'
import { initLang } from '@/i18n'
import './index.css'
import App from './App.tsx'

// Set language before hydration so server and client markup match (esp. /ar pages)
initLang()

const container = document.getElementById('root')!
const app = (
  <BrowserRouter>
    <TRPCProvider>
      <App />
    </TRPCProvider>
  </BrowserRouter>
)

if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
