# QA build : philfa / raw-skills (passe build, phase test)

Build : `scripts/build-site.mjs sites/philfa-raw-skills` OK (exit 0), 5 pages, sortie `dist/philfa/raw-skills/`.
Serveur local : `serve.mjs dist --port 4504`, arrêté après contrôle.
Captures : `/home/user/KYW-test-restaurant/.shots-philfa-raw-skills-build/` (`summary.json` à la racine).

## Captures par page

Shoot : 3 dossiers (home, philfa-item, 404). Audit : 4 pages explorées (accueil, carte, maison, infos).
Les dossiers `carte`, `maison` et `infos` ne sont pas dans les captures (non prises par `shoot.mjs --crawl`).

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/philfa/raw-skills/`) | `.shots-philfa-raw-skills-build/home/` | `.shots-philfa-raw-skills-build/home/planche.png` |
| fiche `philfa-item` (`/philfa/raw-skills/carte/`) | `.shots-philfa-raw-skills-build/philfa-item/` | `.shots-philfa-raw-skills-build/philfa-item/planche.png` |
| 404 | `.shots-philfa-raw-skills-build/404/` | `.shots-philfa-raw-skills-build/404/planche.png` |

Les planches ont été générées avec `planche.py` (19 images chacune, 1920 px de large). Le script affiche trois lignes « ignoré » (`4`, `480`) parce que le glob des options est passé en fichiers ; sans effet sur la sortie.

## Chiffres par page (report.json, summary.json)

| Mesure | home | philfa-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Axe : serious | 0 | 0 | 1 |
| Axe : contrastNeedsReview | 14 | 6 | 0 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile (throttled) | 0 | 0 | 0 |
| LCP desktop (ms) | 100 (img) | 72 (img) | 28 (p) |
| LCP mobile (ms) | 1268 (img) | 1124 (img) | 224 (p) |
| FPS scroll desktop / mobile | 60 / 61 | 60 / 60 | 61 / 61 |
| Settled hero (ms) | 2648 | 2257 | 2145 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles petites (desktop) | 8 | 8 | 1 |
| Cibles petites (mobile) | 8 | 8 | 1 |
| Texte caché réduit | 0 | 0 | 0 |
| Mouvement réduit actif | non | non | non |
| Mouvement au repos | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol sans changement | 0 | 0 | 2 (`a « la page d'accueil »`, `a « Réalisé par »`) |
| Contraste seul (colorOnly) | 1 | 0 | 0 |

Détail 404 (axe color-contrast) : `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) et un `span` de même couleur. Titre de page : « Page introuvable · KYW ».

Détail home : une cible de moins de 24 px dans le pied (`081 22 61 11`, 98×19), et d'autres liens de 19 px de haut (Instagram, Facebook, navigation).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**.

- WARN `/philfa/raw-skills/` : 2 tirets em/en dans le texte visible.
- WARN `/philfa/raw-skills/carte/` : 8 tirets em/en dans le texte visible.
- WARN `/philfa/raw-skills/maison/` : 2 tirets em/en dans le texte visible.
- WARN `/philfa/raw-skills/infos/` : 2 tirets em/en dans le texte visible.
- WARN `/philfa/raw-skills/infos/` : phrase répétée 2 fois, « Fermé le dimanche et le lundi. »
- WARN site : pas de `robots.txt`.
- WARN site : pas de sitemap.

Page la plus lourde : `/philfa/raw-skills/maison/`, environ 1182 Ko (HTML 5, JS 1 gz, CSS 6 gz, polices 41, images 1130).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit.
