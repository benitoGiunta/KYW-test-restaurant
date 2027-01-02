# QA revue 2 : grains-de-folie / raw-skills

Faits extraits des report.json et de l'audit. Aucun fichier source modifié, aucun commit.

## Build

- `scripts/build-site.mjs sites/grains-de-folie-raw-skills` : exit 0, 6 pages construites (journal `.logs/grains-de-folie-raw-skills-revue2-build.log`).
- Serveur statique `dist` sur le port 4504 : démarré, HTTP 200 sur `/grains-de-folie/raw-skills/`, arrêté ensuite.

## Captures et planches

Dossiers de captures (`d-*` desktop, `m-*` mobile, `report.json` par dossier) et planches :

| Page | Dossier | Planche |
|---|---|---|
| Accueil `/grains-de-folie/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue2/home/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue2/home/planche.png` |
| Formules `/grains-de-folie/raw-skills/formules/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue2/grains-de-folie-item/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue2/grains-de-folie-item/planche.png` |
| Page 404 (URL inexistante, atteinte par le crawl) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue2/404/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue2/404/planche.png` |

Planches : 1920 x 5280 px, 19 images, 4 colonnes de 480 px. Le script `scripts/planche.py` affiche trois lignes « ignoré » (valeurs `4` et `480` des options `--colonnes` et `--largeur` lues comme fichiers). Les options sont tout de même appliquées (largeur 1920 = 4 x 480).

Le crawl a trouvé 5 pages ; le build en compte 6. Le shoot a signalé « 3 pages shot » dans son journal.

## Chiffres par page

Source : `report.json` de chaque dossier. Les temps sont en ms.

| Mesure | Accueil | Formules | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 92 (img) | 76 (img) | 44 (p) |
| LCP mobile (ms, élément) | 944 (img) | 1808 (img) | 236 (p) |
| Chargement desktop / mobile (ms) | 56 / 886 | 34 / 2071 | 27 / 418 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 2 / 2 | 2 / 2 | 1 / 1 |
| Clavier : focus invisible / sans focus visible / lien d'évitement en premier / blocage | non / aucun / non / non | non / aucun / non / non | non / aucun / non / non |
| Mobile throttled | oui | oui | oui |

Détails utiles :
- Accueil : cibles trop petites, `+32 490 11 25 52` (130 x 20 px) et `info@grains-de-folie.be` (181 x 20 px en desktop).
- Page 404 : contraste, 0 nœud `contrastNeedsReview` sur les trois pages.
- Les h1 sont présents et conformes aux pages : « Traiteur d'événements à Namur », « Cinq façons de recevoir », « Page introuvable ».

## Audit (`audit.mjs`)

- Lignes FAIL : aucune. Total : 0 FAIL.
- WARN : 2 (`no robots.txt`, `no sitemap`).
- Pages crawlées : 5. Page la plus lourde : `/grains-de-folie/raw-skills/formules/`, environ 839 KB (HTML 5, JS 1 gz, CSS 5 gz, polices 35, images 793).
- Journal : `.logs/grains-de-folie-raw-skills-revue2-audit.log`.
