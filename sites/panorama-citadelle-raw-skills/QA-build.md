# QA build — panorama-citadelle / raw-skills

Phase : test · Passe : build · Rôle : captures (Haiku). Faits uniquement, pas d'analyse de design.
Build : `scripts/build-site.mjs sites/panorama-citadelle-raw-skills` → exit 0, `dist/panorama-citadelle/raw-skills/` (5 pages).
Serveur local : `dist` sur 127.0.0.1:4504, arrêté après les captures.

## Captures

Dossier : `/home/user/KYW-test-restaurant/.shots-panorama-citadelle-raw-skills-build/`

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| home | `/panorama-citadelle/raw-skills/` | `.shots-panorama-citadelle-raw-skills-build/home/` | `.shots-panorama-citadelle-raw-skills-build/home/planche.png` |
| carte | `/panorama-citadelle/raw-skills/carte/` | `.shots-panorama-citadelle-raw-skills-build/panorama-citadelle-item/` | `.shots-panorama-citadelle-raw-skills-build/panorama-citadelle-item/planche.png` |
| 404 | `/__shoot-missing-page-…` | `.shots-panorama-citadelle-raw-skills-build/404/` | `.shots-panorama-citadelle-raw-skills-build/404/planche.png` |

Note : `shoot.mjs --crawl` a capturé 3 pages. L'audit a crawlé 4 pages (dont `/infos/` et `/lieu/`), qui n'ont pas de dossier de captures. Les planches ont été produites avec `planche.py` ; ses options `--colonnes 4 --largeur 480` n'ont pas été prises en compte (message « ignoré »), les planches font 1920 px de large, 19 images chacune.

## Chiffres (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contrôles axe « à vérifier » (contrast) | 33 | 163 | 0 |
| CLS desktop | 0 | (non relevé) | 0 |
| LCP desktop (ms) | 100 (img) | 64 (img) | 44 (p) |
| LCP mobile (ms) | 872 (a.entete__marque) | 880 (img) | 232 (p) |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 1 | 1 | 1 |
| Texte masqué réduit | 0 | 0 | 0 |
| Focus sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 0 | 0 | 2 |
| FPS desktop / mobile | 60 / 61 | 60 / 60 | 60 / 61 |
| Lien d'évitement en premier | non | non | non |
| Mouvement en mode réduit | non | non | non |
| Mouvement au repos | non | non | non |
| Stabilisation du héros (ms) | 2714 | 2340 | 2135 |

Clavier, home : 1er arrêt « Aller au contenu », puis marque, Accueil, La carte, Le lieu, Infos, Réserver, etc. Pas de piège de focus.
Clavier, 404 : arrêts « la page d'accueil », « Réalisé par », puis sortie du document (focus quitte la page), pas de blocage.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 8 WARN**. Aucune ligne FAIL.

Les 8 WARN :
1. `/panorama-citadelle/raw-skills/` — phrase répétée 2× : « Ouvert tous les jours, petit-déjeuner de 8 h à 10 h 30. »
2. `/panorama-citadelle/raw-skills/infos/` — même phrase répétée 2×.
3. site — pas de `robots.txt`.
4. site — pas de sitemap (au moment de l'audit ; `sitemap-index.xml` est pourtant généré dans `dist/`).
5. `/panorama-citadelle/raw-skills/` — image 672 Ko `03-terrasse-platanes` (compression AVIF/WebP possible).
6. `/panorama-citadelle/raw-skills/lieu/` — image 524 Ko `05-terrasse-pergola`.
7. `/panorama-citadelle/raw-skills/lieu/` — image 552 Ko `08-vue-aerienne`.
8. `/panorama-citadelle/raw-skills/infos/` — image 710 Ko `07-facade-pavillon`.

Audit : 4 pages crawlées, page la plus lourde `/lieu/` (~1777 Ko ; 1 Ko JS gz ; 5 Ko CSS gz ; fonts 36 ; images 1729 Ko).

## Journaux

- `.logs/panorama-citadelle-raw-skills-build-build.log`
- `.logs/panorama-citadelle-raw-skills-build-shoot.log`
- `.logs/panorama-citadelle-raw-skills-build-audit.log`
- `.logs/serve-raw-skills.log`
