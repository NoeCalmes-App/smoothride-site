# SmoothRide — site vitrine

Landing page et pages légales de l'application mobile SmoothRide, publiées sur **smoothride.fr** par GitHub Pages. Site statique, sans backend. Depuis le 03/12/2026, mesure d'audience (Google Analytics 4) et pixel Meta, **seulement après accord** dans le bandeau cookies : `src/lib/mesure.ts` (identifiants, événements, campagnes) et `src/components/BandeauCookies.tsx`. Les liens de campagne et où lire les chiffres : `docs/liens-de-suivi.md`.

## Commandes

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ — tsc, vite, puis scripts/postbuild.mjs (404.html, une copie par route, sitemap, robots)
npm run preview    # servir dist/ en local
npm run lint
npm run typecheck
```

## Où changer quoi

- **Tout ce qui varie** — nom, accroche, e-mail, éditeur légal, liens des stores, prix : `src/config/site.ts`. Le jour où l'app est publiée, coller les deux liens `stores.appStore` / `stores.googlePlay` suffit : les boutons « Bientôt disponible » deviennent de vrais boutons.
- **Le domaine** : `public/CNAME`, et rien d'autre. `vite.config.ts` le lit et le donne à `index.html` (`%VITE_SITE_URL%`), aux pages (`SITE_URL`) et au sitemap.
- **Les pages** : `src/pages/`. Une page ajoutée se déclare aussi dans `src/App.tsx` et dans `src/config/routes.json` (c'est lui que le build lit pour rendre la page ouvrable en URL directe et pour le sitemap).
- **La charte** : `src/index.css` (`@theme` pour le clair, `:root[data-ambiance='nuit']` pour le noir), recopiée de la maquette `landing-page/src/smoothride-mockups.css` et des visuels des stores. L'ambiance se choisit dans `src/config/site.ts`.
- **Le logo** : `src/components/Mark.tsx` (le signe, copié de la maquette) ; icônes PNG dans `public/`. Il suit l'ambiance, comme le logo en haut du premier écran de l'app : en nuit, tuile vert vif et signe sombre (l'icône des stores) ; en clair, tuile vert profond et signe blanc.
- **Les écrans** : `src/assets/screens/*.webp`, capturés sur la maquette (`https://noecalmes.fr/maquette/smoothride`, ambiance sombre, ×3), **sans le cadre** : le téléphone est dessiné en CSS (`.phone`, `src/components/PhoneFrame.tsx`), donc net sur tout écran. Pour les refaire : capturer l'élément `.srv-phone`, rogner la bordure (27 px à ×3), enregistrer en WebP. Trois écrans dans la galerie, jamais celui du hero.
- **Repères « À compléter »** : trois, sur la page Confidentialité (outil de rapport de plantage, durée de conservation des données techniques, hébergeur des comptes). Ils sont en jaune, exprès : on les voit, on les comble quand le cahier des charges tranche.

## Trois règles qui ne se discutent pas

- **Une seule ambiance** sur tout le site (ici la claire), jamais un hero sombre et un corps clair. Elle se change dans `src/config/site.ts`, et tout suit, **les captures comprises** : écrans sombres sur le site noir, écrans clairs sur le site blanc.
- **Aucun prix, aucune offre** (« 10 trajets offerts », « 9,99 €/mois ») nulle part sur le site : ça change par app et dans le temps, et une page web se met moins à jour qu'un écran d'app. L'abonnement n'est mentionné que comme principe, le prix affiché dans l'app fait foi.
- **Les boutons stores** disent « Bientôt disponible » tant qu'il n'y a pas de lien ; icône et libellé centrés sur la même ligne — le libellé porte `.cale` (Overpass a l'axe haut : sans calage, l'icône paraît trop basse). Même règle pour toute icône à côté d'un texte.
- **Les chiffres du site sont ceux des captures** : « Deux routes » reprend les minutes et les dos-d'âne de l'écran du haut de page (écrits dans `src/assets/reel/ecrans.ts`). Une capture qui change, et les chiffres changent avec elle.
- **Plus jamais le mot « secousses »** (demande du client, 23/11/2026) : ni dans un texte, ni dans une capture.

## L'accueil depuis le 26 décembre 2026 (refonte, en ligne le soir même)

**Clair ou sombre (26/12/2026 au soir).** Le site s'ouvre EN NOIR (choix de Noé : « reprendre en noir avec les bons écrans »), et un bouton de l'en-tête (soleil / lune) le passe en clair, puis le ramène en noir. Tout suit : couleurs, logo, écrans. Le choix vaut pour la visite, il n'est pas enregistré dans le navigateur (rien à ajouter à la page Confidentialité). Code : `src/lib/ambiance.ts` (l'état), `src/components/Header.tsx` (`BoutonAmbiance`), `src/assets/reel/ecrans.ts` (`useEcrans()`, les deux jeux d'écrans), `index.html` (`data-ambiance="nuit"` et `theme-color`, ce que le navigateur peint avant le script). L'ambiance par défaut se change dans `src/config/site.ts` ET dans `index.html`. En nuit, les écrans sont les vraies captures de l'application, sauf le premier (la maquette en sombre, le même qu'en clair) ; les chiffres de « Deux routes » sont ceux de ce premier écran, les mêmes dans les deux ambiances.


Demande de Noé : une page qui donne envie de télécharger, dans la charte de SmoothRide, avec très peu de texte et les codes d'une page d'application (on propose de télécharger en haut, on le redemande en bas, l'en-tête et le pied de page ne bougent pas). Elle ne doit pas ressembler aux pages de Plouff, de WakeUp Alarme ou de Bailora. Deux essais ne lui ont pas plu et ont été retirés : un site sombre avec un trait fin et des captures rognées, puis un site noir avec deux téléphones, deux routes et des pastilles (« trop chargée », « le noir ne rend pas bien »).

- **L'ambiance** se choisit dans `src/config/site.ts` (`ambiance`) : « nuit » ou « clair ». Noé a comparé les deux et choisi le blanc (26/12/2026 : « en blanc c'est mieux »). **Règle de Noé : les écrans suivent le site**, écrans sombres sur le site noir, écrans clairs sur le site blanc, jamais le mélange. `src/assets/reel/ecrans.ts` choisit tout ce qui dépend des écrans (images, chiffres de « Deux routes », petites cases) : changer le mot suffit, avec la couleur `theme-color` de `index.html`.
- **Les écrans** (`src/assets/reel/`) : en « nuit », ce sont les VRAIES captures de l'application (`reel-*.webp`, tirées de `smoothride-app/docs/store/ecrans`, celles des visuels des stores). En « clair », il n'existe pas encore de vraies captures : le jeu actuel (`accueil`, `carte`, `comparaison`, `signalement`) vient de la maquette en ligne, que Noé juge ancienne (« ce sont les anciens »). Noé a validé la mise en ligne ainsi le 26/12/2026 ; **ces écrans restent à remplacer par de vraies captures du simulateur en mode clair** dès qu'elles existent. `voiture.webp` est la vraie capture CarPlay (`docs/captures/carplay/cp-05-guidage.jpg`), sombre, pour la nuit. En clair, `voiture-clair.webp` est une vraie capture CarPlay en apparence claire, faite par Noé au simulateur le 26/12/2026 (ses huit captures sont dans `Bureau/SmoothRide-CarPlay-blanc` ; celle du site est « 5-paris-guidage », celle à 1,9 km, choisie par lui, 800 x 480). `conduite.webp` ne sert plus ; il est gardé.
- **Le haut de page** (`Hero.tsx`) : très peu de choses, exprès. La promesse, une phrase, les deux boutons, « Disponible sur CarPlay et Android Auto » ; UN téléphone (Noé y veut le premier écran de l'application, les deux routes dessinées, « beaucoup plus parlant » : la vraie capture sombre de cet écran dit encore « secousses », il faut la refaire ; en attendant, la version noire montre « Choisis ton trajet ») ; derrière, UN ruban vert, la route douce de la bannière Google Play, qui se trace vite à l'arrivée et sur lequel un point roule sans à-coup. Le téléphone montre le premier écran de l'application AVEC l'icône et le nom en haut (essai sans, retiré le soir même : « laisse icône et nom sur l'écran, les deux »), en sombre ou en clair selon l'ambiance. Derrière le téléphone, un fond très léger (Noé, 26/12/2026 : « mettre quelque chose derrière, léger ») : une grande bosse douce, celle du logo, et une lueur verte (`.fond-haut` dans `index.css`), sur ordinateur seulement. La bosse est vert pâle en clair et grise en noir (le vert foncé sur noir faisait terne). Aucun trait : un plan de ville en lignes fines a été essayé et refusé.
- **« Deux routes. À toi de choisir. »** (`Route.tsx`) : les deux cartes de l'application. La bascule tourne seule, assez vite (le plus doux, le plus rapide, le plus doux…), et change la route dessinée à côté, en trait épais comme le signe de l'application (les dos-d'âne du plus rapide en rouge, ceux du plus doux en vert), et le grand chiffre. Un appui du visiteur l'arrête. Ses chiffres sont ceux de l'écran du haut de page.
- **Quatre cases** (`Moments.tsx`), deux grandes et deux petites, une phrase et une ligne chacune : la carte (« Plus de 120 000 dos-d'âne, déjà sur la carte »), deux petites (le signalement, puis l'alerte ou la comparaison selon l'ambiance ; on n'y montre que la partie de l'écran où est l'information), et l'écran de la voiture. Jamais deux écrans qui se ressemblent (Noé : « tu as mis les mêmes captures »).
- **La fin** (`Cta.tsx`) : un grand bloc vert, « Prêt à rouler plus doux ? », les deux boutons, et le signe de l'application en filigrane. Sur ce bloc vert, le premier bouton est blanc et le second (Google Play) noir à texte blanc (Noé, 26/12/2026) ; en haut de page les boutons ne changent pas.
- `Features.tsx`, `Screenshots.tsx`, `PhoneFrame.tsx` et `src/assets/screens/` ne servent plus à l'accueil ; ils sont gardés.

## Pourquoi le pied de page nomme l'éditeur

Le site sert aussi de site officiel de l'entreprise pour l'inscription au programme Apple Developer en organisation : Apple veut un site public, avec du vrai contenu, dont le domaine est associé à l'entité légale, et une adresse e-mail sur ce domaine. D'où la ligne du pied de page, la page Mentions légales (nom, SIRET, e-mail ; ni adresse ni téléphone personnels depuis le 26/10/2026, demande de Noé) et `Gerfautmickael@smoothride.fr` — la boîte du titulaire, celle qu'Apple retrouve au nom de l'entité légale.

## Publier

1. **GitHub** → Settings → Pages : Source « GitHub Actions », Custom domain `smoothride.fr`, puis cocher « Enforce HTTPS » quand la vérification DNS est passée. Le workflow `.github/workflows/deploy.yml` construit et déploie à chaque push sur `main`.
2. **Zone DNS** (chez le registrar, au nom du client) :

   | Type  | Sous-domaine | Cible |
   |-------|--------------|-------|
   | A     | *(vide)*     | `185.199.108.153` |
   | A     | *(vide)*     | `185.199.109.153` |
   | A     | *(vide)*     | `185.199.110.153` |
   | A     | *(vide)*     | `185.199.111.153` |
   | CNAME | `www`        | `noecalmes-app.github.io.` |
   | TXT   | *(vide)*     | `google-site-verification=aPfiKj8D1MSbcex28DsmSM-UWS1epnjxTkGrp1_VItI` |

   Le TXT est la **vérification Google Search Console** du domaine (14/09/2026).

   ⚠️ **IL NE PEUT PAS VIVRE DANS CE DÉPÔT.** Un enregistrement DNS se pose
   dans la zone, chez le registrar ; GitHub Pages sert le site, il ne gère pas
   la zone. Il est écrit ici pour qu'on le retrouve le jour où la zone est
   refaite ou le domaine transféré — sans lui, Search Console perd la propriété
   et les données de recherche avec.

   ⚠️ **NE PAS LE SUPPRIMER APRÈS LA VALIDATION.** Google revérifie
   périodiquement : le retirer une fois le badge obtenu fait perdre la
   propriété quelques semaines plus tard, sans prévenir.

   Il se pose sur le domaine nu (sous-domaine vide, parfois noté `@`), à côté
   des A de GitHub Pages. Un TXT supplémentaire ne gêne ni le site ni les
   e-mails : plusieurs TXT peuvent cohabiter sur le même nom.

3. **Boîte mail** sur le domaine : `Gerfautmickael@smoothride.fr` — elle sert à la fois d'adresse publique du site et de boîte du titulaire pour le compte Apple Developer. Une seule adresse, une seule à relever.
4. Propagation DNS : 1 à 2 h. Vérifier `https://smoothride.fr` et `https://www.smoothride.fr`.
