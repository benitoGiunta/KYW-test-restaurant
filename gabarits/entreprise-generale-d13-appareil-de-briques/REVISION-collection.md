# Révision finale (revue de collection) · d13-appareil-de-briques

Source : `data/portfolio-entreprise-generale/REVUE-COLLECTION.md`, § 7 « d13-appareil-de-briques » (3 corrections) et
§ 9 « Défauts communs » (points 1 à 4 en tant qu'ils touchent d13). Vérification ciblée (Playwright, Chromium
préinstallé, `dist/` servi en local) : mesures et captures de l'accueil, de Matières, d'Entreprise et de Réalisations
en 1440, 390 et 360 px. Pas de QA complète. Build final OK (`pnpm build:site`, 13 pages).

## Corrections du § 7

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | **F1 · design** : briques maîtresses (double hauteur ou rang entier) portant la grande typographie, décalage d'une demi-longueur gardé | **fait** | Voir détail ci-dessous. Mesure 1440 : accueil « Entreprise Depasse » 122 px et « 25 ans » 150 px ; Matières « Brique », « Pierre bleue », « Bois », « Pierre » 122 px ; Entreprise « Entreprise » 122 px et « 0479 25 26 16 » 122 px. Briques hautes : 350 à 401 px (rang courant ≈ 170 px). Aucun débordement de titre, `scrollWidth` = largeur à 1440, 390 et 360. |
| 2 | **F2 · design** : remplissages à opacité réduite → aplats couleur mortier à pleine opacité | **fait** | `.demi, .vide { background: var(--c-mortier-fonce) }` : plus de gros plan photo sous voile à 55 %. Mesure sur les 4 pages : `background-image: none`, `rgb(198 190 176)`, opacité 1. Vaut pour tous les murs (accueil, Matières, Entreprise, Réalisations, fiches). Effet de bord utile : chaque demi-brique ne charge plus une photo de 720 px. |
| 3a | **F2 · contenu** : Matières, une carte de service identique sous les 4 matières | **fait** | La carte « Construction neuve et gros œuvre » n'apparaît plus sur `/matieres/` (0 occurrence). Chaque matière a ses usages, tirés des photos et réalisations du client, chacun lié à son chantier : brique (parement de façade, arche coffrée, brique foncée sur blocs et acier), pierre bleue (marches et perron, pavage devant la façade, muret côté rue), bois (bardage d'annexe, meuble vasque en bois), pierre (transformation d'un bâti en pierre, isolation d'un mur ancien). Le lien « Chantiers en <matière> » vers `/realisations/?matiere=<id>` (filtré) est gardé en fin de pan. |
| 3b | **F2 · contenu** : Entreprise, chaque engagement avec la phrase du client | **fait** | `site.engagements` devient `{ titre, texte }` avec les cinq phrases exactes du site du client ; le contresens « Transparence du devis à la fin de chantier » n'est plus dans `dist/` (0 fichier) ; les 5 phrases sont sur `/entreprise/` (5 occurrences). |

### Détail de la correction 1 (dans le système du gabarit)
- `src/lib/appareil.ts` : notion de **brique haute** (double hauteur). Pleine largeur, elle tient deux rangs de grille
  pour un seul rang d'appareil. Plus étroite (double longueur), elle n'est haute qu'en tête d'un rang plein ; le rang
  décalé suivant s'appuie contre elle (demi-brique, brique(s), demi-brique sur la largeur restante), comme un mur
  contre un pilier : le décalage d'une demi-longueur est conservé partout. Nouveau genre `maitresse` (rang entier,
  double hauteur, grand texte et photo facultative). Attribut `data-haute="d m"` lu par la grille (`grid-row: span 2`).
- Accueil : le nom devient la brique maîtresse du premier écran (double longueur, double hauteur, 122 px) ; second pan :
  brique maîtresse « 25 ans » (brune, photo du chantier sous échafaudage) à la place de la carte Entreprise.
- Matières : la carte de chaque matière est la brique maîtresse de son pan (nom à 122 px).
- Entreprise : titre de page en brique haute (122 px) et numéro de téléphone en brique maîtresse en fin de mur.
- Mobile : les briques maîtresses pleine largeur restent hautes (183 à 273 px à 390) ; la maîtresse du numéro perd sa
  photo sous 768 px pour que le numéro ne soit pas coupé (vérifié à 390 et 360 : débordement 0).
- Le montage du mur (motion) n'a pas bougé : mur posé, `--mortier` 0 sur la brique haute, 0 erreur console à 1440 et
  390 sur les 3 pages.

## Défauts communs (§ 9) qui concernent d13

| Point | État | Détail |
|---|---|---|
| 1 · même photo d'ouverture (`neuf-01` dans la mosaïque d'ouverture de d13) | **fait** (non exigé pour d13, une ligne) | Le premier écran ouvre sur `neuf-03` (porte encadrée de pierre) ; `neuf-01` et `neuf-04` (qui ouvrent d07, d10, d11, d15) ne sont plus dans l'accueil (0 occurrence dans `index.html`). |
| 2 · donnée client tronquée (engagements) | **fait dans d13** | Correction dans `src/data/site.ts` du gabarit (voir 3b). `data/portfolio-entreprise-generale/client/donnees.json` **non modifié** : fichier partagé par les 7 révisions parallèles et lu par d'autres gabarits sous forme de chaînes ; passage en `{titre, texte}` à faire une seule fois en clôture. |
| 3 · pages intérieures au niveau du socle | **en partie** | Matières et Entreprise portent maintenant la signature (brique maîtresse) en tête ; Réalisations et les fiches non touchées (hors liste du § 7). |
| 4 · images sans variante mobile / image cassée | **contrôlé** | Contrôle statique de `dist/` : 352 références d'images, polices, CSS et JS, 0 manquante. Les photos du mur ont déjà `srcset` 720 / original ; les remplissages ne chargent plus d'image. Pas de composant image du socle (hors périmètre). |

## Non fait
- Les F2/F3 de JURY-3 qui ne sont pas dans la section du § 7 (photos verticales hors mur sur la fiche salle de bain,
  services « ce qui est inclus », FPS mobile, lien d'évitement, h1 → h3) : hors liste de la revue de collection.
- `.titre--page` de Matières reste hors mur (80 px) : le point focal de la page est porté par les 4 briques maîtresses.

## Fichiers modifiés
`src/lib/appareil.ts`, `src/components/Mur.astro`, `src/styles/base.css`, `src/data/site.ts`,
`src/pages/index.astro`, `src/pages/matieres.astro`, `src/pages/entreprise.astro` ; `dist/` reconstruit.
