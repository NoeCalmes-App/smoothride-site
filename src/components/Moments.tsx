import { app } from '../config/site'
import { useEcrans } from '../assets/reel/ecrans'

/**
 * QUATRE CASES, de tailles différentes (deux grandes, deux petites), une
 * phrase et une ligne chacune, sur un écran de l'application. Jamais deux
 * fois le même écran, ni deux écrans qui se ressemblent.
 *
 *   - la carte : le téléphone entier, penché ;
 *   - les deux petites : seulement la partie de l'écran où est l'information
 *     (le haut ou le bas ; le reste s'efface en fondu) ;
 *   - la voiture : le titre au-dessus, l'écran de bord en dessous (une vraie
 *     capture CarPlay, dans un cadre dessiné).
 *
 * Les écrans et les textes des petites cases dépendent de l'ambiance du site :
 * ils sont choisis dans src/assets/reel/ecrans.ts. Chaque phrase se vérifie
 * sur l'écran qu'elle coiffe. « 120 000 dos-d'âne » est le chiffre des visuels
 * des stores et de l'application : s'il change là-bas, il change ici.
 */
export function Moments() {
  const { ecranCarte, ecranVoiture, petitesCases } = useEcrans()
  const [premiere, seconde] = petitesCases
  return (
    <section className="bg-bg" id="decouvrir">
      <ul className="mx-auto grid max-w-6xl gap-4 px-5 pb-14 md:grid-cols-6 md:gap-5 md:px-8 md:pb-20">
        <li className="case md:col-span-4 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-6">
          <div className="p-7 md:p-10 md:pr-0">
            <h3 className="case-titre">Plus de 120&nbsp;000 dos&#8209;d'âne, déjà sur la carte.</h3>
            <p className="case-ligne">Tu vois ceux de ta route avant de partir.</p>
          </div>
          <div className="flex justify-center px-7 md:px-12">
            <div className="phone phone-case mt-2 -mb-[150px] md:mt-12 md:-mb-[170px] md:rotate-[5deg]">
              <img src={ecranCarte.src} width={954} height={ecranCarte.hauteur} loading="lazy" alt={ecranCarte.alt} />
            </div>
          </div>
        </li>

        {[premiere, seconde].map(c => (
          <li key={c.titre} className="case flex flex-col md:col-span-2">
            <div className="p-7 md:p-9">
              <h3 className="case-titre">{c.titre}</h3>
              <p className="case-ligne">{c.ligne}</p>
            </div>
            <div className={`partie-ecran partie-${c.partie} mt-auto`}>
              <div className="phone phone-case">
                <img src={c.ecran.src} width={954} height={c.ecran.hauteur} loading="lazy" alt={c.ecran.alt} />
              </div>
            </div>
          </li>
        ))}

        <li className="case flex flex-col md:col-span-4">
          <div className="p-7 text-center md:p-9 md:pb-7">
            <h3 className="case-titre">Sur l'écran de ta voiture.</h3>
            <p className="case-ligne">{app.voiture}</p>
          </div>
          <div className="mx-auto mt-auto w-full max-w-[560px] px-7 pb-7 md:px-0 md:pb-10">
            <div className="tableau">
              <img src={ecranVoiture.src} width={1200} height={ecranVoiture.hauteur} loading="lazy" alt={ecranVoiture.alt} />
            </div>
          </div>
        </li>
      </ul>
    </section>
  )
}
