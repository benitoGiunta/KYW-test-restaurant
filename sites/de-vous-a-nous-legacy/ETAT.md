# ETAT · de-vous-a-nous · legacy · fin de la phase 2

## Fait (phase 2)
Nav « edge-aligned bar, retracting » + menu mobile `popover` + ancre courante (`src/components/Nav.astro`, `src/scripts/site.js`) ; barre de réservation basse au téléphone ; reveal unique sous `.js.reveal-on` (sans script et reduced motion : état final) ; états de bouton (hover, active, focus-visible, disabled) ; switcher de carte à flèches, Début, Fin, fondu, deux panneaux lisibles sans script ; jour courant dans les horaires ; grain et fibre d'Atelier en images fixes (pas de WebGL, le héros est une photo) ; héros corrigé (hauteur, filtre, voile) ; prix de la carte sans retour à la ligne à 375 ; ancres de nav en chemin complet (valables aussi sur la 404). Hero review en auto-notation (pas d'outil Agent), comp reproduite : voir `comp.md` et `DESIGN.md` § Phase 2. Build OK (`dist/de-vous-a-nous/legacy/`, noindex, kyw-signature et mention présents sur index et 404).

## Mesures (Playwright ciblé, 1440 et 375)
Aucune erreur console ; `scrollWidth` = largeur (1440/1440, 375/375) ; nav se retire en descendant et revient en remontant ; barre basse visible entre héros et horaires seulement ; menu mobile s'ouvre, `aria-expanded`, se ferme sur un lien ; 9 Tab : skip link d'abord, anneau 2 px partout ; sloplint `--render --stage hero` : 1 FAIL 34 (faux positif connu, la règle est dans `base.css`).

## Reste (phase 3 et captures)
Shoot complet (captures) et QA 375/1440 sur toute la page (non vu en détail : bento, galerie, colophon, 404 en capture) ; Sweep Hallmark, mesures LCP (hero 1151 px de large, flou possible en 1920) ; RAPPORT.md ; leçon structurelle proposée dans `data/usage/test-4/lecons-proposees/de-vous-a-nous.md`.

## Décisions et pièges
- Aucun formulaire : l'original n'en avait pas ; réservation par téléphone et e-mail (liens conservés). Pas de faux envoi.
- Réserver masqué dans la barre sous 40 rem (menu et barre basse le portent) : pas de repli de la nav à 320.
- `bookbar` est dans `<main>` (slot) : fixe, `inert` quand cachée.
- Barre sombre en bas des captures en dev = barre d'outils Astro dev, pas le site.
- Heures des horaires toujours `data-placeholder` (Restaurant Guru, à confirmer) ; jour courant calculé côté client.
- Hypothèse : `.js.reveal-on` (classe ajoutée par `site.js` une fois les observateurs posés) évite tout contenu masqué si le script échoue.

## Phase 3 (QA) terminée
Corrigé : og:image, twitter:card, cibles de lien ≥ 24 px (contact, colophon), vérifié par mesure ciblée. Build OK. RAPPORT.md écrit. Reste : sweep sloplint, finish review, 72 cases DESIGN.md, log Hallmark, photo héros plus large.
