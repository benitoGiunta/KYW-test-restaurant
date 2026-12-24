# Révision 1 · entreprise-generale-d10-deux-etats (Deux états)

Entrée : `JURY-1.md` (6,8, A_REVISER, 1 F1, 4 F2, 4 F3). Corrections faites dans le système de `DESIGN.md` (un seul
verbe, basculer ; palette et typo inchangées). Build vert (13 pages, `pnpm build:site`), le 22/12/2026.

Preuves : `.shots-entreprise-generale-d10-deux-etats-rev1/` (gitignoré) : captures ciblées, scripts `verif.mjs` et
`m404.mjs` (serveur `dist/` sur 4561 / 4562, arrêtés par les scripts), mesures brutes `mesures.json`.

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | **F1 · loader** à chaque chargement, 4,9 à 6,9 s sur téléphone | **fait** | Loader rendu **à l'accueil seulement** (`{accueil && <Loader />}`), joué **une fois par session** (`sessionStorage` `d10-loader`, classe `sans-loader` posée dans le `<head>` avant le premier rendu ; sans stockage : pas de loader). Animation **CSS** (bascule 9/3 → 3/9 en 0,5 s, retrait vers la gauche 0,35 s, fin à 0,95 s du premier rendu), indépendante du JS, des polices et des images ; `runLoader` n'attend plus que la fin de cette animation (plafond 1,1 s). Mesures (fin du loader depuis la navigation) : bureau accueil **1 004 / 1 041 ms** (avant 2 707), accueil 2e visite **147 ms**, `/realisations/` **111 / 253 ms** sans élément `#loader` ; téléphone 4G lente + CPU ×4 : accueil **2 193 / 2 247 ms** (avant 5 780 ; le reste est le délai réseau avant premier rendu), fiche **326 / 361 ms** (avant 6 883). |
| 2 | **F2 · design** : titre réduit à ~48 px dans une colonne vide (paire portrait épinglée) | **fait** | Planche portrait : colonne du diptyque à la largeur de sa hauteur (`--l-dip`, ratio 0,86), le titre prend le reste ; titre en `clamp(2.75rem, 13cqi, 6rem)` (conteneur `acte__tete`), posé en bas de sa colonne, notes et liens juste dessous. Mesure 1440×900 : **87 px** (avant ~44-48), boîte 672 px sans débordement (`scrollWidth` = `clientWidth`), notes 813-878 px, page 1440 px. `d-portrait.png`. |
| 3 | **F2 · créativité** : sur téléphone la paire devient une pile | **fait** | Sous 900 px, les deux photos restent côte à côte en **8/12 + 4/12** (même hauteur, `clamp(15rem, 80vw, 30rem)`), légendes sous chacune ; **bascule au défilement** (ScrollTrigger sans épinglage, course `center 60%` → `center 10%`, repos 18 %) et au toucher d'une légende (tween 0,8 s). Mesure 390 px, accueil : largeurs **117 / 235 px** au chargement, **235 / 117 px** après 380 px de défilement ; `scrollWidth` 390 (accueil, services, 404). `m-home-0.png`, `m-home-1.png`, `m-services.png`, `m-404.png`. |
| 4 | **F2 · design** : services en 6 blocs identiques texte / photo | **fait** | Chaque service : texte en deux colonnes (titre + résumé / inclus + lien), puis une **paire 9/3 de deux photos de son album** qui bascule au défilement, côté large alterné (inverse, direct, inverse, direct, inverse, direct) ; légendes tirées des `alt` (aucun « livré »). 6 diptyques comptés (`servicesDip` 6). Variantes `-s.webp` générées pour les 11 photos (960 px, 480 px pour les portraits, jamais plus large que la source). `d-services.png`, `m-services.png`. |
| 5 | **F2 · usabilité** : champ fichier natif anglais | **fait** | Input natif transparent sous un bouton dessiné **« Choisir des photos »** (nom accessible « Photos de votre état actuel : Choisir des photos », `aria-describedby` vers l'aide, anneau de focus par `:focus-within`) ; ligne « Aucune photo choisie. » puis « 1 photo à joindre : facade.jpg » après choix (mesuré par `setInputFiles`). Accueil et devis (même composant). `d-fichier.png`. |
| 6 | **F3 · design** : image vidéo floue en grand (« Coffrage de l'arche ») | **fait** | Netteté mesurée (variance des contours) : neuf-04 220, neuf-01 430. La paire de l'accueil passe en **sens inverse** : la façade nette est la grande (9/12) au premier écran, le coffrage est l'étroite ; `preload` et `fetchpriority` suivent la grande photo. Sens des autres paires gardé (annexe-07, la plus nette, déjà grande). `d-home-0.png`. |
| 7 | **F3 · contenu** : « Paire à confirmer… » ×3 par page | **fait** | Phrase complète une seule fois en tête de liste (« Paires à confirmer par le client, titres et textes d'exemple. »), badge « exemple » sur les actes suivants. `grep` sur `dist/` : **1** occurrence sur l'accueil et sur `/realisations/` (avant 3). |
| 8 | **F3 · design** : le lien d'évitement couvre le nom | **fait** | Lien posé sous l'en-tête (`top: var(--h-header) + 0,5rem`) : focalisé 72-121 px, nom 7-56 px, **aucun recouvrement**. `d-skip.png`. |
| 9 | **F3 · usabilité** : nom et lien courant sans survol | **fait** | Nom : trait poussé par la gauche (`background-size` 0 % → **100 % 1px** mesuré au survol) ; lien courant : trait épaissi à 2 px et couleur mousse au survol. |

## Non fait
Rien. Non vérifié ici (QA de la passe de jury suivante) : axe et clavier complets, ressenti du scrub mobile en vrai
défilement tactile, LCP mobile après le changement de photo du héros (la grande est désormais neuf-01, même poids).

## Fichiers touchés
`src/layouts/Base.astro`, `src/engine/loader.ts`, `src/components/{Loader,Acte,Diptyque,FormDevis}.astro`,
`src/motion/setup.ts`, `src/styles/base.css`, `src/data/site.ts` (`pairesServices`, sens de la paire 1),
`src/pages/{index,services}.astro`, `src/pages/realisations/index.astro`, `public/photos/*-s.webp` (11 nouvelles).
