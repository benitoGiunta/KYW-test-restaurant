# QA revue 2 — boplaw / awwwards (faits)

Build : `pnpm build:site sites/boplaw-awwwards` OK (7 pages, `dist/boplaw/awwwards/`).
Serveur : `serve.mjs dist --port 6051`, arrêté après captures.
Captures : `.shots-boplaw-awwwards-revue2/` (report.json dans chaque dossier).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/boplaw/awwwards/` | `.shots-boplaw-awwwards-revue2/home/` | `.shots-boplaw-awwwards-revue2/home/planche.png` |
| Matières `/boplaw/awwwards/matieres/` | `.shots-boplaw-awwwards-revue2/boplaw-item/` | `.shots-boplaw-awwwards-revue2/boplaw-item/planche.png` |
| 404 du site `/boplaw/awwwards/404.html` | `.shots-boplaw-awwwards-revue2/404-site/` | `.shots-boplaw-awwwards-revue2/404-site/planche.png` |

La 404 du crawl (`.shots-boplaw-awwwards-revue2/404/`) est celle de la racine de `dist/` (restaurants) : hors périmètre du site, ignorée.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe | Revue contraste (needs review) | LCP bureau / mobile (ms) | CLS bureau / mobile | Débordement X bureau / mobile | Cibles tactiles réduites bureau / mobile | FPS bureau / mobile (scroll) | Clavier : focus invisible / sans focus visible / bloqué |
|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 35 | 112 / 1000 | 0 / 0 | non / non | 0 / 0 | 60 / 60 | 0 / 0 / non |
| Matières | 0 | 0 | 0 | 7 | 52 / 924 | 0 / 0 | non / non | 0 / 0 | 60 / 60 | 0 / 0 / non |
| 404 du site | 0 | 0 | 0 | 10 | 68 / 916 | 0 / 0 | non / non | 0 / 0 | 60 / 60 | 0 / 0 / non |

Chargement (load) bureau / mobile : Accueil 87 / 1852 ms ; Matières 74 / 1736 ms ; 404 du site 49 / 1749 ms.
Mouvement réduit (`reduced.moving`) : false sur les trois pages.
Clavier : 12 arrêts de tabulation sur chaque page ; premier arrêt « Aller au contenu » sur l'accueil et la matières.

Page 404 racine du crawl (hors site, pour information) : 2 nœuds `color-contrast` (sérieux), 1 cible tactile réduite sur chaque support.

## Audit (`audit.mjs`)

0 FAIL, 3 WARN :
- `/boplaw/awwwards/cabinet/` : phrase répétée 4 fois, « Avocat associé au barreau de Namur-Dinant. »
- `site` : pas de robots.txt
- `site` : pas de sitemap

## Contrôle métier (`controle-metier.sh boplaw awwwards`)

Aucune ligne ALERTE, « à juger » ni « montant sur ». Sortie complète (6 lignes) :
- == boplaw/awwwards : 6 pages
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/boplaw/awwwards/404.html

## Pages du site non capturées par le crawl

À capturer par l'agent suivant :
- `dist/boplaw/awwwards/cabinet/index.html`
- `dist/boplaw/awwwards/honoraires/index.html`
- `dist/boplaw/awwwards/mentions/index.html`
- `dist/boplaw/awwwards/rendez-vous/index.html`
