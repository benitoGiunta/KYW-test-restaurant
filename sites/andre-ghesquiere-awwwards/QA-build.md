# QA build — andre-ghesquiere / awwwards (avocat-v2, passe build)

Build : `scripts/q.sh andre-ghesquiere-awwwards-build-build node scripts/build-site.mjs sites/andre-ghesquiere-awwwards` : exit 0, 6 pages construites, sitemap créé.
Serveur : `serve.mjs dist --port 5436`, journal « serving », arrêté après les captures.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/andre-ghesquiere/awwwards/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-awwwards-build/home/planche.png` |
| Matières `/matieres/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-awwwards-build/andre-ghesquiere-item/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-awwwards-build/andre-ghesquiere-item/planche.png` |
| 404 du site `/404.html` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-awwwards-build/404-site/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-awwwards-build/404-site/planche.png` |
| Racine restaurants 404 (`__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-awwwards-build/404/planche.png` (ignorée, hors site) |

Pages du site non capturées par le crawl (à capturer par l'agent suivant) : `/cabinet/`, `/mentions/`, `/rendez-vous/`.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / sérieuses) | 0 / 0 | 0 / 0 | 0 / 0 |
| Contraste à revoir (axe) | 17 | 5 | 5 |
| LCP bureau (ms) | 56 (img) | 84 (p) | 276 (p.lead) |
| LCP mobile (ms) | 2032 (img) | 884 (p) | 1816 (p.lead) |
| CLS bureau | 0 | 0 | 0,005 |
| CLS mobile | 0,005 | 0 | 0,002 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (bureau / mobile) | null / null | null / null | null / null |
| Texte caché (reduced motion) | 0 | — | — |
| Cibles tactiles petites (bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS défilement bureau / mobile (headless) | 60 / 60 | 60 / 60 | 60 / 60 |
| Mouvement en reduced motion | non | — | — |
| Clavier : focus invisible / sans focus visible | aucun / aucun | aucun / aucun | aucun / aucun |
| Clavier : bloqué | non | non | non |
| Clavier : lien d'évitement en premier (champ `skipLinkFirst`) | false | false | false |

Notes : le premier arrêt clavier de chaque page est « Aller au contenu ». Le champ `skipLinkFirst` vaut `false` dans les trois rapports ; à interpréter avec la liste `keyboard.stops`. Le rapport 404 de la racine restaurants (`404/report.json`) affiche 1 violation axe sérieuse ; hors périmètre du site, non détaillée ici.

## Audit (`audit.mjs`, racine du site)

- 0 FAIL, 2 WARN : « no robots.txt », « no sitemap ».
- 5 pages explorées ; page la plus lourde `/andre-ghesquiere/awwwards/` : ~503 KB (HTML 4, JS 6 gz, CSS 5 gz, polices 52, images 437).

## Contrôle métier

Sortie de `agents/avocat/v2/controle-metier.sh andre-ghesquiere awwwards` : aucune ligne ALERTE, « à juger » ni « montant sur ».
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : `dist/andre-ghesquiere/awwwards/404.html`

## Journaux

`.logs/andre-ghesquiere-awwwards-build-*.log` (build, shoot, audit, 404, planche, metier).
