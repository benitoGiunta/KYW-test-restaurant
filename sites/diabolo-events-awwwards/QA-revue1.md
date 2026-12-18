# QA revue 1 — diabolo-events / awwwards (faits)

Build : `sites/diabolo-events-awwwards` → `dist/diabolo-events/awwwards/` (5 pages construites, sans erreur).
Serveur local : `dist` sur le port 4502 (arrêté après la capture).
Captures : `shoot.mjs --crawl --nav`. Audit : `audit.mjs` sur `http://127.0.0.1:4502/diabolo-events/awwwards/`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/diabolo-events/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue1/home/planche.png` |
| Carte (`/diabolo-events/awwwards/carte/`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue1/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue1/diabolo-events-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-revue1/404/planche.png` |

Le crawl de l'audit compte 4 pages ; la capture n'en a produit que 3 (voir « Écarts »).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| `contrastNeedsReview` | 12 | 14 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 52 | 404 | 44 |
| LCP mobile (ms, 4x CPU, 4G lent) | 1004 | 1968 | 220 |
| Débordement horizontal mobile | non | non | non |
| Petites cibles tactiles mobile | 0 | 0 | 1 |
| Éléments WebGL cachés mobile | 0 | 0 | 0 |
| Texte caché (reduced motion) | 0 | 0 | — |
| Focus clavier : sans focus visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Piège clavier | non | non | non (focus sort de la page après « Réalisé par ») |
| Lien d'évitement en premier | non | non | non |
| Scroll mobile FPS (worst frame) | 60 (17 ms) | 60 (17 ms) | — |

Détail axe 404 : `.kyw-footer__note` et `span` en `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Hauteur de page mobile : accueil 5034 px, carte 4815 px.

## Audit (audit.mjs)

- Lignes FAIL : aucune (0 FAIL).
- WARN (2) :
  - `site` : no robots.txt
  - `site` : no sitemap
- Crawl : 4 pages sur `/diabolo-events/awwwards/`. Page la plus lourde : ~362 KB (HTML 4, JS 60 gz, CSS 5 gz, polices 64, images 228).

## Écarts

- La capture a échoué à produire la 4e page du crawl (3 dossiers au lieu de 4).
- Les titres dans les rapports (`La Piste Mettet`) ne correspondent pas au nom du site dans le chemin (`diabolo-events`) ; fait relevé, non analysé.
- Le FPS desktop est mesuré en headless sur GPU logiciel (valeur plancher, selon les notes du rapport).
