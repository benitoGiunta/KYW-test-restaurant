# QA jury 3 : entreprise-generale-d08-piece-par-piece

Build : `scripts/build-site.mjs`, exit 0, 6 pages construites (404, devis, entreprise, index, realisations, services).
Serveur : `serve.mjs dist --port 4514`, HTTP 200 sur `/gabarits/entreprise-generale-d08-piece-par-piece/`.
Captures : `.shots-entreprise-generale-d08-piece-par-piece-jury3/` (sous-dossiers `404/`, `home/`, `gabarits-item/`, un `report.json` par dossier). Le crawl a produit 3 pages : `home/`, `gabarits-item/` (services), `404/`. Les pages devis, entreprise et realisations ne figurent pas dans les captures.

## Pages

### home (`/gabarits/entreprise-generale-d08-piece-par-piece/`)
- Planche : `.shots-entreprise-generale-d08-piece-par-piece-jury3/home/planche.png` (19 images)
- Captures : `home/d-*.png` (bureau), `home/m-*.png` (mobile), `home/h-*.png` (survol), `home/k-*.png` (focus clavier), `home/r-*.png` (mouvement réduit)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 21 cas `contrastNeedsReview` (à vérifier, non comptés comme violations)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 288 ms (élément img) ; mobile 1052 ms (élément img)
- Débordement horizontal : aucun (bureau et mobile)
- Éléments cachés (`glHidden`) : aucun ; texte masqué en mouvement réduit : 0
- Petites cibles tactiles : 3 (`0479 25 26 16` 104x24, `info@entreprise-depasse.` 180x24, `Demander un devis` 125x24)
- Clavier : ordre de tabulation sur les liens et boutons, pas de focus invisible, pas de piège (`stuck` false) ; pas de lien d'évitement en premier (`skipLinkFirst` false)
- Survol : cibles réagissent (`moves`) sur les boutons et liens primaires
- Mouvement inactif : détecté à 35 %
- FPS de défilement : 60 (bureau et mobile), pire trame 17 ms (mobile 50 ms en services)

### gabarits-item (`/gabarits/entreprise-generale-d08-piece-par-piece/services/`)
- Planche : `.shots-entreprise-generale-d08-piece-par-piece-jury3/gabarits-item/planche.png` (19 images)
- Captures : `gabarits-item/d-*.png`, `m-*.png`, `h-*.png`, `k-*.png`, `r-*.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 33 cas `contrastNeedsReview`
- CLS : bureau 0 ; mobile 0
- LCP : bureau 76 ms (h1.titre-mega) ; mobile 1136 ms (h1.titre-mega)
- Débordement horizontal : aucun
- Éléments cachés (`glHidden`) : aucun ; texte masqué en mouvement réduit : 0
- Petites cibles tactiles : 3 (`0479 25 26 16` 104x24, `info@entreprise-depasse.` 180x24, `Demander un devis` 125x24)
- Clavier : ordre de tabulation correct, pas de focus invisible, pas de piège
- Survol : cibles réagissent (`moves`) sur les liens de services ; le bouton « Photo précédente » ne change pas
- FPS de défilement : 60 (bureau), 59 (mobile), pire trame 50 ms (mobile)

### 404 (`/__shoot-missing-page-*`, page 404 servie)
- Planche : `.shots-entreprise-generale-d08-piece-par-piece-jury3/404/planche.png` (19 images)
- Captures : `404/d-*.png`, `404/m-*.png`, `404/h-*.png`, `404/k-*.png`, `404/r-*.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1, seuil 4,5:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 72 ms ; mobile 300 ms (élément p)
- Débordement horizontal : aucun
- Éléments cachés : aucun
- Petites cibles tactiles : 1 (`la page d'accueil` 128x20)
- Clavier : deux arrêts (lien « la page d'accueil », lien « Réalisé par »), puis sortie de la page ; pas de focus invisible

## Audit (`audit.mjs`, log `.logs/entreprise-generale-d08-piece-par-piece-jury3-audit.log`)
- Résultat : 0 FAIL, 8 WARN
- WARN (5) : phrase répétée 2 fois, « La salle de bain sous toiture » (services) ; « Un devis pour une annexe ou une extension », « Un devis pour une construction neuve », « Un devis pour une terrasse ou des abords », « Un devis pour un aménagement intérieur » (realisations)
- WARN (site) : pas de `robots.txt` ; pas de `sitemap`
- WARN (realisations) : poids de page ~3021 Ko (cible < 3 Mo)

## Remarques de méthode
- `planche.py` a reçu `--colonnes 4 --largeur 480` mais ces options n'ont pas été reconnues (journaux : « ignoré 4 », « ignoré 480 ») ; les trois planches ont été produites en 1920 x 5280 px, avec 19 images chacune.
- Le crawl n'a pas couvert devis, entreprise et realisations ; l'audit, lui, les inclut.
- Aucune source modifiée.
