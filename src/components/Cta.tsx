import { app, stores } from '../config/site'
import { StoreButtons } from './StoreButtons'

/** La phrase suit les liens de site.ts : elle ne promet jamais un store absent. */
function disponibilite(nom: string) {
  if (stores.appStore && stores.googlePlay) return `${nom} est disponible sur l'App Store et Google Play.`
  if (stores.googlePlay) return `${nom} est disponible sur Google Play, et arrive bientôt sur l'App Store.`
  if (stores.appStore) return `${nom} est disponible sur l'App Store, et arrive bientôt sur Google Play.`
  return `${nom} arrive sur l'App Store et Google Play.`
}

export function Cta() {
  return (
    <section className="bg-bg text-ink">
      <div className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <div className="fin px-6 py-16 text-center md:px-10 md:py-24">
          {/* Le signe de l'application en grand : la route entre par une bosse et repart plate. */}
          <svg className="fin-signe" viewBox="0 0 1200 240" fill="none" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            <path d="M-20 214 H50 C50 90 250 90 250 214 H1220" stroke="currentColor" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="relative">
            <h2 className="text-[2.3rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-balance md:text-[3.8rem]">Prêt à rouler plus doux ?</h2>
            <p className="mx-auto mt-4 max-w-xl text-[17px] font-semibold leading-relaxed opacity-80 md:text-[19px]">{disponibilite(app.nom)}</p>
            <div className="mt-8 flex justify-center">
              <StoreButtons />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
