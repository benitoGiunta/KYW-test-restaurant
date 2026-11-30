# QA build : pizzeria-de-boninne / portfolio

Faits uniquement (captures, report.json, audit). Serveur local : `dist/` servi sur 127.0.0.1:4501, arrêté après usage.

## Build

- `scripts/build-site.mjs sites/pizzeria-de-boninne-portfolio` : exit 0, 7 pages construites (404, carte, emporter, histoire, index, reservation, terrasse), sortie `dist/pizzeria-de-boninne/portfolio/`.

## Captures

Shoot (`--crawl --nav`) : 3 dossiers de page produits (le crawl de l'audit en voit 6).

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/pizzeria-de-boninne/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-portfolio-build/home/planche.png` |
| fiche item (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-portfolio-build/pizzeria-de-boninne-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-portfolio-build/pizzeria-de-boninne-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-portfolio-build/404/planche.png` |

Planches : 19 images chacune (1920 x 5280 px). Les options `--colonnes` et `--largeur` de `planche.py` ne sont pas prises en compte (le script les lit comme des fichiers et affiche « ignoré »), la mise en page est celle par défaut.

## Mesures report.json

| Indicateur | accueil | fiche item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| contrastNeedsReview | 27 | 17 | 0 |
| CLS desktop / mobile | 0.007 / 0.008 | 0.008 / 0 | 0 / 0 |
| LCP desktop (ms) | 112 (span) | 76 (h1) | 28 (p) |
| LCP mobile (ms) | 1120 (span) | 1092 (p.lead) | 224 (p) |
| loadMs desktop / mobile (ms) | 146 / 2777 | 88 / 2310 | 16 / 404 |
| settledMs desktop / mobile (ms) | null / null | 2325 / 4388 | 2165 / 2391 |
| FPS scroll desktop / mobile | 59 / 60 | 60 / 60 | 60 / 60 |
| Débordement horizontal | non | non | non |
| Éléments hors cadre (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : sans changement / couleur seule | 0 / 0 | 0 / 2 | 2 / 0 |
| Survol : éléments recouverts | 0 | 1 | 0 |
| Curseur suiveur | oui | oui | non |
| Mouvement réduit : texte caché / animé | 0 / non | 0 / non | 0 / non |

Détail utile :
- 404, violation color-contrast : lien « la page d'accueil » (128x20), 2 nœuds.
- Fiche item, survol couleur seule : « voir la page à emporter » (h-01) et « La Dolce Vita » (h-03).
- Fiche item, recouvert : lien « Aller au contenu ».
- 404, survol sans changement : « la page d'accueil » (h-01) et « Réalisé par » (h-02).

## Audit (audit.mjs, 6 pages crawlées)

- Résultat : **0 FAIL, 14 WARN**.
- Poids de la page la plus lourde : accueil, ~311 KB (html 7, JS 20 gz, CSS 7 gz, polices 69, images 209).
- WARN répétés sur les 6 pages : phrase « Horaires du jour Service du soir du mardi au samedi Route d'Hannut 242 » répétée 2 fois ; « 12:00 à 14:00, 18:00 à 22:00 » répétée 5 à 10 fois.
- WARN site : pas de `robots.txt`, pas de `sitemap`.

Notes du rapport : le FPS desktop tourne en headless logiciel (plancher, non mesure matérielle) ; les chiffres mobiles (4x CPU, 4G lente) sont les seuls significatifs pour le mobile.

## Piège relevé

- `scripts/planche.py` ne lit pas ses options `--colonnes` / `--largeur` (parsing par `zip` des arguments) : ces valeurs deviennent des fichiers « ignorés ».
