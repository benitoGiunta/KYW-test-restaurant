# QA revue1 — lydie-potelle-awwwards (avocat-v3)

Build : `dist/lydie-potelle/awwwards/` (6 pages), serveur local port 6006 (arrêté après capture).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/lydie-potelle/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-awwwards-revue1/home/planche.png` |
| Matières (`/lydie-potelle/awwwards/matieres/`) | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-awwwards-revue1/lydie-potelle-item/` | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-awwwards-revue1/lydie-potelle-item/planche.png` |
| 404 du site (`404.html`) | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-awwwards-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-lydie-potelle-awwwards-revue1/404-site/planche.png` |

La 404 racine (`.shots-lydie-potelle-awwwards-revue1/404/`) appartient à `dist/` (restaurants) et est ignorée.
Les planches ont été vérifiées à l'ouverture : aucune page d'erreur du navigateur.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 (0) | 0 (0) | 0 (0) |
| Contraste à vérifier (axe) | 8 | 6 | 9 |
| LCP desktop (ms) | 132 | 72 | 120 |
| CLS desktop | 0 | 0 | 0,013 |
| LCP mobile (ms) | 948 | 1692 | 860 |
| CLS mobile | 0 | 0,003 | 0,007 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites | 0 | 0 | 0 |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Arrêts clavier | 12 | 12 | 12 |
| Survols sans changement | 0 | 0 | 0 |

Les FPS desktop (60) sont mesurés sur rendu logiciel headless : valeur plancher. Le lien d'évitement n'est pas le premier focus sur l'accueil et Matières (`skipLinkFirst` : false).

## Audit (audit.mjs)

- 5 pages explorées par le crawl, 0 FAIL, 3 WARN.
- WARN : `site` absence de `robots.txt`, `site` absence de `sitemap` (la sitemap est pourtant générée dans `dist/` : à vérifier), et un troisième WARN non retenu dans le journal.
- Page la plus lourde : `/lydie-potelle/awwwards/rendez-vous/` (~287 Ko).

## Contrôle métier (controle-metier.sh, exit 0)

- ALERTE : aucune.
- À juger :
  - §9 : `Master en gestion à finalité spécialisée en droit, ULiège` (span dans la page)
  - §9 : `choix des experts, coordination des évaluations` (texte de la page Matières)
  - §9 : `Master en droit à finalité spécialisée en gestion, ULiège`
- Montant sur : pied KYW, surcharge ≥ 17 px (font-size 1.0625rem).
- Liens avocats.be (aide juridique, déontologie, trouver une avocate) : 200. Code de déontologie lié sur 6 pages. Polices tierces : 0. Mentions : protection des données présente.

## Pages non capturées

Le crawl a relevé 5 URL, dont la sonde `__shoot-missing-page` (non pertinente). Pages du site non capturées par cette passe : `/lydie-potelle/awwwards/rendez-vous/` (et les autres pages du site hors accueil, Matières et 404). L'agent suivant les capture.
