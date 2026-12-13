# QA revue 2 : bos-taurus / portfolio

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, sortie `dist/bos-taurus/portfolio/` (5 pages).
Serveur local : `dist` sur 127.0.0.1:4501, arrêté après contrôle.
Captures : `.shots-bos-taurus-portfolio-revue2/<page>/`, planches `.shots-bos-taurus-portfolio-revue2/<page>/planche.png`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/bos-taurus/portfolio/`) | `.shots-bos-taurus-portfolio-revue2/home/` | `.shots-bos-taurus-portfolio-revue2/home/planche.png` |
| bos-taurus-item (`/bos-taurus/portfolio/carte/`) | `.shots-bos-taurus-portfolio-revue2/bos-taurus-item/` | `.shots-bos-taurus-portfolio-revue2/bos-taurus-item/planche.png` |
| 404 (`/__shoot-missing-page-*`) | `.shots-bos-taurus-portfolio-revue2/404/` | `.shots-bos-taurus-portfolio-revue2/404/planche.png` |

## Chiffres (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| LCP desktop / mobile (ms) | 224 / 1208 | 84 / 1080 | 56 / 236 |
| CLS desktop / mobile | 0,001 / 0 | 0,001 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 1 (« Bos Taurus » 72x18) | 0 / 1 (« Bos Taurus » 72x18) | 1 / 1 (« la page d'accueil » 128x20) |
| FPS défilement desktop | 41 | 38 | 60 |
| Focus clavier sans indicateur visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier arrêt clavier | non | non | non |
| Survol sans changement | 0 | 1 | 2 |
| Mobile throttled | oui | oui | oui |

Détail des arrêts clavier : home 12 arrêts ; carte 12 arrêts ; 404 3 arrêts (« la page d'accueil », « Réalisé par », sortie du body).
Le champ `skipLinkFirst` vaut « false » sur les trois pages alors que la home et la carte ont un lien « Aller au contenu » comme premier arrêt : fait brut du rapport, non interprété.

## Audit (audit.mjs)

- 4 pages explorées (le crawl compte une page de plus que les 3 captures).
- Lignes FAIL : aucune (0 FAIL).
- WARN : 2, « no robots.txt » et « no sitemap ». Le sitemap est pourtant produit par le build (`sitemap-index.xml`).
- Poids de la page la plus lourde : ~1576 KB (images 1492 KB).
