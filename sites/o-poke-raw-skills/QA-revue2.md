# QA revue 2 : o-poke / raw-skills (faits)

Build : `sites/o-poke-raw-skills` → `dist/o-poke/raw-skills/` (exit 0, 5 pages).
Serveur local : `dist` sur 127.0.0.1:4504 (arrêté après captures). Journaux : `.logs/o-poke-raw-skills-revue2-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/o-poke/raw-skills/` | `.shots-o-poke-raw-skills-revue2/home/` (41 fichiers) | `.shots-o-poke-raw-skills-revue2/home/planche.png` |
| Carte `/o-poke/raw-skills/carte/` | `.shots-o-poke-raw-skills-revue2/o-poke-item/` (41 fichiers) | `.shots-o-poke-raw-skills-revue2/o-poke-item/planche.png` |
| 404 (sonde `__shoot-missing-page`) | `.shots-o-poke-raw-skills-revue2/404/` (29 fichiers) | `.shots-o-poke-raw-skills-revue2/404/planche.png` |

Index des captures : `.shots-o-poke-raw-skills-revue2/summary.json`.
Pages non capturées par `shoot.mjs --crawl` : `/esprit/` et `/infos/` (présentes dans l'audit, pas dans les captures).
Planches : les options `--colonnes 4 --largeur 480` ont été ignorées par `scripts/planche.py` (message « ignoré »), les planches sont donc en 1920 px de large, 19 vignettes chacune.

## Chiffres (report.json)

| Indicateur | Accueil desktop | Accueil mobile (throttle) | Carte desktop | Carte mobile (throttle) | 404 desktop | 404 mobile |
|---|---|---|---|---|---|---|
| Erreurs console | 0 | 0 | 0 | 0 | 0 | 0 |
| Requêtes en échec | 0 | - | 0 | - | 0 | - |
| Violations axe | 0 (12 contrast à vérifier) | - | 0 | - | 1 (color-contrast, gravité serious) | - |
| CLS | 0 | 0 | 0 | 0 | 0 | 0 |
| LCP (ms) | 72 (section.scene) | 1136 (img) | 60 (h1#titre) | 1160 (img) | 40 (p) | 248 (p) |
| Débordement horizontal | non | non | non | non | non | non |
| Hauteur de page (px) | 3580 | 4429 | 3521 | 5376 | 900 | 844 |
| Cibles tactiles petites | 0 | 0 | 0 | 0 | 1 (« la page d'accueil » 128x20) | 1 (idem) |
| Éléments cachés (GL) | 0 | - | 0 | - | 0 | - |
| Clavier : focus sans contour visible | aucun | - | aucun | - | aucun | - |
| Clavier : focus invisible / bloqué | aucun / non | - | aucun / non | - | aucun / non | - |
| Lien d'évitement en premier | non | - | non | - | non | - |

Détail des violations axe (404) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (minimum 4,5:1).
Défilement (FPS desktop) : 60 sur les trois pages ; pire trame 17 ms.
Mobile : largeur de défilement saine, aucune animation d'inactivité (`idleMotion` false).

Ordre clavier, accueil : lien d'évitement, accueil, La carte, Les sauces, Infos, Commander (nouvel onglet), Toute la carte, Commander (nouvel onglet), Itinéraire, adresse, téléphone, Accueil.
Ordre clavier, carte : lien d'évitement, accueil, La carte, Les sauces, Infos, Commander, Poké bowl, Bento, Entrées, Accompagnements, Sauces, Boissons.
Ordre clavier, 404 : la page d'accueil, « Réalisé par », puis sortie du document.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**.

WARN :
1. `/o-poke/raw-skills/` : 2 tirets cadratins ou demi-cadratins dans le texte visible
2. `/o-poke/raw-skills/carte/` : 2 tirets (idem)
3. `/o-poke/raw-skills/esprit/` : 2 tirets (idem)
4. `/o-poke/raw-skills/infos/` : 12 tirets (idem)
5. site : pas de `robots.txt`
6. site : pas de `sitemap`

Note : `sitemap-index.xml` est bien créé par le build (`sites/o-poke-raw-skills/dist`) ; le WARN porte sur la racine du site servi.
