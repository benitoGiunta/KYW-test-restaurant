# Révision finale (revue de collection) : d05-parcelle-aux-cles

Date : 22/12/2026. Entrée : section « d05-parcelle-aux-cles » de `data/portfolio-entreprise-generale/REVUE-COLLECTION.md`
(§ 7) et défauts communs n° 2, 3 et 4 (§ 9). Build final OK (`scripts/q.sh d05-rf-build …`, 7 pages).
Mesures : script Playwright ciblé (journal `.logs/d05-rf-verif.log`), captures 1440 et 390 de l'accueil, des Étapes,
des Réalisations et des Services, après défilement complet.

| # | Correction | État | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F1 usabilité : accueil et `/les-etapes/` identiques | fait | L'accueil est devenu une page courte (hauteur 5 599 px contre 11 963 pour Les étapes, 0 section `etape`). Il contient : le h1 « Construire, rénover, agrandir » et une phrase de métier (maisons neuves, rénovations, extensions), les trois métiers à la place du sommaire des étapes (liens vers `/services/#…`), 3 étapes en aperçu (01, 04, 06 ; lien « L'étape en détail » vers l'ancre, bouton « Les six étapes »), 3 réalisations (extension, construction neuve, rénovation, liens vers les fiches), les services en une ligne et la zone, puis le rendez-vous. `Baie` sort de l'accueil. `Ouverture.astro` reçoit un slot `aside`. Le récit complet reste sur `/les-etapes/`. | h1 différents (`index.html` / `les-etapes/index.html`) ; capture `d-home-full` : blocs et cartes, 4 cordeaux (ouverture, parcours, réalisations, rendez-vous) |
| 2 | F2 design : `neuf-03` flou à 860 px | fait | Accueil : ouverture sur `exterieur-08`, la photo nette (source de 1 600 px affichée à 861 px). `neuf-03` n'est plus utilisée sur l'accueil. `/les-etapes/` ouvre désormais sur `annexe-02` : les deux pages n'ont plus la même ouverture, et aucune autre direction n'ouvre sur ces deux photos. Les photos de chantier de l'accueil passent en vignettes de 410 px au plus (`sizes` 410px, donc la variante de 800 px). | mesure : heroSrc `exterieur-08.webp` à 861 px (bureau), `-800` en mobile ; `.carte img` à 410 px (bureau), 358 px (mobile) |
| 3 | F2 design : pages intérieures sous-dimensionnées | fait | Nouvelles classes `fiche__titre` (clamp 2,25 à 4,5 rem), `fiche__texte` (`--t-m`) et `fiche__liste` (corps du texte). Les styles en ligne `--t-l` sont retirés. Les titres de fiche de Réalisations occupent les colonnes 1 à 7. Signature dans les en-têtes (défaut commun 3) : Services et Réalisations ont un cordeau qui claque sous le titre. | 1440 : titre de fiche 65 px sur les deux pages (contre 48), texte des réalisations 24 px, listes des services 18 px ; 390 : 36 / 20 / 16 px |
| D2 | Défaut commun 2 : engagements tronqués, contresens « Transparence du devis à la fin de chantier » | fait (gabarit) | `site.ts` : `engagements` passe en `{titre, texte}`, repris mot pour mot du site client (« La transparence : Des échanges clairs, du devis à la fin de chantier. », etc.). Services, L'entreprise : liste de cinq engagements, chacun avec sa phrase de preuve. `donnees.json` n'est **pas** modifié : c'est un fichier commun aux 7 révisions parallèles, à corriger une seule fois par la clôture. | `grep "Transparence du devis"` dans le `dist` : absent ; li mesuré : « La transparence : Des échanges clairs, du devis à la fin de chantier. » |
| D4 | Défaut commun 4 : image cassée ou variante absente | vérifié | Toutes les entrées de `images.json` existent, et leurs variantes `-800` aussi. Aucune image `naturalWidth = 0` après défilement sur les 4 pages, en 1440 comme en 390. Pas de variante 640/960 générée (relève du socle). | mesure `broken: []` × 8 ; contrôle Python de `public/photos` |

Contrôles : `scrollWidth` égal à la largeur de la fenêtre (1440 et 390) sur les 4 pages ; 0 erreur console ; noindex,
mention « Maquette KYW… » et `kyw-signature` présents une fois sur l'accueil.

Hors périmètre, non traité : JURY-3 points 2, 4 (variation du cordeau), 6 et 7 (fiches sans commune ni année), F3. Côté
socle : composant image 640/960/1440. En mobile, la capture pleine page montre un vide avant « Rendez-vous sur place » :
c'est le pin du rendez-vous (comportement antérieur, sans rapport avec cette révision).
