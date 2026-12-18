# QA revue 2 : diabolo-events, variante awwwards

Faits extraits des captures et des `report.json` (build local `dist/diabolo-events/awwwards/`, servi sur 127.0.0.1:4502). Aucune analyse de design.

## Captures par page

Dossier de captures et planche-contact (`planche.png`, 4 colonnes de 480 px, 19 images chacune) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/diabolo-events/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue2/home/planche.png` |
| Carte (`/diabolo-events/awwwards/carte/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue2/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue2/diabolo-events-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue2/404/planche.png` |

Le crawl de `shoot.mjs` a produit 3 pages (accueil, carte, 404). L'audit a parcouru 4 pages (`audit.mjs`) ; la quatrième n'a pas de dossier de captures.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 règle : `color-contrast` (2 nœuds, 4,36:1 au lieu de 4,5:1) |
| Axe « contrast needs review » | 12 | 14 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 116 | 424 | 32 |
| LCP mobile (ms, throttled) | 992 | 2000 | 212 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (`glHidden`) | aucun | aucun | aucun |
| Petites cibles desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier (`skipLinkFirst`) | non | non | non (le premier arrêt clavier de l'accueil et de la carte est « Aller au contenu ») |
| Focus bloqué | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Mouvement en réduction (texte caché / animé) | 0 / non | 0 / non | 0 / non |
| FPS défilement desktop (pire trame) | 60 (17 ms) | 60 | n.d. |

Réaction au survol (`hover`) : sur l'accueil, 7 cibles relevées, réaction `moves` ou `pixels` ; sur la carte, 7 cibles, dont « La carte » en `none` (aucune réaction mesurée).

## Audit (`audit.mjs`)

- 0 FAIL, 2 WARN :
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap`
- Poids de la page la plus lourde (`/diabolo-events/awwwards/`) : ~362 KB ; HTML 4, JS 60 (gz), CSS 5 (gz), polices 64, images 228.
