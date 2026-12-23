# Révision 2 · avocats-d01 « Fardes tirées » (corrections de JURY-2.md)

Le 23/12/2026. Build final : `scripts/q.sh d01rev2-build2 pnpm build:site gabarits/avocats-d01` → exit 0, 65 pages.
Mesures : `.shots-rev2/.mesure.mjs` (avant / après, journaux `.logs/d01rev2-mesure-avant.log` et `-apres.log`) et
`.shots-rev2/.sections.mjs` (`.logs/d01rev2-sections.log`). Captures dans le scratchpad `d01rev2/{avant,apres}/`,
planches `d01rev2/planche1.png` (hero avant/après, Le cabinet, bande Honoraires, Honoraires, cabinet 390) et
`planche2.png` (exposer 390 après/avant, Famille bureau). La mesure de débordement compte chaque élément de `main`
dont le rectangle sort de l'écran (le `overflow-x: clip` masque le défaut à `scrollWidth`).

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| C1 | F1 | `exposer` rognée à 390 | **fait** | Cause : colonne de grille `1fr` (min-width auto) élargie par le contenu intrinsèque des champs. `.expo` en `minmax(0, …)`, `.expo > * { min-width: 0 }`, champs `width: 100%; min-width: 0`. Éléments de `main` hors écran : 37 → 0 à 390, 38 → 0 à 360 ; scrollWidth 0. Hauteur 390 : 2 885 → 2 958 (+2,5 %, le texte se replie au lieu d'être coupé). `planche2.png`. |
| C2 | F2 | Bloc 4 colonnes « Exigence, Expertise… » | **fait** | Recomposé en fichier : 4 fiches de classement aux couleurs des cotes, onglet de cote en quinconce, feuillets visibles sous chaque fiche, chiffre en Zodiak (30+ ans, 90+ années cumulées, 15 pôles, 44 cabinets Eurojuris : chiffres extraits par regex des textes du cabinet, pas de fiche si absent), une ligne d'appui. Formation et performance ramenées à une phrase sous la présentation. 1440 : texte 5 col / fichier 7 col (379 / 545 px), fiches paires décalées de 3,5 rem ; 390 : 2 × 2. Accueil 390 : 6 512 → 6 584 (+1 %). `seccabinet-1440.png`, `seccabinet-390.png`. |
| C3 | F2 | Matière du tiroir, onglets du fond | **fait** | Fond : 4 positions de quinconce au lieu de 5 (onglets 23,5 % de large au lieu de 18,5 %, moins tronqués), titre 1 rem, onglet 2,25 rem. Rendu à 1440x900 : titres du fond 11,5-14,1 → 13,1-16,1 px ; zone cliquable 20,3-24,9 → 24,7-30,2 px. Matière : tranche de 3 px plus sombre sous chaque rang, ombre portée entre rangs renforcée, grain doublé sur les onglets, deux feuillets visibles sous les onglets de devant. Façade inchangée 787-878 (premier écran). Plein écran : non retouché (le tiroir occupe 277-878 sur 900). `home-d-hero.png` avant / après. |
| C4 | F2 | Famille : « Dans cette matière » répète « Situations » | **fait** | Sous-domaines filtrés : accroche et résumé omis s'ils sont déjà dans les situations ou le chapô. Contrôle dist Famille : paragraphes longs en double 6 → 0 (reste « Page du cabinet ↗ », réglé en C8). Hauteur bureau 3 246 → 3 084. |
| C5 | F2 | Bande Honoraires : moitié droite vide | **fait** | Accueil : grille 6/5, barème proportionnel sur une feuille claire à onglet « Barème » + frais à l'unité. Page Honoraires : barème remonté à droite du h1 et du taux. `secbande-1440.png`, `hono-top-1440.png`. |
| C6 | F3 | Avocats, Contact, Mentions plates | non fait | Plus d'une ligne. |
| C7 | F3 | Onglets du fond < 24 px | **fait** | Voir C3 : 24,7 px au moins. |
| C8 | F3 | Noms accessibles répétés, titres > 70 | **fait** | Tiroir : badge visuel `aria-hidden`, texte lu « : réponse sur le site du cabinet (nouvel onglet) » après la question ; Matières : « Page du cabinet ↗ : <sous-domaine> (nouvel onglet) ». Balise `title` : coupée à 70 caractères (nom du cabinet ôté d'abord, puis coupe au mot) ; 64 pages, max 70, 0 au-delà (og:title inchangé). |
| C9 | F3 | Transition, survol du téléphone | partiel | Survol du téléphone déjà présent (`.header__tel:hover` translate -3 px, base.css l. 29). Transition de vue non refaite (retirée en phase 3 : invisible en Chromium 1243). |
| C10 | F3 | Cadre légal général | **fait** | Honoraires : bloc « Cadre légal, information générale » (indemnité de procédure, art. 1022 du Code judiciaire, montants par arrêté royal ; conciliation de l'Ordre), sans chiffre. Placé hors de la grille pour ne pas créer d'orphelin. Hauteur 390 : 2 691 → 3 041 (+13 %, contenu neuf). |

Mouvement réduit : accueil 1440 4 811 → 4 790 px, rien de caché. Débordement 0 à 360 et 390 sur accueil, exposer,
Famille, Honoraires (le ruban des cotes défile volontairement).
