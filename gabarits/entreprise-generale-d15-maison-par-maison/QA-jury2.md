# QA jury 2 : entreprise-generale-d15-maison-par-maison

Build : `node scripts/build-site.mjs gabarits/entreprise-generale-d15-maison-par-maison` : OK (13 pages, journal `.logs/entreprise-generale-d15-maison-par-maison-jury2-build.log`).
Serveur local : port 4528, arrêté après capture.

## Captures et planches

Dossier : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d15-maison-par-maison-jury2/`
Résumé : `.shots-entreprise-generale-d15-maison-par-maison-jury2/summary.json`

Page `home` (URL `/gabarits/entreprise-generale-d15-maison-par-maison/`)
- Captures : `.shots-entreprise-generale-d15-maison-par-maison-jury2/home/` (d-*.png, m-*.png, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d15-maison-par-maison-jury2/home/planche.png`

Page `gabarits-item` (URL `/gabarits/entreprise-generale-d15-maison-par-maison/numeros/`)
- Captures : `.shots-entreprise-generale-d15-maison-par-maison-jury2/gabarits-item/`
- Planche : `.shots-entreprise-generale-d15-maison-par-maison-jury2/gabarits-item/planche.png`

Page `404` (URL `/__shoot-missing-page-1797978278919`)
- Captures : `.shots-entreprise-generale-d15-maison-par-maison-jury2/404/`
- Planche : `.shots-entreprise-generale-d15-maison-par-maison-jury2/404/planche.png`

Note : la commande de planche a reçu `--largeur 480` comme fichier source (« ignoré 480 ») ; les planches ont été produites (1920 x 5280, 19 images chacune).

## Chiffres des report.json

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 2 (color-contrast, 1 serious) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 232 | 132 | 60 |
| LCP mobile (ms) | 1508 | 2240 | 340 |
| Débordement horizontal | non | non | non |
| Éléments hors écran (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| Texte caché (hiddenText) | 0 | 0 | 0 |
| Mouvement réduit actif | non | non | non |
| FPS scroll desktop / mobile | 60 / 58 | 60 / 60 | 61 / 61 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Survol sans changement | 0 | 1 | 2 |
| Contraste à vérifier (needs review) | 5 | 5 | 0 |

Détails :
- `404` : violation color-contrast sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).
- `404` : clavier : parcours de 2 arrêts puis sortie du document ; pas de lien d'évitement.
- `gabarits-item` : survol sans changement sur `a "N° 08 · à écrire Votre maison Parler de"` (réaction none).
- `home` : survol sans changement détecté sur 0 cible.

## Audit (`scripts/audit`, URL racine)

Lignes FAIL : 0.
Lignes WARN : 2
- WARN site : no robots.txt
- WARN site : no sitemap

Crawl : 12 pages. Page la plus lourde : `/gabarits/entreprise-generale-d15-maison-par-maison/numeros/maison-brique-baie-cintree/`, environ 1441 KB.

Journal : `.logs/entreprise-generale-d15-maison-par-maison-jury2-audit.log` ; capture : `.logs/entreprise-generale-d15-maison-par-maison-jury2-shoot.log`.
