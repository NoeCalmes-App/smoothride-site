import { stores } from '../config/site'
import { clicStore, lienStore, type Store } from '../lib/mesure'

/**
 * Les deux boutons de téléchargement.
 *
 * TANT QU'UN LIEN MANQUE dans src/config/site.ts, le bouton garde l'icône de
 * son store mais dit « Bientôt disponible » — le même mot pour les deux, et
 * jamais « Télécharger sur l'App Store » : on n'écrit pas une promesse que
 * le lien ne tient pas. Il n'a pas de href, pas de curseur de lien. Le jour
 * où l'app est publiée, coller l'adresse suffit.
 *
 * ICÔNE ET LIBELLÉ SUR LA MÊME LIGNE, CENTRÉS OPTIQUEMENT : `inline-flex` +
 * `items-center`, `line-height: 1`, et le calage `.cale` sur le libellé
 * (index.css) — sans lui, l'icône paraît plus basse que le texte, parce
 * qu'Overpass a l'axe haut. Mesuré : le centre des capitales tombe alors
 * sur le centre de l'icône.
 */
// ⚠️ VIEWBOX RESSERRÉ, PAS 0 0 24 24. Dans le carré de 24, le glyphe Apple ne
// fait que 18 de haut quand celui de Google Play en fait 19,7 : à taille de
// boîte égale, la pomme paraissait 8,6 % plus petite que le triangle, sur tous
// les boutons du site. Ce viewBox est celui du glyphe Apple élargi jusqu'à ce
// qu'il occupe la même fraction de sa boîte que l'autre (0,8208). Mesuré avec
// getBBox, pas à l'œil. Les deux gardent la même classe de taille.
const AppleIcon = () => (
  <svg className="h-5 w-5 shrink-0" viewBox="1.03 1.04 21.93 21.93" fill="currentColor" aria-hidden="true">
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
  </svg>
)

const GooglePlayIcon = () => (
  <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
  </svg>
)

interface StoreButtonProps {
  href: string
  actif: string
  icone: React.ReactNode
  principal: boolean
  store: string
  cle: Store
}

// Empilés sur mobile, côte à côte dès 640 px : deux « Bientôt disponible »
// ne tiennent pas sur une ligne de 375 px, et un libellé raccourci
// (« App Store ») promettrait un lien qui n'existe pas encore.
const BASE =
  'inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-pill px-5 text-[15px] font-extrabold leading-none whitespace-nowrap transition-transform sm:w-auto sm:flex-1 md:flex-initial md:px-6'

function StoreButton({ href, actif, icone, principal, store, cle }: StoreButtonProps) {
  // Les classes btn-plein / btn-second ne servent qu'au bloc de fin (index.css, .fin) : là, le premier bouton
  // est blanc et le second NOIR à texte blanc (Noé, 26/12/2026 : « inversé par rapport à Apple »). En haut de
  // page, rien ne change.
  const style = principal ? 'btn-plein bg-jade text-jade-ink' : 'btn-second border border-line bg-surface text-ink'
  if (!href) {
    return (
      <span className={`${BASE} ${style} cursor-default`} aria-disabled="true" title={`${store} — bientôt disponible`}>
        {icone}
        <span className="cale">Bientôt disponible</span>
      </span>
    )
  }
  return (
    // Le lien porte la campagne de la visite (lienStore), calculée au clic :
    // une campagne captée après le premier rendu compte aussi.
    <a
      href={href}
      onClick={e => { clicStore(cle); e.currentTarget.href = lienStore(cle, href) }}
      target="_blank"
      rel="noopener noreferrer"
      className={`${BASE} ${style} hover:-translate-y-0.5 active:translate-y-0`}>
      {icone}
      <span className="cale">{actif}</span>
    </a>
  )
}

// UN SEUL STORE EN LIGNE : son bouton passe en premier et prend la couleur
// pleine. Le bouton plein restait sinon sur l'App Store, « Bientôt
// disponible » et non cliquable, et le lien actif paraissait secondaire.
export function StoreButtons({ className = '' }: { className?: string }) {
  const googleSeul = !stores.appStore && Boolean(stores.googlePlay)
  const apple = <StoreButton key="apple" store="App Store" cle="app_store" href={stores.appStore} actif="Télécharger sur l'App Store" icone={<AppleIcon />} principal={!googleSeul} />
  const google = <StoreButton key="google" store="Google Play" cle="google_play" href={stores.googlePlay} actif="Télécharger sur Google Play" icone={<GooglePlayIcon />} principal={googleSeul} />
  return (
    <div className={`flex w-full flex-col gap-3 sm:flex-row md:w-auto ${className}`}>
      {googleSeul ? [google, apple] : [apple, google]}
    </div>
  )
}
