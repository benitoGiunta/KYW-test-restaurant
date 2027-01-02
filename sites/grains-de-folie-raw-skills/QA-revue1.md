# QA revue 1 : grains-de-folie / raw-skills

Faits uniquement (captures, audit, build). Aucun fichier source modifié.

Build : `scripts/q.sh` exit 0, 6 pages construites (journal `.logs/grains-de-folie-raw-skills-revue1-build.log`).
Serveur : port 4504, arrêté après captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/grains-de-folie/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue1/home/planche.png` |
| formules (`/grains-de-folie/raw-skills/formules/`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue1/grains-de-folie-item/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue1/grains-de-folie-item/planche.png` |
| 404 (`/__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-raw-skills-revue1/404/planche.png` |

Note : shoot.mjs annonce « 3 pages shot » alors que l'audit crawle 5 pages.

## Chiffres par page (report.json)

| Indicateur | home | formules | 404 |
|---|---|---|---|
| Erreurs console | 0 | 1 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 19 | 15 | 0 |
| LCP desktop (ms) | 136 (img) | 84 (img) | 40 (p) |
| LCP mobile (ms) | 936 (img) | 1852 (img) | 236 (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement X desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles desktop / mobile | 2 / 2 | 2 / 2 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : skip link en premier | non | non | non |
| Clavier : focus bloqué (stuck) | non | non | non |

Détail utile :
- Erreur console formules (desktop) : `pageerror: Transition was aborted because of invalid state. ViewTransition opt-in disabled`.
- Petites cibles home : `+32 490 11 25 52` (130x20) et `info@grains-de-folie.be` (181x20).
- Navigation home : lien vers `/grains-de-folie/raw-skills/formules/`.

## Audit (audit.mjs)

- FAIL : aucun.
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap
- Pages crawlées : 5. Page la plus lourde : `/grains-de-folie/raw-skills/formules/`, ~839 KB (HTML 5, JS 1 gz, CSS 5 gz, polices 35, images 793).

Journal : `.logs/grains-de-folie-raw-skills-revue1-audit.log`.
