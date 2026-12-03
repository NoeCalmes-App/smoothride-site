import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { choixEnregistre, enregistrerChoix, surChangement } from '../lib/mesure'

/**
 * LE BANDEAU COOKIES (règles CNIL) : affiché tant que le visiteur n'a pas
 * choisi, « Refuser » aussi visible et aussi simple qu'« Accepter », aucune
 * case précochée, rien de chargé avant le clic. Il ne bloque pas la page : on
 * peut lire le site sans répondre (et sans être mesuré).
 * Le lien « Gérer les cookies » du pied de page le fait réapparaître.
 */
export function BandeauCookies() {
  const [visible, setVisible] = useState(() => choixEnregistre() === null)
  useEffect(() => surChangement(() => setVisible(choixEnregistre() === null)), [])
  if (!visible) return null

  const bouton =
    'inline-flex h-11 flex-1 items-center justify-center rounded-pill px-5 text-[15px] font-extrabold leading-none transition-transform hover:-translate-y-0.5 sm:flex-initial'

  return (
    <div role="region" aria-label="Cookies" className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-[20px] border border-line bg-surface p-5 shadow-2xl sm:flex-row sm:items-center sm:gap-6">
        <p className="text-[14px] leading-relaxed text-ink-2">
          Avec votre accord, nous mesurons la fréquentation du site et l'efficacité de nos publicités
          (Google Analytics et Meta). Aucun nom ni e-mail.{' '}
          <Link to="/confidentialite" className="font-semibold text-ink underline underline-offset-2">
            En savoir plus
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => enregistrerChoix('refuse')} className={`${bouton} bg-jade text-jade-ink`}>
            <span className="cale">Refuser</span>
          </button>
          <button type="button" onClick={() => enregistrerChoix('accepte')} className={`${bouton} bg-jade text-jade-ink`}>
            <span className="cale">Accepter</span>
          </button>
        </div>
      </div>
    </div>
  )
}
