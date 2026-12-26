import { useEffect, useRef, useState } from 'react'
import { trajets } from '../assets/reel/ecrans'

/**
 * « DEUX ROUTES. À TOI DE CHOISIR. » : l'écran « Choisis ton trajet » de
 * l'application, à essayer sur le site.
 *
 * Les deux cartes sont celles de l'application. En choisir une change la
 * route dessinée à côté, tracée en trait épais comme le signe de
 * l'application : les dos-d'âne du plus rapide en rouge, ou ceux du plus
 * doux en vert. Un point roule dessus et saute sur chaque dos-d'âne.
 *
 * ⚠️ LES CHIFFRES SONT CEUX DE L'ÉCRAN DU HAUT DE PAGE : ils sont écrits à
 * côté de cet écran, dans src/assets/reel/ecrans.ts, pas ici.
 *
 * La bascule tourne seule (le plus doux, le plus rapide, le plus doux…) tant
 * que le bloc est à l'écran. Dès que le visiteur touche une carte, plus rien
 * ne bouge sans lui. Avec « réduire les animations », la route est la douce
 * et rien ne tourne.
 */
type Choix = 'rapide' | 'doux'

// Les chiffres viennent de src/assets/reel/ecrans.ts : ce sont ceux de l'écran
// du haut de page : les mêmes chiffres dans les deux ambiances du site.
const TRAJETS: Record<Choix, { nom: string; minutes: number; dos: number }> = { rapide: trajets.rapide, doux: trajets.doux }

// Le dessin : 600 de large, le trait à 74 de haut. Autant d'emplacements que
// de dos-d'âne sur le plus rapide ; sur le plus doux, il n'en reste que les
// siens, répartis sur toute la route (aucun : la route est plate).
const LARGEUR = 600
const SOL = 74
const NOMBRE = TRAJETS.rapide.dos
const PAS = (LARGEUR - 60) / NOMBRE
const EMPLACEMENTS = Array.from({ length: NOMBRE }, (_, i) => 30 + PAS * (i + 0.5))
const RESTENT = new Set(Array.from({ length: TRAJETS.doux.dos }, (_, k) => Math.round(((k + 0.5) * NOMBRE) / TRAJETS.doux.dos - 0.5)))
const estLeve = (i: number, choix: Choix) => choix === 'rapide' || RESTENT.has(i)
const DEMI_DOS = Math.min(20, PAS * 0.3)
const TRAIT_DOS = NOMBRE > 8 ? 7 : 9
const HAUT_DOS = Math.min(54, DEMI_DOS * 2.9)
// La bascule tourne seule, assez vite, tant que le visiteur n'a rien touché.
const CADENCE = 2200
const DUREE_TRAVERSEE = 5200
const DEMI_LARGEUR = DEMI_DOS + 4
const HAUTEUR_SAUT = HAUT_DOS * 0.62

