# QA revue1 — derenne-associes / portfolio (avocat-v3)

Serveur : `dist/` sur http://127.0.0.1:5870/ (arrêté après capture). Build : `dist/derenne-associes/portfolio/`, 9 pages.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/derenne-associes/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue1/home/planche.png` |
| Item matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue1/derenne-associes-item/` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue1/derenne-associes-item/planche.png` |
| 404 du site (`404.html`) | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-derenne-associes-portfolio-revue1/404-site/planche.png` |

Note : la planche a été lancée avec `--colonnes 4 --largeur 480`, mais `planche.py` ne lit pas ces options (ignorées, « ignoré 4 », « ignoré 480 » dans le journal) ; les planches sont produites en 1920 px de large. Les planches de l'accueil et de l'item ne montrent aucune page d'erreur navigateur.

La 404 racine du crawl (`/__shoot-missing-page-…`) est ignorée, comme demandé.

## Chiffres (report.json)

| Mesure | Accueil | Item matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 0 |
| Contrôle couleur à revoir (axe needs-review) | 31 | 52 | n.d. |
| LCP desktop | 4488 ms (élément `span`) | 132 ms (`span`) | n.d. |
| LCP mobile | 1068 ms (`h1`) | 1068 ms (`a.rang`) | n.d. |
| CLS desktop / mobile | 0.001 / 0.001 | 0 / 0 | n.d. |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites | 0 | 0 | n.d. |
| Éléments cachés (texte réduit) | 0 | 0 | n.d. |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | n.d. |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | n.d. |

## Audit (audit.mjs)

Résultat : **0 FAIL, 21 WARN**.

WARN principaux :
- Phrases répétées : « Me Macha Vanhooland : Circulation routière » (4x sur l'accueil), plusieurs autres répétitions de 2x à 3x (accueil, `/matieres/`, `/avocats/`, `/honoraires/`).
- Tirets em/en dans le texte visible : 2 sur `/avocats/`, 2 sur `/honoraires/`, 2 sur `/publications/`.
- Site : pas de `robots.txt`, pas de `sitemap` (audit site).

## Contrôle métier (controle-metier.sh derenne-associes portfolio)

Aucune ligne ALERTE, « à juger » ni « montant sur ».

Lignes relevées :
- 8 pages ; liens `avocats.be/aide-juridique` et `/deontologie` en 200 ; code de déontologie lié sur 9 pages ; polices tierces : 0.
- 404 du site : `dist/derenne-associes/portfolio/404.html`.
- Mentions : protection des données présente.
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem` / `1.0625rem`).
- §9 : 13 occurrences de fragments de texte (sortie partielle du contrôle, non qualifiées ALERTE).

## Pages non capturées par le crawl

À capturer par l'agent suivant : `/avocats/`, `/contact/`, `/honoraires/`, `/mentions/`, `/publications/`, `/rendez-vous/`.
