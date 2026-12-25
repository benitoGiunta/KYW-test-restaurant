# QA revue 1 — boplaw / awwwards (avocat-v2)

Build : `pnpm build:site sites/boplaw-awwwards` OK (7 pages HTML dont 404, `dist/boplaw/awwwards/`). Journal : `.logs/boplaw-awwwards-revue1-build.log`.
Serveur de capture : port 6051, arrêté après capture.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/boplaw/awwwards/` | `/home/user/KYW-test-restaurant/.shots-boplaw-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-boplaw-awwwards-revue1/home/planche.png` |
| Matières `/matieres/` | `/home/user/KYW-test-restaurant/.shots-boplaw-awwwards-revue1/boplaw-item/` | `/home/user/KYW-test-restaurant/.shots-boplaw-awwwards-revue1/boplaw-item/planche.png` |
| 404 du site `/404.html` | `/home/user/KYW-test-restaurant/.shots-boplaw-awwwards-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-boplaw-awwwards-revue1/404-site/planche.png` |

La 404 racine de `dist/` (restaurants) est ignorée, comme demandé.

Pages du site NON capturées par le crawl (à capturer par l'agent suivant) : `/mentions/`, `/cabinet/`, `/honoraires/`, `/rendez-vous/`.

Note outil : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites quand même (1920 px de large, 19 vignettes pour l'accueil et Matières, 14 pour la 404), mais les options ne sont pas appliquées.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave, 35 contrastes « à revoir ») | 0 (0 grave) | 0 (0 grave) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 72 / 1020 | 84 / 932 | 124 / 924 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants bureau / mobile | 0 / 0 | 0 / 0 | — |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | — |
| Éléments GL cachés | 0 | 0 | 0 |
| Texte caché (réduit mouvement) | 0 | — | — |
| Focus clavier : arrêts / sans focus visible / focus invisible / bloqué | 12 / 0 / 0 / non | 12 / 0 / 0 / non | 12 / 0 / 0 / non |
| Lien d'évitement premier arrêt | non (`skipLinkFirst=false`) | non | non |
| Survol : cibles / sans changement visible | 7 / 5 | 6 / 4 | 1 / 0 |
| FPS bureau / mobile (scroll) | 60 / 60 | — | — |

Mesures faites en headless : le FPS bureau est un plancher, le LCP mobile est la valeur qui compte (4x ralentissement CPU, 4G lente).

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 3 WARN.
- WARN `/boplaw/awwwards/cabinet/` : phrase répétée 4 fois « Avocat associé au barreau de Namur-Dinant. »
- WARN `site` : pas de `robots.txt`
- WARN `site` : pas de sitemap

Journal : `.logs/boplaw-awwwards-revue1-audit.log`.

## Contrôle métier (`controle-metier.sh boplaw awwwards`)

Sortie complète (6 lignes, aucune ligne ALERTE, « à juger » ou « montant sur ») :
- `== boplaw/awwwards : 6 pages`
- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 1 page(s)`
- `polices tierces : 0`
- `404 du site : dist/boplaw/awwwards/404.html`

Journal : `.logs/boplaw-awwwards-revue1-metier.log`.

## Lignes FAIL de l'audit

Aucune.
