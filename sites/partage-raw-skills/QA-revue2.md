# QA revue 2 — partage / raw-skills

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.

Serveur local : `dist/` servi sur `http://127.0.0.1:4504/partage/raw-skills/` (arrêté après la passe).
Build : `scripts/build-site.mjs sites/partage-raw-skills` exit 0, 5 pages construites.

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/partage/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue2/home/planche.png` |
| Carte (item) | `/partage/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue2/partage-item/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue2/partage-item/planche.png` |
| Page 404 (`__shoot-missing-page-…`) | — | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue2/404/planche.png` |

Captures : 13 bureau (`d-*.png`) et 6 mobile (`m-*.png`) par dossier. Résumé : `.shots-partage-raw-skills-revue2/summary.json`.
Planches : générées, 1920 × 5280 px, 19 images chacune. `planche.py` ignore les options `--colonnes` et `--largeur` (elles sont lues comme fichiers) ; la mise en page est celle par défaut.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, sérieux) |
| Contraste « à vérifier » (axe) | 24 | 23 | 0 |
| LCP bureau (ms) | 76 | 76 | 52 |
| LCP mobile (ms) | 864 | 1584 | 248 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS défilement bureau (pire trame) | 61 (17 ms) | 60 (17 ms) | 60 (17 ms) |
| FPS défilement mobile (pire trame) | 61 (17 ms) | 61 (17 ms) | 61 (17 ms) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles petites (mobile) | 0 | 0 | 1 |
| Éléments cachés signalés | voir `report.json` | voir `report.json` | voir `report.json` |
| Tabulations (clavier) | 12 arrêts, pas de piège | 12 arrêts, pas de piège | 3 arrêts, pas de piège |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Mouvement réduit : écran encore animé | non | non | non |

Notes : le FPS bureau tourne en rendu logiciel headless (plancher, pas une mesure matérielle). Le mobile est à 4× de ralentissement CPU, connexion 4G lente.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 4
  - `/partage/raw-skills/` : phrase répétée 2× « L’expérience se vit dans le partage. »
  - `/partage/raw-skills/infos/` : phrase répétée 2× « Fermé le dimanche, le lundi et le mardi midi. »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Résumé de l'audit : 4 pages explorées (le crawl en annonce 4) ; les captures n'en ont produit que 3 (accueil, carte, 404). La page `/infos/` n'a pas de dossier de captures.
- Page la plus lourde : `/partage/raw-skills/carte/`, environ 450 Ko (fontes 38, images 397).

## Points à relever

- Page 404 : une violation axe `color-contrast` (sérieux).
- Lien d'évitement absent en premier arrêt clavier sur les trois pages.
- Page `/infos/` explorée par l'audit mais non capturée par `shoot.mjs`.
- `robots.txt` et `sitemap` absents de l'audit.
