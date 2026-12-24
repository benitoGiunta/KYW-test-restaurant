# QA revue 3 : avocat-boudry, variante awwwards

Faits seulement, mesurés sur le build local (`dist/avocat-boudry/awwwards/`, serveur `serve.mjs` port 4502), sans modification de source.

## Captures et planches

Dossiers de captures (`report.json` dans chaque dossier) et planches-contact :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/avocat-boudry/awwwards/`) | /home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue3/home/ | /home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue3/home/planche.png |
| Matières (`/matieres/`) | /home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue3/avocat-boudry-item/ | /home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue3/avocat-boudry-item/planche.png |
| 404 (page absente) | /home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue3/404/ | /home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue3/404/planche.png |

Notes de capture :
- Le shoot a capturé 3 pages (accueil, matières, 404). L'audit a parcouru 6 pages (crawl).
- `planche.py` n'a pas lu les options `--colonnes 4 --largeur 480` (il les traite comme des fichiers : « ignoré 4 », « ignoré 480 »). Les planches ont été produites quand même (1920 px de large, 19 images chacune).

## Chiffres par page (desktop / mobile)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Revue axe « contrast needs review » | 16 | — | — |
| LCP desktop | 44 ms (span) | 40 ms (h1.display) | 28 ms (p) |
| LCP mobile | 876 ms (p.lead) | 852 ms (p.lead) | 216 ms (p) |
| CLS desktop | 0.001 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Cibles tactiles trop petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (WebGL, `glHidden`) | aucun | aucun | aucun |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible / piège | 0 / non | 0 / non | 0 / non |
| Lien d'évitement en premier focus | non | non | non |

Clavier, accueil : 12 arrêts de focus, dans l'ordre « Aller au contenu », logo, Matières, Le cabinet, Honoraires, Rendez-vous, téléphone, « Appeler », « Prendre rendez-vous », puis les cartes de matières.

Vitesse de défilement, mesures de capture : présentes dans `report.json` (`scrollFps`, `loadMs`, `settledMs`), non reprises ici.

## Audit (`audit.mjs`)

- Résumé : **0 FAIL, 2 WARN**. Aucune ligne FAIL.
- WARN « no robots.txt » (site).
- WARN « no sitemap » (site). À noter : le build a écrit `sitemap-index.xml` dans `dist/` (journal de build, ligne `@astrojs/sitemap`) ; l'audit ne le détecte pas à l'URL attendue.
- Audit : 6 pages crawlées ; page la plus lourde `/avocat-boudry/awwwards/honoraires/`, environ 135 Ko.

## Journaux

- Build : `.logs/avocat-boudry-awwwards-revue3-build.log` (exit 0, 7 pages).
- Captures : `.logs/avocat-boudry-awwwards-revue3-shoot.log`.
- Audit : `.logs/avocat-boudry-awwwards-revue3-audit.log`.
- Serveur arrêté (PID 11603).
