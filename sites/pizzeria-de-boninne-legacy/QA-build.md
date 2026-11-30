# QA build : pizzeria-de-boninne / legacy

Faits seulement (capture et audit du build `dist/pizzeria-de-boninne/legacy/`, servi en local sur 127.0.0.1:4503, serveur arrêté ensuite).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-de-boninne/legacy/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-build/home/planche.png` (14 images) |
| 404 (page de crawl introuvable) | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-build/404/planche.png` (19 images) |

Rapport complet de chaque page : `report.json` dans son dossier. Résumé de capture : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-legacy-build/summary.json`.

## Chiffres (report.json)

| Indicateur | Accueil | 404 |
|---|---|---|
| Erreurs console | 1 : `Failed to load resource: 404` (desktop) | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à revoir (axe) | 1 | 0 |
| CLS desktop / mobile | 0,173 / 0,09 | 0 / 0 |
| LCP desktop / mobile | 468 ms (h1#titre) / 860 ms (h1#titre) | 56 ms / 220 ms (p) |
| Chargement (load) desktop / mobile | 788 ms / 2316 ms | n.d. |
| FPS défilement desktop / mobile | 60 / 60 (pire trame 17 ms) | n.d. |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments hors zone (offenders) desktop / mobile | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non |
| Clavier : focus bloqué | non | non |
| Clavier : arrêts de tabulation | 12 | 3 |
| Survol : cibles sans changement / couleur seule | 1 / 6 | 2 / 0 |
| Mouvement réduit : texte masqué / animation encore active | 2 / non | 0 / non |
| Fichiers publiés | 34 | n.d. |

Notes de l'outil : `--nav` n'a trouvé aucun lien cliquable vers une autre page. Le FPS desktop tourne en rendu logiciel (plancher, non mesure matérielle). Le mobile tourne avec un ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs)

Résultat : **0 FAIL, 15 WARN** (crawl d'une seule page, 832 Ko pour la page la plus lourde : html 7, JS 1 gz, CSS 5 gz, polices 459 Ko, images 361 Ko).

Liste des WARN :
- Accueil : pas de lien canonique ; og:title, og:description, og:image et twitter:card absents ; pas de lien favicon.
- Accueil : phrase répétée 5 fois : « 12 h 00 à 14 h 00 18 h 00 à 22 h 00 ».
- Site : pas de robots.txt ; pas de sitemap.
- Accueil : 5 polices `.ttf` embarquées (utiliser woff2) ; polices 459 Ko (moins de graisses, variable, sous-ensemble).

## Anomalies d'outil relevées

- `scripts/planche.py` : les valeurs de `--colonnes` et `--largeur` sont lues comme des fichiers image (« ignoré 4 », « ignoré 480 ») ; les planches sont produites avec les valeurs par défaut (3 colonnes, 640 px). Le parseur `opts` suppose des paires contiguës et ne tient pas compte des arguments multiples. À corriger dans le script, non modifié ici.
- `curl` dans la commande de démarrage du serveur est refusé par le hook sobriété : seule l'enveloppe `scripts/q.sh` est acceptée.
