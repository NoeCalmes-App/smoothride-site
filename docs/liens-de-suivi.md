# Liens de suivi des campagnes (smoothride.fr)

Mis en place le 3 décembre 2026 (devis INT-2026-224). Une campagne = un lien. Chaque visite qui arrive par ce lien est rattachée à sa campagne dans Google Analytics et dans le pixel Meta, et la campagne suit le visiteur jusqu'au téléchargement : Google Play la reçoit (`referrer`), l'App Store aussi (`pt=129396715&ct=…`, jeton fournisseur de l'équipe « Gerfaut mickael », `MESURE.appleProvider` dans `src/lib/mesure.ts`).

## Le modèle

```
https://smoothride.fr/?utm_source=SOURCE&utm_medium=SUPPORT&utm_campaign=CAMPAGNE&utm_content=VARIANTE
```

| Paramètre | Quoi | Exemples |
|---|---|---|
| `utm_source` | qui diffuse | `drivemedia`, `instagram`, `facebook`, `tiktok`, `nom-influenceur` |
| `utm_medium` | le type de support | `display` (bannières), `social` (réseaux), `influence`, `email`, `affiche` (QR code) |
| `utm_campaign` | la campagne | `lancement-2026-12` |
| `utm_content` | la variante (facultatif) | le format ou le visuel : `arche`, `pave`, `video-15s` |

Règles : minuscules, pas d'espace ni d'accent (tirets à la place), et toujours la même orthographe d'une fois sur l'autre (`drivemedia`, jamais `DriveMedia` puis `drive-media`), sinon Analytics compte deux sources.

Pour les publicités Meta gérées par Local Business : Meta ajoute ses propres paramètres, mais mettre le lien ci-dessous avec `utm_source=facebook` ou `instagram` et `utm_medium=paid-social` rend les chiffres comparables aux autres régies dans Analytics.

## Les 4 liens DriveMedia

Campagne de lancement, décembre 2026. À transmettre à DriveMedia (trafic@drivemedia.fr), un lien par format.

| Format | Lien |
|---|---|
| Arche | https://smoothride.fr/?utm_source=drivemedia&utm_medium=display&utm_campaign=lancement-2026-12&utm_content=arche |
| Pavé | https://smoothride.fr/?utm_source=drivemedia&utm_medium=display&utm_campaign=lancement-2026-12&utm_content=pave |
| Billboard | https://smoothride.fr/?utm_source=drivemedia&utm_medium=display&utm_campaign=lancement-2026-12&utm_content=billboard |
| Native Ad | https://smoothride.fr/?utm_source=drivemedia&utm_medium=display&utm_campaign=lancement-2026-12&utm_content=native |

Si DriveMedia change le nom de campagne, garder `utm_source=drivemedia` et `utm_content` tels quels.

## Où lire les résultats

- **Visites et clics vers les stores, par campagne** : Google Analytics, compte « SmoothRide », propriété « smoothride.fr » (`G-PD2M8VH30J`) → Rapports → Acquisition → Acquisition de trafic (dimension « Campagne de la session »). L'événement `clic_store` porte le store (`app_store` / `google_play`), la campagne et la source.
- **Côté Meta** : Gestionnaire d'événements, portefeuille SmoothRide, ensemble de données « SmoothRide · site » (`1705335387644718`) : `PageView` et `ClicStore`.
- **Téléchargements par campagne** :
  - Google Play Console → Statistiques → Acquisition d'utilisateurs → par campagne UTM ;
  - App Store Connect (équipe « Gerfaut mickael ») → Analytics → Sources → Campagnes. Le nom de campagne y est `source-campagne-variante`, coupé à 40 caractères.
- **Le tableau de bord** (Data Studio, ex-Looker Studio), « SmoothRide · Tableau de bord du site » : https://lookerstudio.google.com/reporting/9d441b1e-c65a-46fc-8428-7cd7920e619d . Lien non répertorié, en lecture, sans connexion ; propriétaire le compte Google de Noé, chiffres lus avec ses droits. Sessions, utilisateurs, courbe par jour, visites par source et campagne, clics vers les stores par store et campagne. Le pixel Meta n'y figure pas (ses chiffres sont dans le Gestionnaire d'événements).

## Le consentement

Rien n'est mesuré sans clic sur « Accepter » dans le bandeau (règles CNIL). Les chiffres d'Analytics et de Meta ne comptent donc que les visiteurs qui acceptent : c'est normal qu'ils soient plus bas que ceux de DriveMedia, qui compte tous les clics de son côté.
