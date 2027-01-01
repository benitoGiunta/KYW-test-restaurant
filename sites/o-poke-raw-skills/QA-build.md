# QA build : o-poke / raw-skills (phase test)

Build : `scripts/q.sh o-poke-raw-skills-build-build node scripts/build-site.mjs sites/o-poke-raw-skills` : exit 0, 5 pages, sortie dans `dist/o-poke/raw-skills/`.
Serveur local : port 4504, arrêté après captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/o-poke/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-build/home/planche.png` |
| Carte `/o-poke/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-build/o-poke-item/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-build/o-poke-item/planche.png` |
| 404 (page inexistante, volontaire) | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-build/404/planche.png` |

Résumé global des captures : `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-build/summary.json`.
Note : `scripts/planche.py` lit ses options de façon approximative (`--colonnes 4 --largeur 480` ont été pris pour des fichiers et ignorés, avertissements « ignoré 4 » et « ignoré 480» dans le journal). Les planches sont sorties en 1920 px de large, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Axe : contrast needs review | 11 | 3 | 0 |
| CLS desktop / mobile | 0 / 0 | 0,033 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 76 / 1112 | 56 / 1132 | 36 / 252 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px (desktop) | 5 | 8 | 1 |
| Texte caché à la réduction de mouvement | 0 | 0 | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement premier focus | non | non | non |
| FPS de défilement desktop / mobile | 61 / 61 | 60 / 60 | n.d. / 60 |
| Survol : cibles testées | 7 | 7 | 2 |
| Survol : sans changement | 0 | 0 | 2 |
| Survol : couleur seule | 3 | 3 | 0 |

Notes :
- Accueil, survol : 3 cibles ne changent que la couleur du soulignement ou de la couleur (`Toute la carte`, `Itinéraire`, `Marché Saint-Rémy`).
- Carte, survol : 3 cibles en couleur seule (`Le goût de chaque sauce`, `Marché Saint-Rémy`, `0493 99 85 99`).
- 404, survol : aucune réaction sur les 2 cibles (normal pour une page d'erreur).
- Accueil, cibles tactiles < 24 px : téléphone `0493 99 85 99` (102x16), `Accueil`, `La carte`, `Les sauces`, `Infos`.
- Accueil, mouvement idle : absent. Carte, CLS 0,033 en desktop.
- Page 404 : axe `color-contrast` sérieux sur 2 nœuds (détail dans `report.json` de ce dossier, clé `a11y.violations`).
- Accueil, parcours clavier : 12 arrêts, premier arrêt « Aller au contenu ».

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)

Journal : `/home/user/KYW-test-restaurant/.logs/o-poke-raw-skills-build-audit.log`.
Pages crawlées : 4 (`/`, `/carte/`, `/esprit/`, `/infos/`). Poids de la page la plus lourde : environ 327 Ko.

- FAIL : 0
- WARN : 6
  - `/o-poke/raw-skills/` : 2 tirets em/en dans le texte visible
  - `/o-poke/raw-skills/carte/` : 2 tirets em/en
  - `/o-poke/raw-skills/esprit/` : 2 tirets em/en
  - `/o-poke/raw-skills/infos/` : 12 tirets em/en
  - site : pas de `robots.txt`
  - site : pas de sitemap

Pages non capturées par `shoot.mjs` : `/esprit/` et `/infos/` (présentes dans le crawl de l'audit, absentes des dossiers de captures).
