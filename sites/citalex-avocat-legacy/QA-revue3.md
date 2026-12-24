# QA revue 3 : citalex-avocat-legacy

Serveur local : `dist/` servi sur `http://127.0.0.1:4503/citalex-avocat/legacy/` (arrêté après les captures).
Build : `dist/citalex-avocat/legacy/`, 21 pages, exit 0.
Captures : `--crawl --nav`, 20 pages crawlées (audit), 3 dossiers de captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/citalex-avocat/legacy/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-revue3/home/planche.png` |
| Le cabinet `/citalex-avocat/legacy/citalex/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-revue3/citalex-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-revue3/citalex-avocat-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-revue3/404/planche.png` |

Résumé des captures : `/home/user/KYW-test-restaurant/.shots-citalex-avocat-legacy-revue3/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Le cabinet | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle, `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| CLS desktop | 0 | 0,001 | 0 |
| LCP desktop | 364 ms (img) | 320 ms (img) | 36 ms (p) |
| CLS mobile (throttled) | 0,035 | 0 | 0 |
| LCP mobile (throttled) | 908 ms (img) | 1052 ms (img) | 208 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (desktop / mobile) | `glHidden` vide ; `offenders` 0 / 0 | `offenders` 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : pas de focus visible / focus invisible / focus bloqué | 0 / 0 / non | 0 / 0 / non | pas de focus visible : 0 ; focus sorti de la page (body) |
| Clavier : arrêts de tabulation | 12 (dont « Aller au contenu » en premier) | 12 | 3 |
| Survol : 5 types de contrôles (colorOnly, covered, cursorFollower, noHoverChange, targets) | présents | présents | présents |
| Mouvement réduit : texte caché / mouvement | 0 / non | — | — |

Notes : FPS desktop mesuré en headless (plancher, non représentatif). Mobile : slowdown CPU 4x, réseau 4G lent.

Page la plus lourde (audit) : `/citalex-avocat/legacy/equipe-administrative/`, ~613 Ko, HTML 3, JS 1 (gz), CSS 5 (gz), polices 337, images 268.

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)

- FAIL : 0
- WARN : 147
- Log : `/home/user/KYW-test-restaurant/.logs/citalex-avocat-legacy-revue3-audit.log`
