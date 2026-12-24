# QA build — installation-electrique-d15

Build : `node scripts/build-site.mjs gabarits/installation-electrique-d15` — OK, 23 pages (journal `.logs/installation-electrique-d15-build-build.log`).
Serveur local : `http://127.0.0.1:4528/gabarits/installation-electrique-d15/` (arrêté après contrôle).

## Captures et planches

| Dossier | Page | Captures | Planche |
|---|---|---|---|
| `.shots-installation-electrique-d15-build/home/` | `/gabarits/installation-electrique-d15/` | `d-*.png`, `m-*.png`, `h-*`, `k-*`, `r-*` | `.shots-installation-electrique-d15-build/home/planche.png` |
| `.shots-installation-electrique-d15-build/gabarits-item/` | `/gabarits/installation-electrique-d15/neuf-extension/` | idem | `.shots-installation-electrique-d15-build/gabarits-item/planche.png` |
| `.shots-installation-electrique-d15-build/404/` | `/__shoot-missing-page-…` (sonde de page absente, renvoie « Page introuvable ») | idem | `.shots-installation-electrique-d15-build/404/planche.png` |

Note : `scripts/planche.py` a ignoré les options `--colonnes 4 --largeur 480` (lues comme fichiers, « ignoré 4 », « ignoré 480 ») ; les planches sont sorties en 1920 px de large, 19 images chacune.

## Chiffres `report.json`

| Mesure | home | neuf-extension | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 244 | 200 | 112 |
| LCP mobile (ms, ralenti) | 1796 | 1076 | 272 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non | non | non |
| Éléments hors cadre (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites (mobile) | 17x110, 17x110, 17x54… | idem | — (desktop et mobile : « la page d'accueil » 128x20) |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Clavier : arrêts de focus / focus invisible / bloqué | 12 / 0 / non | 12 / 0 / non | 3 / 0 / non |
| Survol sans changement | `Dyvelec` (h-06) | `Dyvelec` (h-03), « Neuf et extension » (h-04) | « la page d'accueil » (h-01), « Réalisé par » (h-02) |
| Texte caché en mouvement réduit / mouvement | 0 / non | 0 / non | 0 / non |

Les FPS desktop sont à 60 ; mesure headless logicielle, à traiter comme plancher.

## Audit (`scripts/audit`, `.claude/skills/awwwards/scripts/audit.mjs`)

- FAIL : 0
- WARN : 13
  - `neuf-extension/` : phrase répétée 2 fois, « à partir de 55 € HTVA »
  - `certifications/` : meta description de 45 caractères (cible 50-160)
  - `realisations/` : meta description trop courte (18 à 42 caractères) pour chapelle-strip-led (38), eclairage-magasin (42), tableau-domotique (18), spots-bureau (32), suspensions (23), eclairage-cuisines (34), photovoltaique-toit-plat (42), tableau-electrique (19), rack-informatique (18)
  - site : pas de `robots.txt`, pas de `sitemap` (le sitemap est pourtant généré dans `dist/`, « sitemap-index.xml created »)
- Crawl : 22 pages ; page la plus lourde `realisations/` ≈ 1808 KB (images 1720 KB, polices 75 KB)

## Limites de la passe

- `shoot.mjs --crawl` n'a capturé que 3 pages (accueil, neuf-extension, sonde 404) alors que l'audit a crawlé 22 pages ; les 19 autres pages ne sont ni capturées ni planchées.
