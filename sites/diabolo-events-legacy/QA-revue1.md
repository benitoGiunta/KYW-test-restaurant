# QA revue 1 : diabolo-events / legacy (faits)

Build : `scripts/q.sh diabolo-events-legacy-revue1-build` : exit 0, 3 pages, `dist/diabolo-events/legacy/`.
Serveur local : port 4503, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav`, 3 pages (home, entreprises, 404). Pas de page de détail (`diabolo-events-item` = `/entreprises/`).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/diabolo-events/legacy/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue1/home/planche.png` |
| diabolo-events-item (`/diabolo-events/legacy/entreprises/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue1/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue1/diabolo-events-item/planche.png` |
| 404 (page inconnue) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-legacy-revue1/404/planche.png` |

Remarque planche : `planche.py` a affiché « ignoré 4 » et « ignoré 480 » (les valeurs des options sont lues comme fichiers) ; les planches sont produites, 1920 px de large (4 colonnes de 480 px).

## Chiffres (report.json)

| Mesure | home | entreprises | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, 2 nœuds) |
| contrastNeedsReview | 0 | 0 | 0 |
| CLS desktop | 0,161 | 0,001 | 0 |
| LCP desktop (ms, élément) | 492 (img) | 380 (img) | 28 (p) |
| CLS mobile | 0,331 | 0,331 | 0 |
| LCP mobile (ms, élément) | 988 (img) | 1700 (img) | 208 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 1 / 0 | 3 / 0 | 1 / 1 |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop (worst frame ms) | 60 (17) | 60 (17) | 60 (17) |
| FPS scroll mobile (worst frame ms) | 60 (17) | 60 (17) | 61 (17) |
| Chargement load desktop / mobile (ms) | 758 / 1536 | 669 / 1684 | 16 / 398 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier / bloqué | oui / non | oui / non | non / non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : cibles sans changement / couleur seule | 2 / 5 | 3 / 4 | 2 / 0 |
| Mouvement en réduit (bouge / texte caché) | non / 0 | non / 0 | non / 0 |

Clavier : sur la page 404, le lien d'évitement n'est pas le premier arrêt (`skipLinkFirst` = false). Sur home et entreprises, il l'est.

Violation axe détaillée, 404 : `color-contrast`, impact serious, 2 nœuds (non détaillés ici).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 8 WARN**.

- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
  (Note : `sitemap-index.xml` est créé par le build dans `sites/diabolo-events-legacy/dist` ; l'audit ne le trouve pas sous le serveur de test.)
- WARN `/diabolo-events/legacy/` : 3 polices en `.ttf` (7cHpv4kjgoGqM7EPCw.ttf, 7cHqv4kjgoGqM7E3_-gc4A.ttf, HTxwL3I-JCGChYJ8VI-L6OO_au7B47b1_3E.ttf), « use woff2 ».
- WARN `/diabolo-events/legacy/entreprises/` : les mêmes 3 polices `.ttf`.

Poids : page la plus lourde `/diabolo-events/legacy/`, ~577 KB ; html 7, JS 1 (gz), CSS 6 (gz), polices 246, images 317 (unité telle qu'affichée par l'audit).
