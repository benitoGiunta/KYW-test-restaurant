# QA revue 3 — de-vous-a-nous / raw-skills

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.

## Build

- `scripts/q.sh de-vous-a-nous-raw-skills-revue3-build` : exit 0, 5 pages construites (journal `.logs/de-vous-a-nous-raw-skills-revue3-build.log`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/de-vous-a-nous/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-raw-skills-revue3/home/planche.png` |
| Carte `/de-vous-a-nous/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-raw-skills-revue3/de-vous-a-nous-item/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-raw-skills-revue3/de-vous-a-nous-item/planche.png` |
| Page absente (probe 404) | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-raw-skills-revue3/404/planche.png` |

Le shoot (`--crawl --nav`) a couvert 3 dossiers. L'audit a crawlé 4 pages, dont `/de-vous-a-nous/raw-skills/maison/` (~1108 KB, poids le plus lourd), qui n'a pas de dossier de captures.

## Chiffres par page (desktop et mobile)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : `color-contrast`, 2 nœuds) |
| Axe « contrast needs review » | 34 | 21 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 76 | 52 | 44 |
| LCP mobile (ms) | 920 | 948 | 248 |
| Élément LCP | img.photo (desktop et mobile) | img.photo (desktop et mobile) | p |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors offenders desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 3 / 3 | 7 / 7 | 1 / 1 |
| Texte caché (reduced) | 0 | 0 | 0 |
| Éléments recouverts (hover) | 0 | 0 | 0 |
| Hover sans changement | 0 | 1 | 2 |
| Hover changement couleur seule | 2 (`La maison et son chef`, `071 47 47 03`) | 2 (`071 47 47 03`, `Accueil`) | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non (focus sort de la page sur `body`) |
| Mouvement à l'idle | non | non | non |

Détail 404 : `color-contrast` sur `.kyw-footer__note` et un `span` (`#6b787d` sur `#fbfaf8`, 4.36:1, seuil 4.5:1).

## Audit (`audit.mjs`, 4 pages crawlées)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : « no robots.txt », « no sitemap ».
- Poids de la page la plus lourde (`/maison/`) : ~1108 KB ; HTML 5, JS 1 (gz), CSS 6 (gz), polices 52, images 1044.

## Journaux

- Build : `.logs/de-vous-a-nous-raw-skills-revue3-build.log`
- Captures : `.logs/de-vous-a-nous-raw-skills-revue3-shoot.log`
- Audit : `.logs/de-vous-a-nous-raw-skills-revue3-audit.log`

Serveur arrêté (PID 32624, port 4504).
