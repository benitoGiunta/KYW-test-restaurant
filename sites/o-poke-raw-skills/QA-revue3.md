# QA revue 3 — o-poke / raw-skills (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/o-poke-raw-skills` → exit 0, `dist/o-poke/raw-skills/`.
Serveur local : `serve.mjs dist --port 4504` (arrêté après la session).
Captures : `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue3/` (crawl `--crawl --nav`).
Pages shootées : 3 (home, carte, 404). L'audit a crawlé 4 URL dont `/esprit/` et `/infos/`, non capturées par shoot.mjs.

## Par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/o-poke/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue3/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue3/o-poke-item/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue3/o-poke-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue3/404/planche.png` |

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (desktop) | 0 | 0 | 1 serious : `color-contrast` (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Needs review contraste | 12 | 3 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 80 (section.scene) | 76 (h1#titre) | 32 (p) |
| LCP mobile (ms, 4G lent, CPU x4) | 1140 (img) | 1152 (img) | 228 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran ou cachés (GL) | 0 | 0 | 0 |
| Cibles tactiles < 24 px desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 : « la page d'accueil » 128×20 |
| FPS défilement desktop / mobile | 61 / 61 | 60 / 60 | 60 / 60 |
| Clavier : focus invisible / sans focus visible / blocage | aucun / aucun / non | aucun / aucun / non | aucun / aucun / non |
| Clavier : lien d'évitement en premier | non (flag) | non (flag) | non (flag) |

Notes : les FPS desktop tournent en headless sur GPU logiciel (plancher). Le 404 ne compte qu'un lien et deux éléments de focus ; son parcours clavier se termine par « focus left the page ».

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**.
- WARN `/o-poke/raw-skills/` : 2 tirets em/en dans le texte visible.
- WARN `/o-poke/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
- WARN `/o-poke/raw-skills/esprit/` : 2 tirets em/en dans le texte visible.
- WARN `/o-poke/raw-skills/infos/` : 12 tirets em/en dans le texte visible.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Note d'outillage : `scripts/planche.py` lit ses options de façon naïve ; `--colonnes 4` et `--largeur 480` sont pris pour des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites malgré tout (1920 px de large, 19 vignettes chacune).
