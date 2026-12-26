import { useSyncExternalStore } from 'react'
import { ambiance as parDefaut } from '../config/site'

/**
 * L'AMBIANCE DU SITE : « nuit » (le noir, par défaut) ou « clair ».
 *
 * Le visiteur la change avec le bouton de l'en-tête (soleil / lune). Tout suit
 * d'un coup : les couleurs (index.css lit `data-ambiance` sur <html>), le
 * logo, et les écrans (src/assets/reel/ecrans.ts).
 *
 * LE CHOIX N'EST PAS ENREGISTRÉ : il vaut pour la visite, et le site rouvre en
 * noir. Exprès : rien de plus n'est gardé dans le navigateur, la page
 * Confidentialité n'a donc rien à ajouter.
 */
export type Ambiance = 'clair' | 'nuit'

const COULEUR_BARRE: Record<Ambiance, string> = { clair: '#FFFFFF', nuit: '#070A09' }
const abonnes = new Set<() => void>()
let courante: Ambiance = parDefaut

function poser(a: Ambiance) {
  courante = a
  document.documentElement.dataset.ambiance = a
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COULEUR_BARRE[a])
  abonnes.forEach(f => f())
}

/** Au démarrage : l'ambiance par défaut de src/config/site.ts. */
export function initialiserAmbiance() {
  poser(parDefaut)
}

export function basculerAmbiance() {
  poser(courante === 'nuit' ? 'clair' : 'nuit')
}

function abonner(f: () => void) {
  abonnes.add(f)
  return () => { abonnes.delete(f) }
}

export function useAmbiance(): Ambiance {
  return useSyncExternalStore(abonner, () => courante, () => parDefaut)
}
