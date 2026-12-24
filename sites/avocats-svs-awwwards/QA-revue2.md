# QA revue 2 — avocats-svs / awwwards (rôle captures, avocat-v1)

Build : `dist/avocats-svs/awwwards/` (6 pages construites, exit 0). Serveur local port 4502, arrêté après contrôle.
Captures : `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue2/`
Journaux : `.logs/avocats-svs-awwwards-revue2-*.log`

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocats-svs/awwwards/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue2/home/planche.png` |
| Matières `/avocats-svs/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue2/avocats-svs-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue2/avocats-svs-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue2/404/planche.png` |

Le crawl a trouvé 5 pages ; le shoot n'a capturé que 3 pages (accueil, une page item, 404).

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, impact serious, 2 nœuds) |
| Contraste à vérifier (axe) | 11 | 18 | 0 |
| LCP desktop / mobile (ms) | 48 / 852 (p.lead) | 36 / 820 (p.lead) | 36 / 212 (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments hors champ (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Temps de chargement desktop / mobile (ms) | 74 / 1554 | 57 / 1564 | 25 / 394 |
| FPS scroll desktop / mobile (pire trame ms) | 60 (17) / 60 (17) | 60 (17) / 60 (17) | 60 (17) / 61 (17) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Mouvement en réduit : éléments animés / texte caché | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol : sans changement / couleur seule / recouvert / cibles | 0 / 3 / 1 / 7 | 0 / 2 / 1 / 7 | 2 / 0 / 0 / 2 |

Détail 404 : violation `color-contrast` (2 nœuds) ; cible trop petite : « la page d'accueil 128x20 » (lien de retour).

## Audit (audit.mjs sur l'accueil)

- Pages explorées : 5 (`/avocats-svs/awwwards/`), poids le plus lourd ~116 Ko.
- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap (le build a pourtant créé `sitemap-index.xml` dans `sites/avocats-svs-awwwards/dist`, à vérifier : l'audit cherche probablement `sitemap.xml`)

## Notes sur les outils

- `scripts/planche.py` : les options `--colonnes` et `--largeur` sont bien prises en compte (planche 1920 px de large, 4 colonnes de 480 px), mais le script les signale comme « ignoré » parce qu'il lit leurs valeurs comme des fichiers image. Sans effet sur le résultat.
- Le serveur lancé en arrière-plan dans un appel Bash s'arrête à la fin de l'appel ; il a fallu le relancer avec `setsid nohup`.
