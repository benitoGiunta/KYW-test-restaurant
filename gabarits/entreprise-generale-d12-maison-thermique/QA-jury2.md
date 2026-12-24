# QA jury 2 : entreprise-generale-d12-maison-thermique

Build : `scripts/build-site.mjs` OK (6 pages, exit 0). Serveur statique : `dist` sur port 4522 (arrêté après usage).

## Pages (3 dossiers de capture)

Captures : `.shots-entreprise-generale-d12-maison-thermique-jury2/<page>/`. Planche : `.shots-entreprise-generale-d12-maison-thermique-jury2/<page>/planche.png` (1920 x 5280, 19 images).

### home (`/gabarits/entreprise-generale-d12-maison-thermique/`)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (0 serious, 36 contrastNeedsReview).
- CLS : desktop 0, mobile 0.
- LCP : desktop 160 ms (h1#outil-titre), mobile 1100 ms (p.lead, throttled).
- Débordements horizontaux : aucun (desktop et mobile).
- Éléments cachés (glHidden) : 0. Petites cibles : 0.
- Clavier : focus visible sur les liens et champs, aucun focus invisible ni bloqué.
- Hover : 7 cibles, changements visuels mesurés.
- Mouvement réduit : texte masqué 0, animation active non.

### gabarits-item (`/gabarits/entreprise-generale-d12-maison-thermique/postes/`)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (0 serious, 9 contrastNeedsReview).
- CLS : desktop 0, mobile 0.
- LCP : desktop 96 ms, mobile 2016 ms.
- Débordements horizontaux : aucun.
- Éléments cachés : 0. Petites cibles : 0.
- Clavier : focus visible, pas de piège signalé.
- Hover : 4 cibles mesurées (rapport `hover.targets`).
- Mouvement réduit : texte masqué 0, animation active non.

### 404 (`/__shoot-missing-page-…`, page 404 servie)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).
- CLS : desktop 0, mobile 0.
- LCP : desktop 68 ms, mobile 300 ms.
- Débordements horizontaux : aucun.
- Petites cibles : 1 (desktop et mobile).
- Clavier : deux arrêts (lien accueil, « Réalisé par ») puis sortie du document.
- Hover : aucun changement mesuré sur les 2 cibles.

## Audit (`scripts/audit`, `.logs/entreprise-generale-d12-maison-thermique-jury2-audit.log`)
- FAIL : 0.
- WARN : 3.
  - `/realisations/` : phrase répétée 3 fois « Postes visibles : murs et bardage. ».
  - site : pas de robots.txt.
  - site : pas de sitemap.

## Anomalies de l'outillage
- `scripts/planche.py` : les options `--colonnes 4 --largeur 480` ne sont pas reconnues, traitées comme fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont sorties avec la mise en page par défaut.
- Capture « 404 » : la page servie est la 404 du site (URL inexistante volontaire).
