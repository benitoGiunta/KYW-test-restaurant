# RAPPORT · consultants-gestion-d12 « Roadshow »

## Concept
La levée de fonds comme un roadshow : des planches qui défilent de la préparation aux conventions.

## Contrôle (phase 3, `qa/controle-build.json`)
- 15 pages, **0 FAIL**, 5 WARN. Captures : 610 images, 61 planches, 0 erreur (1440, 1024, 768, 390, 360 ; normal et
  mouvement réduit).
- WARN `page-pauvre` (5) : /expertises/conseil-financier-strategique/, /evaluation/, /montage-financier/, /reporting/,
  /transmission-familiale/. Justifiés : le dossier donne peu de matière et le cahier veut ces fiches courtes, sans
  remplissage ; chacune garde planche, fil de la mission, sujets voisins et deux appels à l'action.

## Vérifications visuelles
Planches de l'accueil, du cabinet, des expertises, de deux fiches, des études de cas, du contact, de la proposition et de
la 404 regardées : pas de composition cassée à 768 ni 1024, rangées et index cohérents, grille en mouvement réduit
complète. Lexique interdit absent du HTML hors pied KYW. `apercu.png` = accueil 1440 × 900.

## Leçons structurelles
- Une rangée horizontale en mouvement M1 reste native (scroll-snap) ; le repli en mouvement réduit est une grille.
- Les champs d'un formulaire du socle se regroupent en planches par script, sans réécrire `Formulaire.astro`.
- `capture-gabarit` sur 15 pages a pris 516 s : le lancer en arrière-plan.
