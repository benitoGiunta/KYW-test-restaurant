# QA revue 1 : pho-bo / raw-skills

Faits mesurés (build, captures, audit). Aucune analyse de design.

Build : `scripts/q.sh` exit 0, `dist/pho-bo/raw-skills/`, 5 pages construites.
Serveur local : port 4504, arrêté après les captures.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pho-bo/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue1/home/planche.png` |
| Carte `/pho-bo/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue1/pho-bo-item/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue1/pho-bo-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue1/404/planche.png` |

Chaque planche contient 19 images (d-* et m-*). `planche.py` a ignoré les options `--colonnes` et `--largeur` et a gardé sa mise en page par défaut.

Le crawl a trouvé 4 pages, dont l'accueil, la carte et la 404. Le `shoot.mjs` a produit 3 dossiers, un par page (`home`, `pho-bo-item`, `404`).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / sérieuses) | 0 / 0 | 0 / 0 | 2 / 2 (color-contrast) |
| Contraste à vérifier (axe) | 28 | 104 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 140 | 96 | 40 |
| LCP mobile (ms) | 1316 | 1228 | 236 |
| Chargement bureau / mobile (ms) | 62 / 1568 | 39 / 1180 | 21 / 412 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible / piège clavier | 0 / non | 0 / non | 0 / non |
| Lien d'évitement en premier | non | non | non |

Détails utiles :
- 404, violation color-contrast : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 demandés).
- 404, cible trop petite : « la page d'accueil » 128x20 (bureau et mobile).
- Accueil : le survol du bouton « Commander en ligne (nouvel onglet) » déplace l'élément (transform, boxShadow).
- Carte : le survol du bouton « S1 » modifie transform et boxShadow.
- Note du rapport : les FPS bureau sont mesurés sur un GPU logiciel (plancher, pas une mesure matérielle) ; le mobile tourne à 4x de ralentissement CPU.

## Audit (audit.mjs)

- Résultat : 0 FAIL, 3 WARN.
- WARN `/pho-bo/raw-skills/infos/` : 6 tirets em/en dans le texte visible.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. (Le build a pourtant écrit `sitemap-index.xml` dans `sites/pho-bo-raw-skills/dist` ; l'audit ne le voit pas à `/`.)
- Crawl : 4 pages, page la plus lourde `/pho-bo/raw-skills/carte/` à environ 811 KB (images 756 KB, 41 polices).

## Remarques de procédure

- Premier essai de capture : le serveur n'était pas démarré (le hook de sobriété a refusé le `curl` non enveloppé, la commande entière n'a pas tourné). Capture relancée après démarrage du serveur : pages OK.
- La capture dépasse 120 s : elle a été passée en arrière-plan et attendue.
