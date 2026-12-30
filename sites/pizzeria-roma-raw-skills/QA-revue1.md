# QA revue 1 : pizzeria-roma / raw-skills (faits)

Build : `sites/pizzeria-roma-raw-skills` → `dist/pizzeria-roma/raw-skills/` (exit 0, 5 pages, 49 assets).
Serveur local : `dist` sur http://127.0.0.1:4504/ (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-roma/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue1/home/planche.png` |
| Carte `/carte/` (pizzeria-roma-item) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue1/pizzeria-roma-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue1/pizzeria-roma-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue1/404/planche.png` |

Les pages `/maison/` et `/infos/` n'ont pas de dossier de captures (le shoot n'en a produit que 3) ; elles sont couvertes par l'audit seulement.

## Chiffres par page (report.json)

| Donnée | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave, 13 contraste à vérifier) | 0 (0 grave, 24 contraste à vérifier) | 1 règle, `color-contrast` ×2, grave |
| LCP desktop | 84 ms (img) | 908 ms (h1#titre-carte) | 36 ms (p) |
| LCP mobile | 1332 ms (img) | 916 ms (section.carte-ouverture) | 264 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 60 / 61 | 60 / 61 | 60 / 60 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop | 0 | 0 | 1 |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |
| Survol sans changement | 0 | 0 | 2 (liens du pied) |
| Mouvement en réduit | non | non | non |

Détail 404 : contraste `.kyw-footer__note` et un `span` à 4,36:1 (#6b787d sur #fbfaf8, seuil 4,5:1). Le focus clavier du 404 sort de la page après le lien « la page d'accueil » (`body: focus left the page`).

## Audit (audit.mjs, 4 pages crawlées : /, /carte/, /maison/, /infos/)

Résultat : **0 FAIL, 7 WARN**.

- WARN `/` : 4 tirets em/en dans le texte visible
- WARN `/carte/` : 4 tirets em/en dans le texte visible
- WARN `/maison/` : 4 tirets em/en dans le texte visible
- WARN `/infos/` : 15 tirets em/en dans le texte visible
- WARN `/infos/` : phrase répétée 2 fois, « Rue Général Michel 23, 5000 Namur »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

Journaux : `.logs/pizzeria-roma-raw-skills-revue1-build.log`, `.logs/pizzeria-roma-raw-skills-revue1-shoot.log`, `.logs/pizzeria-roma-raw-skills-revue1-audit.log`.

## Pièges rencontrés

- Premier lancement du serveur annulé par le hook de sobriété (curl hors q.sh) ; serveur relancé, PID 26270 (arrêté ensuite).
- `scripts/planche.py` lit les valeurs de `--colonnes 4 --largeur 480` comme images : 3 lignes « ignoré » par planche, planches produites quand même (1920 × 5280 px, 19 vignettes).
- Le shoot ne couvre que 3 dossiers (home, pizzeria-roma-item, 404) : `/maison/` et `/infos/` sans captures.
