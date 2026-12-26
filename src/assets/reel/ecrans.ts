// LES ÉCRANS SUIVENT L'AMBIANCE DU SITE (règle de Noé, 26/12/2026) : écrans
// sombres sur le site noir, écrans clairs sur le site blanc. Changer
// `ambiance` dans src/config/site.ts suffit : tout ce qui dépend des écrans
// (images, chiffres de « Deux routes », cases) est choisi ici.
//
//   - NUIT : les VRAIES captures de l'application (reel-*.webp), celles des
//     visuels des stores (smoothride-app/docs/store/ecrans). Ce sont les bons
//     écrans (Noé : les écrans de la maquette sont « les anciens »).
//   - CLAIR : il n'existe pas encore de vraies captures en clair. En
//     attendant, ce jeu vient de la maquette (accueil, carte, comparaison,
//     signalement) : à remplacer par de vraies captures avant toute mise en
//     ligne en clair.
//
// La voiture : une vraie capture CarPlay dans chaque ambiance.
import { ambiance } from '../../config/site'
import accueilClair from './accueil.webp'
import carteClair from './carte.webp'
import comparaisonClair from './comparaison.webp'
import signalementClair from './signalement.webp'
import reelComparaison from './reel-comparaison.webp'
import reelCarte from './reel-carte.webp'
import reelConduite from './reel-conduite.webp'
import reelSignalement from './reel-signalement.webp'
import voitureNuit from './voiture.webp'
import voitureClair from './voiture-clair.webp'

const nuit = ambiance === 'nuit'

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

/** Le téléphone du haut de page. */
export const ecranAccueil: Ecran = nuit
  ? { src: reelComparaison, hauteur: 2068, alt: "Dans l'application, l'écran « Choisis ton trajet » : le plus rapide, 15 minutes et 12 dos-d'âne, et le plus doux, 17 minutes et 6 dos-d'âne" }
  : { src: accueilClair, hauteur: 2139, alt: "Le premier écran de l'application : deux routes, le plus rapide en 18 minutes avec 4 dos-d'âne, le plus doux en 20 minutes sans aucun" }

/** « Deux routes » : LES CHIFFRES DE L'ÉCRAN DU HAUT DE PAGE, jamais d'autres. */
export const trajets: { rapide: Trajet; doux: Trajet; gain: string } = nuit
  ? {
      rapide: { nom: 'Le plus rapide', minutes: 15, dos: 12 },
      doux: { nom: 'Le plus doux', minutes: 17, dos: 6 },
      gain: "Deux minutes de plus, six dos-d'âne en moins.",
    }
  : {
      rapide: { nom: 'Le plus rapide', minutes: 18, dos: 4 },
      doux: { nom: 'Le plus doux', minutes: 20, dos: 0 },
      gain: "Deux minutes de plus, plus un seul dos-d'âne.",
    }

export const ecranCarte: Ecran = nuit
  ? { src: reelCarte, hauteur: 2068, alt: "La carte de l'application, avec les dos-d'âne connus autour de toi" }
  : { src: carteClair, hauteur: 2139, alt: "La carte de l'application, avec les dos-d'âne connus autour de toi" }

/** Les deux petites cases. Jamais l'écran du haut de page une seconde fois. */
export const petitesCases: Case[] = nuit
  ? [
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
    ]
  : [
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
    ]

// La voiture : de VRAIES captures CarPlay dans les deux ambiances. Celle du
// site clair est une capture du simulateur en apparence claire, faite par Noé
// le 26/12/2026 (Bureau › SmoothRide-CarPlay-blanc, « 5-paris-guidage », celle à 1,9 km, choisie par lui) ;
// celle de la nuit date du 24/10/2026, avant la refonte de l'écran de conduite.
export const ecranVoiture: Ecran = nuit
  ? { src: voitureNuit, hauteur: 726, alt: 'SmoothRide sur CarPlay : la prochaine instruction, 16 minutes, 5,2 km' }
  : { src: voitureClair, hauteur: 720, alt: 'SmoothRide sur CarPlay : la prochaine instruction dans 1,9 km, 10 minutes, 2,2 km' }
