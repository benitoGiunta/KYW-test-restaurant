# QA revue 2 — proesmans-avocat / awwwards (avocat-v2)

Build : `dist/proesmans-avocat/awwwards/` (7 pages HTML, build OK, exit 0).
Serveur de test : port 5486 (arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-awwwards-revue2/`

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/proesmans-avocat/awwwards/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-awwwards-revue2/home/planche.png` |
| Matières `/matieres/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-awwwards-revue2/proesmans-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-awwwards-revue2/proesmans-avocat-item/planche.png` |
| 404 racine (restaurants, hors site, ignorée) | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-awwwards-revue2/404/planche.png` |
| 404 du site `/404.html` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-awwwards-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-awwwards-revue2/404-site/planche.png` |

Pages du site non capturées par le crawl (à capturer par l'agent suivant) : `/cabinet/`, `/honoraires/`, `/mentions/`, `/rendez-vous/`.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 0 (10 contrastes « à revoir ») |
| LCP mobile (ms) | 816 | 848 | 828 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 40 | 1340 | 76 |
| CLS desktop | 0,012 | 0,077 | 0,001 |
| FPS desktop / mobile (plancher headless) | 60 / 60 | 60 / 60 | — |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cibles trop petits | 0 | 0 | 0 |
| Focus clavier invisible / sans indicateur visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Ordre clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 2 | — |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Notes : le LCP desktop de la page Matières (1340 ms, élément `div.split-line`, CLS 0,077) est le point le plus élevé de la série. Le 404 racine (restaurants) affiche 1 cible trop petite et 2 contrastes en échec axe ; il n'appartient pas au site et n'est pas repris ici.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 3
  - `/matieres/` : phrase répétée 2 fois : « La famille et la vie quotidienne »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

## Contrôle métier (controle-metier.sh)

Sortie complète : `/home/user/KYW-test-restaurant/.logs/proesmans-avocat-awwwards-revue2-metier.log`
- 6 pages ; liens externes 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`
- code de déontologie lié sur 7 page(s)
- polices tierces : 0
- 404 du site : `dist/proesmans-avocat/awwwards/404.html`
- Aucune ligne ALERTE, « à juger » ni « montant sur ».
