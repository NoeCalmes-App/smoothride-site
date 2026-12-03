// LA MESURE DU SITE : Google Analytics 4 et pixel Meta (devis INT-2026-224).
//
// RÈGLE CNIL : RIEN NE SE CHARGE SANS ACCORD. Tant que le visiteur n'a pas
// cliqué « Accepter » dans le bandeau, aucun script de Google ni de Meta n'est
// téléchargé, aucun cookie n'est posé. Le refus est aussi simple que l'accord
// (deux boutons identiques) et le choix est redemandé au bout de 6 mois.
//
// CE QUI EST MESURÉ :
//   - la page vue (chaque changement de page du routeur) ;
//   - le clic vers l'App Store ou Google Play (`clic_store` dans Analytics,
//     `ClicStore` dans Meta, avec le store et la campagne d'origine).
// Aucun nom, e-mail ou téléphone : le site n'en collecte pas.
//
// LES CAMPAGNES (liens de suivi) : une visite qui arrive par un lien
// `?utm_source=…&utm_campaign=…` garde sa campagne jusqu'au clic sur un store,
// qui la transmet : `ct` côté Apple (lien de campagne App Store Connect),
// `referrer` côté Google Play. Les téléchargements par campagne se lisent
// alors dans App Store Connect et la Play Console. Voir docs/liens-de-suivi.md.

export const MESURE = {
  /** Google Analytics 4, compte « SmoothRide », propriété « smoothride.fr ». */
  ga4: 'G-PD2M8VH30J',
  /** Pixel Meta « SmoothRide · site », portefeuille business SmoothRide. */
  pixelMeta: '1705335387644718',
  /** Jeton fournisseur App Store Connect (paramètre `pt` des liens de campagne) :
   *  l'identifiant fournisseur de l'équipe « Gerfaut mickael » (relevé le 03/12/2026). */
  appleProvider: '129396715',
} as const

const CLE_CHOIX = 'sr-mesure'
const DUREE_CHOIX_MS = 182 * 24 * 3600 * 1000 // 6 mois, recommandation CNIL
const CLE_CAMPAGNE = 'sr-campagne'

export type Choix = 'accepte' | 'refuse'

type Gtag = (...args: unknown[]) => void
type Fbq = ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown }
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
    fbq?: Fbq
    _fbq?: Fbq
  }
}

function lire(cle: string): string | null {
  try { return localStorage.getItem(cle) } catch { return null }
}
function ecrire(cle: string, valeur: string | null) {
  try {
    if (valeur === null) localStorage.removeItem(cle)
    else localStorage.setItem(cle, valeur)
  } catch { /* navigation privée */ }
}

/** Le choix du visiteur, ou null s'il n'a pas encore choisi (ou si c'est trop vieux). */
export function choixEnregistre(): Choix | null {
  const brut = lire(CLE_CHOIX)
  if (!brut) return null
  try {
    const { choix, le } = JSON.parse(brut) as { choix: Choix; le: number }
    if (Date.now() - le > DUREE_CHOIX_MS) return null
    return choix === 'accepte' || choix === 'refuse' ? choix : null
  } catch {
    return null
  }
}

let actif = false
const abonnes = new Set<() => void>()
export function surChangement(f: () => void) { abonnes.add(f); return () => { abonnes.delete(f) } }

/** Enregistre le choix ; « accepte » charge les deux outils tout de suite. */
export function enregistrerChoix(choix: Choix) {
  ecrire(CLE_CHOIX, JSON.stringify({ choix, le: Date.now() }))
  if (choix === 'accepte') demarrer(true)
  else arreter()
  abonnes.forEach(f => f())
}

/** Rouvre le bandeau (lien « Gérer les cookies » du pied de page). */
export function oublierChoix() {
  ecrire(CLE_CHOIX, null)
  abonnes.forEach(f => f())
}

function charger(src: string) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

