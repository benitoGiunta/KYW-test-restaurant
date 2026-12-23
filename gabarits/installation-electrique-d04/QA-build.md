# QA build — installation-electrique-d04

Build : `scripts/build-site.mjs gabarits/installation-electrique-d04` : exit 0, 24 pages construites (journal `.logs/installation-electrique-d04-build-build.log`).

Serveur local : `serve.mjs dist --port 4506`, HTTP 200 sur `/gabarits/installation-electrique-d04/`. Serveur arrêté après les captures.

Crawl (shoot `--crawl --nav`) : 23 pages explorées. Trois dossiers de capture produits.

## Pages capturées

### home : `/gabarits/installation-electrique-d04/`
- Captures : `.shots-installation-electrique-d04-build/home/` (report.json dans le même dossier)
- Planche : `.shots-installation-electrique-d04-build/home/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : LCP 1464 ms (img), CLS 0, débordement horizontal non, éléments cachés 0, FPS défilement 58
- Mobile (throttlé) : LCP 1108 ms (p), CLS 0, débordement non, cibles tactiles trop petites 0, FPS 60
- axe : 0 violation sérieuse
- Clavier : focus visible manquant 0, focus invisible 0, lien d'évitement premier focus non
- Survol sans changement : 0 ; éléments à couleur seule : 8 ; mouvement réduit : non ; mouvement au repos : non

### gabarits-item : `/gabarits/installation-electrique-d04/conformite/`
- Captures : `.shots-installation-electrique-d04-build/gabarits-item/` (report.json dans le même dossier)
- Planche : `.shots-installation-electrique-d04-build/gabarits-item/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : LCP 96 ms (p.delai), CLS 0, débordement non, éléments cachés 0, FPS 60
- Mobile (throttlé) : LCP 1040 ms (p.lead), CLS 0, débordement non, cibles trop petites 0, FPS 55
- axe : 0 violation sérieuse
- Clavier : focus visible manquant 0, focus invisible 0, lien d'évitement premier focus non
- Survol sans changement : 1 ; éléments à couleur seule : 3 ; mouvement réduit : non ; mouvement au repos : non

### 404 : `/__shoot-missing-page-…` (page inexistante)
- Captures : `.shots-installation-electrique-d04-build/404/` (report.json dans le même dossier)
- Planche : `.shots-installation-electrique-d04-build/404/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : LCP 64 ms (p), CLS 0, débordement non, éléments cachés 0, FPS 61
- Mobile (throttlé) : LCP 380 ms (p), CLS 0, débordement non, cibles trop petites 1 (« la page d'accueil » 128×20), FPS 59
- axe : 1 violation sérieuse (color-contrast ×2)
- Clavier : focus visible manquant 0, focus invisible 0, lien d'évitement premier focus non
- Survol sans changement : 2 ; éléments à couleur seule : 0 ; mouvement réduit : non ; mouvement au repos : non

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 26 WARN (journal `.logs/installation-electrique-d04-build-audit.log`)
- WARN « tiret cadratin/demi-cadratin dans le texte visible » : 23 (une ligne par page concernée, dont `circuits/*`, `zone/`, `certifications/`)
- WARN « no robots.txt » : 1
- WARN « no sitemap » : 1
- Autres WARN : 1 (non classé ici)
- Site : 23 pages explorées ; page la plus lourde `/realisations/` (~2262 Ko, images 2130 Ko, polices 119 Ko)

## Notes d'exécution

- Les options `--colonnes 4 --largeur 480` de `planche.py` ont été lues comme fichiers (« ignoré 4 », « ignoré 480 » dans le journal) : les planches ont été produites avec la largeur par défaut (1920 px de large, 5280 px de haut).
- Aucune source modifiée.
