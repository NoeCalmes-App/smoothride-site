import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Logotype } from './Mark'
import { basculerAmbiance, useAmbiance } from '../lib/ambiance'

const liens = [
  { label: 'Support', path: '/support' },
  { label: 'Confidentialité', path: '/confidentialite' },
  { label: 'CGU', path: '/cgu' },
]

/**
 * Le bouton clair / sombre (Noé, 26/12/2026 : « si je veux passer au clair, je
 * clique »). Il montre où l'on VA : le soleil sur le site noir, la lune sur le
 * site blanc. Tout le site suit, écrans et logo compris.
 */
function BoutonAmbiance() {
  const nuit = useAmbiance() === 'nuit'
  const libelle = nuit ? 'Passer le site en clair' : 'Passer le site en sombre'
  return (
    <button
      type="button"
      onClick={basculerAmbiance}
      aria-label={libelle}
      title={libelle}
      className="flex h-10 w-10 items-center justify-center rounded-pill border border-line bg-surface text-ink transition-colors hover:bg-surface-2"
    >
      {nuit ? <Sun size={19} strokeWidth={2.2} aria-hidden="true" /> : <Moon size={19} strokeWidth={2.2} aria-hidden="true" />}
    </button>
  )
}

export function Header() {
  const [ouvert, setOuvert] = useState(false)
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-8">
        <Link to="/" aria-label="SmoothRide — accueil" className="text-ink" onClick={() => setOuvert(false)}>
          <Logotype />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigation principale">
          {liens.map(l => (
            <Link
              key={l.path}
              to={l.path}
              className={`cale text-[15px] font-semibold transition-colors ${pathname === l.path ? 'text-ink' : 'text-ink-2 hover:text-ink'}`}
            >
              {l.label}
            </Link>
          ))}
          <BoutonAmbiance />
        </nav>

        <div className="flex items-center gap-1.5 md:hidden">
          <BoutonAmbiance />
        <button
          type="button"
          onClick={() => setOuvert(o => !o)}
          aria-expanded={ouvert}
          aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          className="flex h-10 w-10 items-center justify-center rounded-control text-ink"
        >
          {ouvert ? <X size={24} /> : <Menu size={24} />}
        </button>
        </div>
      </div>

      {ouvert && (
        <nav className="border-t border-line bg-bg px-5 py-3 md:hidden" aria-label="Navigation mobile">
          <ul className="flex flex-col">
            {liens.map(l => (
              <li key={l.path}>
                <Link
                  to={l.path}
                  onClick={() => setOuvert(false)}
                  className={`cale block rounded-control px-3 py-3 text-[15px] font-semibold ${pathname === l.path ? 'bg-surface-2 text-ink' : 'text-ink-2'}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
