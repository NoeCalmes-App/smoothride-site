import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { initialiserMesure } from './lib/mesure'
import { initialiserAmbiance } from './lib/ambiance'

// L'ambiance du site (nuit par défaut, claire au choix du visiteur) : voir lib/ambiance.ts.
initialiserAmbiance()

initialiserMesure()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
