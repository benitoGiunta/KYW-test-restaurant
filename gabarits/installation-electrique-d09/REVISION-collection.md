# Révision de collection : d09 « Rénovation par lots » (23/12/2026)

Source : section « installation-electrique-d09 » et § 9 (défauts communs) de
`data/portfolio-installation-electrique/REVUE-COLLECTION.md`. Aucune F0 ni F1 ; deux F2, une F3, deux défauts communs
qui concernent d09. Captures de preuve : `/tmp/claude-0/s/467410499116/scratchpad/rev-d09c/` (`hero-390.png`,
`hero-360.png`, `hero-390-rm.png`, `hero-1440.png`, `hero-1024.png`, `h1-1440.png`, `case-hover.png`, planches
`planche.jpg` et `planche2.jpg`). Ancien `lot-tableau*.webp` gardé dans `…/rev-d09c/orig/`.

| # | Correction | État | Ce qui a été fait | Preuve |
|---|---|---|---|---|
| 1 | F2 design : le lot 01 recadré dans `tableau-electrique`, la photo-signature de d14 | fait | `lot-tableau.webp` refait depuis `tableau-domotique.jpg`, cadré sur le coffret entier (portes, rangées de modules, faisceaux verts ; recadrage 850-3250 × 230-4450 px, contraste +6 %). 682 × 1200 (148 Ko) et `-600` 341 × 600 (48 Ko, contre 53 Ko avant). `site.ts` : dimensions 682 / 1200 / 341 et alt réécrit (« Tableau électrique et domotique ouvert… »). `DESIGN.md` (imagerie) et `directions.json` (`photo_ouverture` de d09 → `tableau-domotique.jpg`, note) mis à jour. | HTML : `width="682" height="1200"`, srcset `341w / 682w`. Mesure à 1440 : 194 × 341 px, rapport 0,569 = 682/1200 (pas de déformation). Vue : `planche.jpg`, plus aucun objet d09 tiré de `tableau-electrique`. |
| 2 | F2 design : en mobile, montrer les quatre objets en rangée au lieu du tableau en grand coupé par le bord | fait | Moins de 768 px : suppression de la rangée défilante (`repeat(4, 58vw)`, `overflow-x`, `width: max-content`), la grille de 4 colonnes du bureau s'applique ; `--h-objet: clamp(9rem, 44vw, 12rem)`, objets en `height: auto` + `max-height` (sinon le coffret réseau, bridé en largeur, gardait une boîte vide à ombre au-dessus de lui : vu sur la première capture, corrigé) ; `sizes` = `24vw` (le mobile charge les `-600`). | Mesure à 390 : quatre objets entre x = 16 et 347, haut 351-414, tous dans le premier écran (bas < 525 px) ; 360 : idem (x 16 à 319). `scrollWidth - innerWidth` = 0 à 360, 390, 1024 et 1440. Mouvement réduit à 390 : mêmes mesures. Hauteur de page à 390 : 9 907 px (baisse, la rangée passe de 17 rem à ~11 rem). Vue : `hero-390.png` se lit « quatre lots sur un filet », plus « un tableau sur fond sombre ». |
| 3 | F3 design : titre à -0,04 / -0,05 em, espaces de mots serrés | fait | `word-spacing: 0.1em` sur h1, h2 et `.footer__nom` (l'interlettrage serré, trait du système, est gardé) ; h3 (-0,02 em) remis à `word-spacing: normal`. `.lot__chiffre` (-0,05 em) n'a que des chiffres, sans espace : inchangé. | CSS de `dist/` : `word-spacing:.1em` et `normal`. Recadrage `h1-1440.png` : « Quatre lots, un / seul électricien. », espaces lisibles, même coupure de ligne qu'avant (h1 sur 2 lignes à 1440, 1024 et 390). |
| 4 | Défaut commun 1 : ouvertures en double (d09 / d14) | fait | Couvert par la n° 1 ; `directions.json` corrigé pour d09 seulement (d01 / d03 relève du réviseur de d01). | Voir n° 1. |
| 5 | Défaut commun 2 : survols faibles | fait (partiel, local) | Les boutons de d09 ont déjà un remplissage inversé (`.btn:hover`, `.btn--plein:hover`). Seul survol faible restant, déjà noté par le JURY-2 (F2 n° 4) : « Ajouter le lot NN à mon devis » ne changeait que la bordure. Désormais remplissage ocre, texte encre, transition 0,25 s. Le socle n'est pas modifié. | `case-hover.png` (fond ocre au survol, case visible). CSS : `.case-lot:hover{background:var(--ocre);…}`. |
| — | Défaut commun 3 (interlettrage) | fait | Voir n° 3. | — |
| — | Défaut commun 4 (aperçus périmés) | non fait | Rôle de la clôture (régénère tous les `apercu.png`). | — |

Build final : `scripts/q.sh d09rc-build node scripts/build-site.mjs gabarits/installation-electrique-d09`, 15 pages,
OK. Pas de QA complète (passe suivante). Après cette révision, la planche entière des heros bureau et mobile reste à
rejouer par la revue, comme le demande le verdict.
