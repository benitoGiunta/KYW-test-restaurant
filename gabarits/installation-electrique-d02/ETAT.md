# État : installation-electrique-d02 « Tas de chantiers »

## Phase 1 (structure et contenu) : faite le 23/12/2026
- DESIGN.md, contenu dans `src/data/site.ts` (socle + bloc « gabarit d02 » en fin de fichier), photos recadrées 4:3 / 3:4
  en 360 et 960 px (`outils/photos.mjs` → `public/photos`, `src/data/dimensions.json`, `og.jpg`), Archivo wdth+wght.
- 24 pages : accueil, 14 `/situations/<id>/`, realisations, tarifs, devis (prérempli `?situation=`), contact, faq,
  garanties, zone, conformite-rgie, 404. noindex et pied KYW 24/24, aucun loader, un tas sur chaque page.
- Build : `scripts/q.sh d02-build node scripts/build-site.mjs gabarits/installation-electrique-d02`. Rien de commité.

## Phase 2 (signature, mouvement) : faite le 23/12/2026
- `src/motion/signature.ts` (importé par `src/motion/setup.ts`) :
  - Rangement (accueil) : chaque `li[data-tirage]` visible du `.tas--hero` vole vers `[data-slot] [data-vignette]`
    (même clé), du dessus du tas au dessous (départ décalé de 14 px de défilement par rang). GSAP anime l'`<a>`
    (contre-rotation -r, translation dans le repère tourné, échelle cover + clip-path inset), jamais le li. Posé quand
    la vignette atteint 70 % de l'écran, au plus tard quand la liste passe sous l'en-tête ; à la pose, l'`<a>` se masque
    et la vignette (masquée jusque-là) apparaît. Téléphone : 8 tirages, ceux dont la vignette est masquée se posent sur
    la première vignette visible de la ligne. `gsap.matchMedia` reconstruit au seuil 767/768 ; remesure 340 ms après
    l'ouverture d'une ligne. Mesuré : écart des centres < 1 px à 1440, 1024 et 390 ; retour en haut : tas reconstitué.
  - Pages intérieures : le petit tas se rassemble en pile nette (scrub, `top 35%` → `bottom top`).
  - Phrase d'accueil : SplitText lines, de 22 % d'opacité et +28 % en y, 0,08 s (jamais masquée : LCP). Fin à 1.
  - Chapitres : mot géant de ±8vw à 0 (alterné), `.chapitres { overflow-x: clip }`.
- CSS (`base.css`) : tirages posés un à un en CSS (`@keyframes poser` sur l'img, `--i` posé par Tas.astro, visibles dès
  le premier rendu) ; ombre et fond déplacés du li vers l'img ; `.tas .tirage.vol` (pas de survol, pointer-events none
  en vol) ; `.ouverture { overflow-x: clip }` ; bouton rempli par le bas (inset box-shadow), `:active` 0,97 ; nav à
  filet dessiné ; survol de ligne : vignettes soulevées ; dépliage 300 ms par `::details-content` (situations et
  questions) ; survols sous `@media (hover: hover)` et doublés en `:focus-visible` ; bloc reduced motion.
- Corrigé : « Appelerle » (espace mangé par inline-flex) dans `Actions.astro` (`&nbsp;`).
- Pas de mouvement au repos (décision écrite dans DESIGN.md).
- Contrôles ciblés (port 4502, scripts jetables dans le scratchpad) : 0 erreur console, `scrollWidth - innerWidth` = 0
  à 1440 et 390 à 0, 2600 et 5000 px de défilement ; reduced motion : tas caché, 16 vignettes visibles, h1 non découpé.
- Planche avec l'étalon breakthroughenergy (desktop-frame-1) : tient sur la typo et le soin ; composition plus dense
  (tas, pas nuage), voulue par le concept. Le tas est limité par la hauteur (76svh de large) : le quart bas gauche sous
  les boutons reste vide à 1440x900, assumé (respiration).

## Reste : phase 3 (QA)
- Vérifier à 1440x900 que phrase, boutons et tas tiennent dans le premier écran ; débordements à 360, 390, 1024 (compter
  les éléments de `main` hors écran) ; en-tête sur deux rangées sous 1023 px.
- LCP mobile : 16 images `eager` (dont 8 masquées au téléphone) ; passer les extras en `lazy` si besoin.
- Vérifier le dépliage 300 ms dans le Chromium de QA (`::details-content` + `interpolate-size`), le clavier sur les
  tirages (focus-within redresse) et la navigation ClientRouter accueil → situation → accueil (tas reconstruit).
- FICHE.md, RAPPORT.md, apercu.png.

## Données illustratives ou composées par KYW
- Certifications « à confirmer » (pastille illustratif) ; classement par public (« indicatif ») ; textes des chapitres.
- Situations sans photo à elles : leur page montre un autre chantier réel, nommé (`photoVoisine`).
  Sans vignette en liste : dépannage, conformité, batteries, vidéosurveillance, parlophonie, autoconstruction.

## Phase 3 (QA) : faite le 23/12/2026
- Corrections dans Tas.astro, signature.ts, base.css, site.ts ; build refait ; FICHE.md, RAPPORT.md, apercu.png.
- Reste : rien pour ce gabarit. Non commité.

## Révision 1 (jury 1) : faite le 23/12/2026
- 9 corrections sur 10 (F1, 6 F2, 2 F3) : voir `REVISION-1.md`. Non fait : phrases répétées (F3).
- Nouveaux : `verbes`, `devisKyw`, `enAttendant` dans `site.ts` (placeholders KYW marqués illustratif) ; menu mobile `<details>` ;
  devis en 3 étapes ; filtre des réalisations ; hauteur du petit tas calculée sur les photos.
- Build refait. Non commité.
