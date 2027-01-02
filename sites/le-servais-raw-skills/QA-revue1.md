# QA revue 1 — le-servais / raw-skills

Faits extraits des `report.json` (shoot.mjs) et de l'audit (audit.mjs). Aucune analyse de design.
Serveur : `dist/` sur 127.0.0.1:4504, build `scripts/build-site.mjs sites/le-servais-raw-skills` (exit 0, 5 pages).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-servais/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue1/home/planche.png` |
| Fiche `/le-servais/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue1/le-servais-item/` | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue1/le-servais-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue1/404/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue1/summary.json`.

## Chiffres par page

| Mesure | Accueil | Carte (`carte/`) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, sérieux, 2 nœuds) |
| Needs review axe (contraste) | 19 | 1 | 0 |
| LCP desktop (ms) | 152 | 108 | 44 |
| LCP mobile (ms, throttlé) | 1140 | 1044 | 280 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments en débordement (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés (texte caché reduced) | 0 | 0 | 0 |
| Éléments cachés (glHidden desktop) | aucun | aucun | aucun |
| Clavier : focus sans indicateur visible | aucun | aucun | aucun |
| Clavier : focus invisible | aucun | aucun | aucun |
| Clavier : focus bloqué | non | non | non |
| Clavier : lien d'évitement en premier | false | false | false |
| Cibles tactiles petites (desktop) | 5 listées (ex. téléphone 93x23, e-mail 125x23) | listées (mêmes liens du pied/en-tête) | 1 (« la page d'accueil » 128x20) |

Détail axe 404 : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 4
  1. `/le-servais/raw-skills/` — phrase répétée 2x : « 7 jours sur 7 dès 9 h, jusqu'à 1 h (vendredi et samedi jusqu'à 2 h). »
  2. `/le-servais/raw-skills/infos/` — même phrase répétée 2x.
  3. `site` — pas de robots.txt.
  4. `site` — pas de sitemap.
- Pages crawlées : 4. Page la plus lourde : `/le-servais/raw-skills/`, environ 470 KB (5 HTML, 1 JS gz, 6 CSS gz, 33 polices, 426 images).

## Notes

- Le PID noté dans `.logs/serve-raw-skills.pid` (16347) ne correspondait plus au processus ; le serveur réel était le PID 12056 (`node .claude/skills/awwwards/scripts/serve.mjs dist --port 4504`), arrêté par `kill` ; le port ne répond plus.
- Le FPS desktop est mesuré en headless sur GPU logiciel (note du rapport) : à traiter comme un plancher.
- Journaux : `.logs/le-servais-raw-skills-revue1-{build,shoot,audit,planche-*}.log`.
