// LES ÉCRANS SUIVENT L'AMBIANCE DU SITE (règle de Noé, 26/12/2026) : écrans
// sombres sur le site noir, écrans clairs sur le site blanc. Le visiteur
// change d'ambiance avec le bouton de l'en-tête (src/lib/ambiance.ts) : les
// deux jeux vivent ici, `useEcrans()` rend celui de l'ambiance du moment.
//
//   - LE HAUT DE PAGE : le premier écran de l'application (les deux routes
//     dessinées), le même dans les deux ambiances, AVEC l'icône et le nom en
//     haut de l'écran (Noé, 26/12/2026 : « laisse icône et nom sur l'écran,
//     les deux »). Il vient de la maquette, en clair et en sombre.
//   - NUIT, le reste : les VRAIES captures de l'application (reel-*.webp),
//     celles des visuels des stores (smoothride-app/docs/store/ecrans).
//   - CLAIR, le reste : il n'existe pas encore de vraies captures en clair ;
//     ce jeu vient de la maquette (carte, comparaison, signalement), à
//     remplacer par de vraies captures dès qu'elles existent.
//
// La voiture : une vraie capture CarPlay dans chaque ambiance.
import { useAmbiance, type Ambiance } from '../../lib/ambiance'
import accueilNuit from './accueil-nuit.webp'
import accueilClair from './accueil.webp'
import carteClair from './carte.webp'
import comparaisonClair from './comparaison.webp'
import signalementClair from './signalement.webp'
import reelCarte from './reel-carte.webp'
import reelConduite from './reel-conduite.webp'
import reelSignalement from './reel-signalement.webp'
import voitureNuit from './voiture.webp'
import voitureClair from './voiture-clair.webp'

interface Ecran {
  src: string
  hauteur: number
  alt: string
}
interface Trajet {
  nom: string
  minutes: number
  dos: number
}
interface Case {
  titre: string
  ligne: string
  ecran: Ecran
  /** La partie de l'écran qu'on montre : là où est l'information. */
  partie: 'haut' | 'bas'
}

interface Jeu {
  /** Le téléphone du haut de page. */
  ecranAccueil: Ecran
  ecranCarte: Ecran
  /** Les deux petites cases. Jamais l'écran du haut de page une seconde fois. */
  petitesCases: Case[]
  ecranVoiture: Ecran
}

const ALT_ACCUEIL = "Le premier écran de l'application : deux routes, le plus rapide en 18 minutes avec 4 dos-d'âne, le plus doux en 20 minutes sans aucun"
const ALT_CARTE = "La carte de l'application, avec les dos-d'âne connus autour de toi"

/** « Deux routes » : LES CHIFFRES DE L'ÉCRAN DU HAUT DE PAGE, jamais d'autres. Les mêmes dans les deux ambiances. */
export const trajets: { rapide: Trajet; doux: Trajet; gain: string } = {
  rapide: { nom: 'Le plus rapide', minutes: 18, dos: 4 },
  doux: { nom: 'Le plus doux', minutes: 20, dos: 0 },
  gain: "Deux minutes de plus, plus un seul dos-d'âne.",
}

// La voiture : de VRAIES captures CarPlay dans les deux ambiances. Celle du
// site clair est une capture du simulateur en apparence claire, faite par Noé
// le 26/12/2026 (Bureau › SmoothRide-CarPlay-blanc, « 5-paris-guidage », celle à 1,9 km, choisie par lui) ;
// celle de la nuit date du 24/10/2026, avant la refonte de l'écran de conduite.
const JEUX: Record<Ambiance, Jeu> = {
  nuit: {
    ecranAccueil: { src: accueilNuit, hauteur: 2139, alt: ALT_ACCUEIL },
    ecranCarte: { src: reelCarte, hauteur: 2068, alt: ALT_CARTE },
    petitesCases: [
      {
        titre: 'Un clic pour en signaler un.',
        ligne: 'Visible par tous après confirmation.',
        partie: 'bas',
        ecran: { src: reelSignalement, hauteur: 2068, alt: "Au volant, la question « Un dos-d'âne ici ? » avec les boutons Non et Oui" },
      },
      {
        titre: 'Prévenu 200\u00a0mètres avant.',
        ligne: "L'alerte arrive avant le dos\u2011d'âne.",
        partie: 'haut',
        ecran: { src: reelConduite, hauteur: 2068, alt: "Au volant, l'alerte « Dos-d'âne dans 160 m » au-dessus de la carte" },
      },
    ],
    ecranVoiture: { src: voitureNuit, hauteur: 726, alt: 'SmoothRide sur CarPlay : la prochaine instruction, 16 minutes, 5,2 km' },
  },
  clair: {
    ecranAccueil: { src: accueilClair, hauteur: 2139, alt: ALT_ACCUEIL },
    ecranCarte: { src: carteClair, hauteur: 2139, alt: ALT_CARTE },
    petitesCases: [
      {
        titre: 'Un clic pour en signaler un.',
        ligne: 'Visible par tous après confirmation.',
        partie: 'bas',
        ecran: { src: signalementClair, hauteur: 2139, alt: "Après un signalement : « C'est noté », visible après 3 confirmations" },
      },
      {
        titre: 'Deux trajets, côte à côte.',
        ligne: "Les minutes et les dos\u2011d'âne de chacun.",
        partie: 'bas',
        ecran: { src: comparaisonClair, hauteur: 2139, alt: "L'écran « Choisis ton trajet » : le plus rapide et le plus doux, avec leurs minutes et leurs dos-d'âne" },
      },
    ],
    ecranVoiture: { src: voitureClair, hauteur: 720, alt: 'SmoothRide sur CarPlay : la prochaine instruction dans 1,9 km, 10 minutes, 2,2 km' },
  },
}

/** Les écrans de l'ambiance du moment. */
export function useEcrans(): Jeu {
  return JEUX[useAmbiance()]
}