// envoyerPage : true quand l'accord arrive par le bandeau (la page en cours n'a
// pas encore été comptée) ; au démarrage, c'est le routeur qui l'envoie.
function demarrer(envoyerPage: boolean) {
  if (actif) return
  actif = true
  capterCampagne()

  // Google Analytics 4. send_page_view: false : le routeur envoie lui-même
  // chaque page (le site n'a qu'un seul chargement HTML).
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer!.push(arguments) } // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date())
  window.gtag('config', MESURE.ga4, { send_page_view: false, anonymize_ip: true })
  charger(`https://www.googletagmanager.com/gtag/js?id=${MESURE.ga4}`)

  // Pixel Meta (code officiel, réécrit sans minification).
  if (!window.fbq) {
    const fbq: Fbq = function (...args: unknown[]) {
      if (fbq.callMethod) (fbq.callMethod as (...a: unknown[]) => void)(...args)
      else fbq.queue!.push(args)
    }
    fbq.push = fbq
    fbq.loaded = true
    fbq.version = '2.0'
    fbq.queue = []
    window.fbq = fbq
    window._fbq = fbq
    charger('https://connect.facebook.net/en_US/fbevents.js')
  }
  window.fbq('init', MESURE.pixelMeta)
  if (envoyerPage) pageVue(location.pathname + location.search)
}

// Les cookies de Google Analytics (_ga, _ga_XXXX) et du pixel (_fbp, _fbc),
// effacés au refus : sur le domaine exact et sur « .smoothride.fr », où
// gtag les pose.
function effacerCookies() {
  const noms = document.cookie.split(';').map(c => c.split('=')[0].trim()).filter(n => /^(_ga|_gid|_fbp|_fbc)/.test(n))
  const hote = location.hostname
  const domaines = ['', hote, `.${hote}`, `.${hote.split('.').slice(-2).join('.')}`]
  for (const nom of noms) for (const d of domaines) {
    document.cookie = `${nom}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`
  }
  try { sessionStorage.removeItem(CLE_CAMPAGNE) } catch { /* rien */ }
}

function arreter() {
  // Un visiteur qui retire son accord : plus rien ne part, ses cookies de
  // mesure sont effacés. Les scripts déjà chargés restent en mémoire jusqu'au
  // rechargement, qu'on force.
  effacerCookies()
  if (actif) location.reload()
}

/** À appeler au démarrage : relance la mesure si l'accord existe déjà. */
export function initialiserMesure() {
  const choix = choixEnregistre()
  if (choix === 'accepte') demarrer(false)
  else effacerCookies()
}

export function pageVue(chemin: string) {
  if (!actif) return
  window.gtag?.('event', 'page_view', { page_path: chemin, page_location: location.href, page_title: document.title })
  window.fbq?.('track', 'PageView')
}

export type Store = 'app_store' | 'google_play'

export function clicStore(store: Store) {
  if (!actif) return
  const c = campagne()
  const params = { store, campagne: c.utm_campaign ?? '(aucune)', source: c.utm_source ?? '(directe)' }
  window.gtag?.('event', 'clic_store', params)
  window.fbq?.('trackCustom', 'ClicStore', params)
}

// ---------------------------------------------------------------- campagnes

const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const
type Campagne = Partial<Record<(typeof UTM)[number], string>>

function depuisUrl(): Campagne {
  const p = new URLSearchParams(location.search)
  const c: Campagne = {}
  for (const k of UTM) {
    const v = p.get(k)
    if (v) c[k] = v.slice(0, 100)
  }
  return c
}

function capterCampagne() {
  const c = depuisUrl()
  if (Object.keys(c).length) {
    try { sessionStorage.setItem(CLE_CAMPAGNE, JSON.stringify(c)) } catch { /* rien */ }
  }
}

/** La campagne de la visite : celle de l'adresse, sinon celle gardée (avec accord). */
export function campagne(): Campagne {
  const ici = depuisUrl()
  if (Object.keys(ici).length) return ici
  if (!actif) return {}
  try { return JSON.parse(sessionStorage.getItem(CLE_CAMPAGNE) ?? '{}') as Campagne } catch { return {} }
}

/**
 * Le lien du store, avec la campagne de la visite.
 * Apple : `pt` (fournisseur) + `ct` (campagne, 40 caractères max) + `mt=8`.
 * Google Play : `referrer` encodé, lu par la Play Console (acquisition par campagne).
 */
export function lienStore(store: Store, base: string): string {
  const c = campagne()
  if (!c.utm_campaign && !c.utm_source) return base
  const url = new URL(base)
  if (store === 'app_store') {
    if (!MESURE.appleProvider) return base
    const ct = [c.utm_source, c.utm_campaign, c.utm_content].filter(Boolean).join('-').slice(0, 40)
    url.searchParams.set('pt', MESURE.appleProvider)
    url.searchParams.set('ct', ct)
    url.searchParams.set('mt', '8')
  } else {
    const ref = new URLSearchParams()
    for (const k of UTM) if (c[k]) ref.set(k, c[k]!)
    url.searchParams.set('referrer', ref.toString())
  }
  return url.toString()
}
