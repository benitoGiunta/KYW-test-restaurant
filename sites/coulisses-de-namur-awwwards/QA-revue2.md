# QA revue 2 — coulisses-de-namur / awwwards

Phase : test · Passe : revue2 · Serveur local : `dist/` sur port 4502, base `/coulisses-de-namur/awwwards/`.
Faits seulement (mesures des report.json et de l'audit), sans analyse de design.

## Build

- `scripts/q.sh … build-site.mjs sites/coulisses-de-namur-awwwards` : exit 0, 5 pages construites en 1,57 s.
- Journal : `.logs/coulisses-de-namur-awwwards-revue2-build.log`

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/coulisses-de-namur/awwwards/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue2/home/planche.png` |
| Carte `/coulisses-de-namur/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue2/coulisses-de-namur-item/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue2/coulisses-de-namur-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue2/404/planche.png` |

Chaque planche : 19 images, 4 colonnes, largeur 480 px (1920 × 5280). Le résumé de capture est `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue2/summary.json`.
Note : le shoot annonce « 3 pages shot » ; l'audit annonce « 4 pages crawled ».

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 128 | 116 | 60 |
| LCP mobile, throttled (ms) | 2476 (`p`) | 928 (`span.nom`) | 228 (`p`) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0,001 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Axe : violations | 0 | 0 | 1 règle (`color-contrast`, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 16 | 13 | 0 |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : `skipLinkFirst` (champ du rapport) | false | false | false |
| Hover : cibles couvertes | 0 | 1 (« 081 83 43 83 ») | 0 |
| Hover : sans changement | 0 | 1 (« La carte », h-04) | 2 (« la page d'accueil », « Réalisé par ») |
| Hover : curseur suiveur | non | non | non |
| Mouvement réduit (`moving`) | false | false | false |
| Défilement FPS desktop (headless, plancher) | 60 (pire frame 17 ms) | 60 (17 ms) | 61 (17 ms) |
| Hauteur page desktop / mobile (px) | 6307 / 4660 | 4959 / 3860 | 900 / 844 |
| Titre `<title>` | « Les Coulisses \| Cuisine française de saison à Floreffe » | « La carte \| Les Coulisses » | « Page introuvable · KYW » |

Détail des violations axe (404) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).
Mouvement idle : présent sur l'accueil (`idleMotion` true, à 35 %), absent sur la carte et le 404.
Carte, cible couverte : « 081 83 43 83 ». Libellé de l'accueil sans changement au survol de « La carte ».

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap
- 4 pages crawlées ; page la plus lourde `/coulisses-de-namur/awwwards/` ~333 KB (html 4, JS 61 gz, CSS 5 gz, fonts 114, images 149).
- Journal : `.logs/coulisses-de-namur-awwwards-revue2-audit.log`

## Journaux

- Capture : `.logs/coulisses-de-namur-awwwards-revue2-shoot.log`
- Serveur : `.logs/serve-awwwards.log` (arrêté, PID 1952)
