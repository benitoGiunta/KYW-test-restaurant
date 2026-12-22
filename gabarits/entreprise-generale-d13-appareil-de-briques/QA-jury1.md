# QA jury 1 — entreprise-generale-d13-appareil-de-briques

Source : `gabarits/entreprise-generale-d13-appareil-de-briques/`. Build : `dist/gabarits/entreprise-generale-d13-appareil-de-briques/`, 13 pages, aucune erreur de build. Serveur local : port 4524 (arrêté après contrôle).

Captures : `.shots-entreprise-generale-d13-appareil-de-briques-jury1/<page>/` (d-* desktop, m-* mobile, h-* hover, k-* focus, r-* reduced motion). Rapports : `.shots-entreprise-generale-d13-appareil-de-briques-jury1/<page>/report.json` et `.../summary.json`.

Planches (contact sheets, produites par `scripts/planche.py` ; les options `--colonnes` et `--largeur` ne sont pas reconnues et ont été lues comme des fichiers, les planches ont donc 19 vignettes en largeur 1920 px) :
- Accueil : `.shots-entreprise-generale-d13-appareil-de-briques-jury1/home/planche.png`
- Réalisations : `.shots-entreprise-generale-d13-appareil-de-briques-jury1/gabarits-item/planche.png`
- 404 : `.shots-entreprise-generale-d13-appareil-de-briques-jury1/404/planche.png`

## Pages

| Page | URL testée | Erreurs console | Requêtes en échec | Violations axe (serious) | CLS bureau / mobile | LCP bureau / mobile (ms) | Débordement X bureau / mobile | Éléments cachés | Clavier : focus invisible / sans focus visible / lien d'évitement en premier |
|---|---|---|---|---|---|---|---|---|---|
| home | `/gabarits/entreprise-generale-d13-appareil-de-briques/` | 0 | 0 | 0 | 0 / 0 | 144 / 1600 | non / non | 0 (glHidden vide) | 0 / 0 / non |
| gabarits-item (Réalisations) | `/gabarits/entreprise-generale-d13-appareil-de-briques/realisations/` | 0 | 0 | 0 | 0 / 0 | 92 / 1004 | non / non | 0 | 0 / 0 / non |
| 404 | `/__shoot-missing-page-…` (page 404) | 0 | 0 | 1 (`color-contrast` x2) | 0 / 0 | 72 / 332 | non / non | 0 | 0 / 0 / non |

Autres mesures (summary.json) :
- Accueil : hero stabilisé 2704 ms ; FPS bureau 60, mobile 54 ; cible tactile trop petite 0 ; `colorOnly` 1 ; `noHoverChange` 0.
- Réalisations : hero stabilisé 2590 ms ; FPS bureau 60, mobile 58 ; cible tactile trop petite 0 ; `colorOnly` 2 ; `noHoverChange` 2.
- 404 : hero stabilisé 2209 ms ; FPS bureau 60, mobile 61 ; cible tactile trop petite 1 (« la page d'accueil », 128x20 px) ; `noHoverChange` 2.
- Mouvement réduit : `movingReduced` faux sur les trois pages ; `idleMotion` faux sur les trois pages.
- Texte caché réduit : 0 sur les trois pages.

Détail des violations axe (404) : 2 nœuds `color-contrast`, de gravité serious.

Détail 404 (`report.json`) : h1 « Page introuvable » ; titre « Page introuvable · KYW » ; lien de retour vers `/`.

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 3 WARN.
- WARN `/gabarits/entreprise-generale-d13-appareil-de-briques/devis/` : phrase répétée 2 fois « Bureau : lundi au vendredi, 08:00-19:00 ».
- WARN site : absence de `robots.txt`.
- WARN site : absence de `sitemap`.

Pages crawlées : 12. Page la plus lourde : `/realisations/`, environ 2633 KB (html 4, JS 7 gz, CSS 5 gz, polices 75, images 2542).

## Notes de mesure

- La capture a été faite sur 3 pages (accueil, Réalisations, 404) : `summary.json` ne contient que ces trois entrées.
- Le CLS vaut 0 partout. Le LCP mobile de l'accueil (1600 ms) est le plus élevé des trois pages.