export function Route() {
  const [choix, setChoix] = useState<Choix>('rapide')
  const touche = useRef(false)
  const bloc = useRef<HTMLDivElement>(null)
  const point = useRef<SVGGElement>(null)
  const choixCourant = useRef<Choix>('rapide')

  useEffect(() => {
    choixCourant.current = choix
  }, [choix])

  // La bascule tourne seule dès que le bloc arrive à l'écran : le plus doux,
  // le plus rapide, le plus doux… Un appui du visiteur l'arrête pour de bon.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !bloc.current) {
      const attente = window.setTimeout(() => {
        if (!touche.current) setChoix('doux')
      }, 0)
      return () => window.clearTimeout(attente)
    }
    let tour = 0
    const veille = new IntersectionObserver(
      vues => {
        window.clearInterval(tour)
        if (!vues.some(v => v.isIntersecting)) return
        tour = window.setInterval(() => {
          if (touche.current) return window.clearInterval(tour)
          setChoix(c => (c === 'rapide' ? 'doux' : 'rapide'))
        }, CADENCE)
      },
      { threshold: 0.45 },
    )
    veille.observe(bloc.current)
    return () => {
      veille.disconnect()
      window.clearInterval(tour)
    }
  }, [])

  // Le point roule, et saute sur chaque dos-d'âne levé.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let image = 0
    const depart = performance.now()
    const rouler = (t: number) => {
      const x = (((t - depart) % DUREE_TRAVERSEE) / DUREE_TRAVERSEE) * (LARGEUR + 60) - 30
      let saut = 0
      EMPLACEMENTS.forEach((place, i) => {
        if (!estLeve(i, choixCourant.current)) return
        const ecart = Math.abs(x - place)
        if (ecart < DEMI_LARGEUR) saut = Math.max(saut, HAUTEUR_SAUT * Math.cos((Math.PI / 2) * (ecart / DEMI_LARGEUR)) ** 2)
      })
      point.current?.setAttribute('transform', `translate(${x.toFixed(1)} ${(SOL - 11 - saut).toFixed(1)})`)
      image = requestAnimationFrame(rouler)
    }
    image = requestAnimationFrame(rouler)
    return () => cancelAnimationFrame(image)
  }, [])

  const choisir = (c: Choix) => {
    touche.current = true
    setChoix(c)
  }
  const t = TRAJETS[choix]

  return (
    <section className="bg-bg">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <div ref={bloc} className="grid items-center gap-8 rounded-[32px] border border-line bg-surface p-6 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-12">
          <div>
            <h2 className="text-[2rem] font-extrabold leading-[1.06] tracking-[-0.03em] md:text-[2.8rem]">
              Deux routes. <span className="block text-jade">À toi de choisir.</span>
            </h2>
            <div className="mt-7 grid gap-3" role="group" aria-label="Choisis ton trajet">
              {(Object.keys(TRAJETS) as Choix[]).map(c => {
                const trajet = TRAJETS[c]
                const actif = choix === c
                const rouge = c === 'rapide'
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => choisir(c)}
                    aria-pressed={actif}
                    className={`trajet flex items-center justify-between gap-3 rounded-card border bg-bg px-4 py-3.5 text-left transition-colors md:px-5 md:py-4 ${actif ? 'trajet-actif border-jade' : 'border-line hover:border-ink-3'}`}
                  >
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className={`h-2 w-2 shrink-0 rounded-full ${rouge ? 'bg-rouge' : 'bg-jade'}`} aria-hidden="true" />
                        <span className="cale text-[16px] font-extrabold md:text-[17px]">{trajet.nom}</span>
                      </span>
                      <span className={`mt-2 inline-flex whitespace-nowrap rounded-pill border px-2.5 py-1 text-[13px] font-bold leading-none ${rouge ? 'border-rouge/50 text-rouge-fg' : 'border-jade/50 text-jade'}`}>
                        <span className="cale">{trajet.dos}&nbsp;dos-d'âne</span>
                      </span>
                    </span>
                    <span className="cale shrink-0 text-[20px] font-extrabold md:text-[22px]">{trajet.minutes}&nbsp;min</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className={`profil profil-${choix} rounded-[24px] bg-bg p-6 md:p-8`}>
            <p className="flex items-end gap-3" aria-live="polite">
              <span className="text-[5rem] font-black leading-[0.8] tracking-[-0.05em] md:text-[7rem]">{t.dos}</span>
              <span className="pb-1 text-[18px] font-extrabold leading-tight text-ink md:text-[22px]">
                dos-d'âne
                <span className="block text-[15px] font-semibold text-ink-2 md:text-[17px]">en {t.minutes} minutes</span>
              </span>
            </p>
            <svg className="mt-6 block w-full" viewBox={`0 0 ${LARGEUR} 96`} fill="none" aria-hidden="true">
              <path d={`M6 ${SOL} H${LARGEUR - 6}`} stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
              {EMPLACEMENTS.map((x, i) => (
                <path
                  key={x}
                  className={`profil-dos ${estLeve(i, choix) ? '' : 'profil-dos-plat'}`}
                  style={{ transitionDelay: `${i * 30}ms` }}
                  d={`M${x - DEMI_DOS} ${SOL} C${x - DEMI_DOS} ${SOL - HAUT_DOS} ${x + DEMI_DOS} ${SOL - HAUT_DOS} ${x + DEMI_DOS} ${SOL}`}
                  stroke="currentColor"
                  strokeWidth={TRAIT_DOS}
                  strokeLinecap="round"
                />
              ))}
              <g ref={point} transform={`translate(214 ${SOL - 11})`}>
                <circle r="13" fill="#fff" stroke="#0a1f19" strokeWidth="2" />
                <circle r="5.5" fill="#0a1f19" />
              </g>
            </svg>
            <p className="mt-5 text-[15px] font-semibold text-ink-2 md:text-[16px]">
              {choix === 'doux' ? trajets.gain : 'Le chemin le plus court, bosse après bosse.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
