# QA revue 1 : chez-rouge, variante legacy (captures et audit)

Build : `sites/chez-rouge-legacy` vers `dist/chez-rouge/legacy/` (4 pages construites, rc 0).
Serveur local : `dist/` sur 127.0.0.1:4503, arrêté après les captures.

## Captures et planches

| Dossier de captures | Page testée | Planche |
|---|---|---|
| `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue1/home/` | `/chez-rouge/legacy/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue1/home/planche.png` |
| `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue1/chez-rouge-item/` | `/chez-rouge/legacy/menu/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue1/chez-rouge-item/planche.png` |
| `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue1/404/` | page 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-chez-rouge-legacy-revue1/404/planche.png` |

La page `/chez-rouge/legacy/presse/` n'a pas de dossier de captures (le crawl ne l'a pas produite). Elle figure dans l'audit.

## Chiffres (report.json)

| Mesure | home | menu | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; contraste à revoir : 3) | 0 (serious 0 ; contraste à revoir : 2) | 1 (`color-contrast`, serious) |
| LCP desktop (ms) | 808 | 768 | 32 |
| CLS desktop | 0,001 | 0,001 | 0 |
| LCP mobile (ms, throttled) | 1344 | 1204 | 236 |
| CLS mobile | 0,001 | 0,045 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 7 / 1 | 4 / 1 | 1 / 1 |
| Éléments cachés (GL hidden / hiddenText en reduced-motion) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| FPS défilement mobile | 61 | 61 | 60 |
| Texte masqué en reduced-motion | 0 | 0 | 0 |

Notes du rapport : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle). Les chiffres mobiles (CPU ×4, 4G lente) sont ceux qui comptent.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 26 (total vérifié dans le journal `.logs/chez-rouge-legacy-revue1-audit.log`)
  - Site : `no sitemap`, `no robots.txt` (2)
  - Pour chacune des 3 pages (`/chez-rouge/legacy/`, `/menu/`, `/presse/`) : `missing og:image`, `missing twitter:card`, phrase répétée 5 fois « 12 h 00 à 14 h 30 · 18 h 00 à 21 h 30 » (3 × 3 = 9)
  - Fontes TTF/OTF livrées au lieu de WOFF2 : 4 fichiers par page (12)
  - `fonts 389 KB` (plusieurs graisses, variable font, subset) : 1 par page (3)
- Poids le plus lourd : `/chez-rouge/legacy/`, ~741 KB.

## Lignes FAIL

Aucune.
