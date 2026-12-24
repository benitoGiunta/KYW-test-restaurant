# NOTES R&D — Pizzeria Doria, D1 (harnais D + règles D1)

Construit de zéro, en aveugle, du 23/12/2026 21:55 UTC (pause d'usage incluse) au 24/12/2026. 4 pages : accueil, `carte/`, `la-maison/`, `infos/`.

## Étapes
1. Lecture : `donnees.json` (faits), `photos/index.json` (07–10 = stock, exclues), dossier et captures du site actuel (matière visuelle seulement).
2. **Refero** (sans MCP : références embarquées + anti-slop) → verrou « signalétique de banque » : acier pâle, noir du logo, mur orangé de la photo 04 ; rejet crème + serif + italique.
3. **DESIGN.md** écrit (25 règles D1 recopiées dans « Do's and Don'ts »), `design.md lint` → 0 erreur, 0 avertissement ; `export --format css-tailwind` → `src/styles/tokens.css` (`@theme` → `:root`). **web-typography** : une seule famille Archivo variable (axe de largeur 62–125), corps 17 px / 1,55, échelle 17 → 24 → 44 → 72/80, `tnum`.
4. **Modern Web Guidance** : `scrollability-affordance-hints` (masque en dégradé sur le sommaire mobile), `visually-stable-font-fallbacks` (`font-size-adjust: from-font`), `optimize-image-priority` (héros `fetchpriority="high"` + `loading="eager"`, le reste paresseux).
5. **Emil Kowalski** : pas d'animation d'entrée au défilement (règle 19) ; seuls retours d'interaction (bouton `scale(0.97)` 160 ms, courbe `cubic-bezier(0.23,1,0.32,1)`), montée de 14 px sans opacité sur le texte du héros, survols sous `@media (hover: hover)`, tout coupé en `prefers-reduced-motion`.
6. Contrôle D1 en 2 tours (script Playwright jetable hors dépôt : captures 1440/390/1440 reduced-motion + sans JS, mesures DOM).

## Décisions
- Faits lus au build depuis `data/restaurants/pizzeria-doria/donnees.json` (`src/data/doria.js`) : carte complète, prix, horaires. Suggestions de novembre omises (périmées au 24/12), notes d'agrégateurs omises, « Basilicata » omis.
- Héros : la salle des coffres (640 px natifs) ne peut pas occuper 60 % de 1440 sans agrandissement (règle 21) → héros = cadre de bouchons (1800 px) à 62 % + mur orangé prolongé en aplat à gauche ; la salle des coffres va en bloc asymétrique (accueil) et en tête de « La maison ».
- Logo réel recadré (marges transparentes) sur fond noir ; filet vert-blanc-rouge et typogramme « MALONNE » tirés des séparateurs du logo.
- Carte : ordre entrées → plats → desserts → boissons, descriptions en ligne après le nom, 2 colonnes (plats) et 3 (boissons, rubriques courtes en colonnes continues), sommaire collant avec suivi de section ; 5 605 px à 1440.

## Contrôle D1
- Tour 1 : héros 59,4 % (colonne de texte trop large pour le titre), bouton « au081 » sans espace, images paresseuses mal classées dans `<picture>`, carte 9 098 px, h2 à 24 px (rapport < 2), libellé 14 px, photo des vins invisible sur mobile, rangées de 3 rubriques de même gabarit, colonne vide à côté de « Au verre ».
- Tour 2 (après corrections) : 24/25 tenues. Échec restant : 3, lu strictement sur toutes les pages (tête de `la-maison` : photo à 37,5 %, limitée par ses 640 px natifs ; têtes de `carte` et `infos` typographiques, sans photo). Règle 21 tenue : la salle des coffres sur l'accueil (hors héros) est à 1,14 en DPR 1 ; la tête de `la-maison` est réduite à 256 px sur mobile pour tenir 0,83 en DPR 3.
- Artefact de capture : en pleine page sans défilement réel, Chromium headless peut ne pas peindre la photo des vins (vérifiée par capture d'élément).
- Le pied KYW (composant partagé) affiche sa mention en 12 px : hors périmètre de la règle 22.
