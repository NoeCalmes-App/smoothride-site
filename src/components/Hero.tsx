import { Car } from 'lucide-react'
import { app } from '../config/site'
import { StoreButtons } from './StoreButtons'
import { useEcrans } from '../assets/reel/ecrans'

/**
 * Le haut de page (refait le 26 décembre 2026). TRÈS PEU DE CHOSES, exprès
 * (Noé : « trop chargée, il y a trop de choses ») :
 *
 *   - à gauche, la promesse, une phrase, les deux boutons de téléchargement ;
 *   - à droite, UN téléphone. Noé y veut le PREMIER écran de l'application
 *     (les deux routes dessinées, « beaucoup plus parlant ») ; le même écran
 *     en clair et en sombre, selon l'ambiance (src/assets/reel/ecrans.ts) ;
 *   - derrière, UN ruban vert : la route douce, celle de la bannière Google
 *     Play de l'application. Il se trace à l'arrivée, puis un point roule
 *     dessus, sans à-coup.
 *
 * Rien d'autre : ni second téléphone, ni route en pointillé, ni pastilles.
 */
const ROUTE_DOUCE = 'M-900 720 C -560 720, -260 720, -60 690 C 110 664, 200 560, 300 430 C 400 300, 560 300, 700 240 C 810 192, 890 130, 990 40'

export function Hero() {
  const { ecranAccueil } = useEcrans()
  return (
    <section className="relative overflow-hidden bg-bg text-ink">
      {/* LE FOND (Noé, 26/12/2026 : « mettre quelque chose derrière pour rendre plus joli, léger ») : une grande
          bosse douce, celle du logo (le dos-d'âne), et une lueur verte derrière le téléphone. AUCUN TRAIT : un essai
          de plan de ville en lignes fines a été refusé (« c'est pas beau »). En noir la bosse est GRISE (le vert
          foncé sur noir faisait terne, Noé a choisi « le premier »). Sur ordinateur seulement. */}
      <div className="fond-haut" aria-hidden="true">
        <svg viewBox="0 0 1000 600" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id="fond-bosse" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: 'var(--fond-bosse)', stopOpacity: 'var(--fond-bosse-fort)' }} />
              <stop offset="1" style={{ stopColor: 'var(--fond-bosse)', stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path d="M0 600 C 0 120, 1000 120, 1000 600 Z" fill="url(#fond-bosse)" />
        </svg>
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pt-12 md:px-8 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6 lg:py-20">
        <div className="relative z-10 min-w-0 text-center lg:text-left">
          <h1 className="promesse text-[8.8vw] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[3rem] md:text-[3.6rem] xl:text-[4.1rem]">
            {app.accroche[0]}
            <em className="text-jade">{app.accroche[1]}</em>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[17px] leading-relaxed text-ink-2 md:text-[19px] lg:mx-0">{app.description}</p>
          <StoreButtons className="mt-7 justify-center lg:justify-start" />
          <p className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold leading-none text-ink-2">
            <Car size={18} strokeWidth={2.2} className="shrink-0 text-jade" aria-hidden="true" />
            <span className="cale">Disponible sur {app.voiture}</span>
          </p>
        </div>

        <div className="relative mx-auto flex h-[470px] w-full max-w-[520px] justify-center lg:h-[600px] lg:max-w-none">
          <svg className="trace left-1/2 top-0 h-full w-[150%] -translate-x-1/2 lg:left-[-22%] lg:w-[150%] lg:translate-x-0" viewBox="0 0 920 700" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <path className="trace-doux" d={ROUTE_DOUCE} strokeWidth="20" strokeLinecap="round" pathLength={1} />
            <g className="trace-point" style={{ offsetPath: `path('${ROUTE_DOUCE}')` }}>
              <circle r="18" fill="#fff" stroke="#0a1f19" strokeWidth="2.5" />
              <circle r="8" fill="#0a1f19" />
            </g>
          </svg>
          <div className="relative lg:rotate-[4deg]">
            <div className="phone phone-devant flotte">
              <img src={ecranAccueil.src} width={954} height={ecranAccueil.hauteur} alt={ecranAccueil.alt} loading="eager" fetchPriority="high" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
