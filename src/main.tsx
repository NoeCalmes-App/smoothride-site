import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { initialiserMesure } from './lib/mesure'
import { ambiance } from './config/site'

// L'ambiance du site (claire ou nuit) : une seule, choisie dans config/site.ts.
document.documentElement.dataset.ambiance = ambiance

initialiserMesure()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
