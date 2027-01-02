# QA revue 2 — le-myconos / raw-skills

Faits extraits des report.json (shoot.mjs) et de l'audit (audit.mjs). Aucune analyse de design.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-myconos/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-le-myconos-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-raw-skills-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-myconos-raw-skills-revue2/le-myconos-item/` | `/home/user/KYW-test-restaurant/.shots-le-myconos-raw-skills-revue2/le-myconos-item/planche.png` |
| Page 404 (`__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-le-myconos-raw-skills-revue2/404/` | non générée |

Note : l'audit a crawlé 5 pages (dont `/maison/`, le plus lourd, ~297 KB), mais shoot.mjs n'a capturé que les 3 pages ci-dessus. `planche.py` a été lancé avec `--colonnes`/`--largeur` en syntaxe espace : les deux options ont été lues comme fichiers (avertissements « ignoré ») et la planche a été produite à 4 colonnes de 480 px (1920 px de large).

## Chiffres par page

| Mesure | Accueil (desktop / mobile) | Carte (desktop / mobile) | 404 (desktop / mobile) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious, 25 contrastNeedsReview) | 0 (0 serious, 71 contrastNeedsReview) | 1 règle `color-contrast` serious, 2 nœuds (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4.36:1 pour 4.5:1 requis) |
| CLS | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP (ms) | 108 / 948 (`img.nappe__img`) | 104 / 1016 (`img.nappe__img`) | 40 / 232 (`p`) |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments cachés (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 8 / 8 | 6 / 7 | 1 / 1 |
| Texte caché réduit (reduced) | 0 | — | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 1 (`input "INPUT"`) | 0 |
| Focus bloqué (stuck) | non | non | non |
| Lien d'évitement en premier | non (`Aller au contenu` présent, non premier arrêt) | non (idem) | non |
| Mouvement idle | non | — | — |
| Survol sans changement | 0 (liste `noHoverChange` vide sur l'accueil) | — | 2 (liens du pied de page) |

Sources : `desktop.vitals`, `mobile.vitals`, `desktop.overflowX`, `mobile.overflowX`, `*.offenders`, `*.smallTargets`, `keyboard.*`, `a11y.*`, `hover.*`, `reduced.*` de chaque `report.json`.

Mesures headless : les FPS desktop sont un plancher (GPU logiciel). Les chiffres mobile (throttling 4x CPU, slow 4G) sont ceux à retenir.

## Audit (audit.mjs)

- Pages crawlées : 5 (URL de base `http://127.0.0.1:4504/le-myconos/raw-skills/`).
- Page la plus lourde : `/le-myconos/raw-skills/maison/`, ~297 KB ; html 4, JS 1 (gz), CSS 6 (gz), fonts 38, images 248.
- Lignes FAIL : aucune (0 FAIL).
- WARN : 3.

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/le-myconos-raw-skills-revue2-build.log` (exit 0, 6 pages)
- Capture : `/home/user/KYW-test-restaurant/.logs/le-myconos-raw-skills-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/le-myconos-raw-skills-revue2-audit.log`
- Serveur arrêté (PID 6922).
