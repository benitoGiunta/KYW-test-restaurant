# QA build : bergerie-lives / raw-skills

Faits seulement. Build, captures et audit produits le 2026-12-30 (serveur local `dist/` sur le port 4504).

## Build

- `scripts/build-site.mjs sites/bergerie-lives-raw-skills` : exit 0, 6 pages construites, `dist/bergerie-lives/raw-skills/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bergerie-lives/raw-skills/` | `.shots-bergerie-lives-raw-skills-build/home/` | `.shots-bergerie-lives-raw-skills-build/home/planche.png` |
| `/bergerie-lives/raw-skills/sejourner/` | `.shots-bergerie-lives-raw-skills-build/bergerie-lives-item/` | `.shots-bergerie-lives-raw-skills-build/bergerie-lives-item/planche.png` |
| Page 404 (URL inexistante, sondée par le script) | `.shots-bergerie-lives-raw-skills-build/404/` | `.shots-bergerie-lives-raw-skills-build/404/planche.png` |

Note : `scripts/planche.py` n'a pas reconnu les options `--colonnes 4 --largeur 480` (elles ont été prises pour des fichiers, « ignoré 4 », « ignoré 480 »). Les planches ont été générées avec les valeurs par défaut (1920 x 5280 px, 19 images par page).

## Chiffres (report.json)

| Mesure | Accueil | Séjourner | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 sérieuse ; 33 contrastes à revoir) | 0 (0 sérieuse ; 21 contrastes à revoir) | 1 (`color-contrast`, sérieuse) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop | 124 ms | 120 ms | 48 ms |
| LCP mobile (4x CPU, 4G lent) | 1308 ms | 1468 ms | 248 ms |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles tactiles desktop / mobile | 2 / 3 | 2 / 3 | 1 / 1 |
| FPS défilement desktop / mobile | 59 / 60 | 61 / 60 | 61 / 60 |
| Arrêts clavier (tab) | 12 | 12 | 3 |
| Éléments de texte cachés (reduced motion) | 1 | 1 | 0 |
| Cibles au survol | 7 | 7 | 2 |
| Titre h1 | « Maison d’hôtes et mariages à Lives-sur-Meuse » | « Dormir au domaine » | « Page introuvable » |

Remarques de mesure, reprises du rapport : FPS desktop mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile en ralentissement CPU x4 sur 4G lente.

## Audit (`audit.mjs`)

- 5 pages explorées depuis l'accueil ; poids de la page la plus lourde : environ 705 Ko (images 653 Ko, polices 43 Ko).
- FAIL : 0.
- WARN : 4 au total.
  - `/bergerie-lives/raw-skills/infos/` : phrase répétée 2 fois « Rue de Mosanville 100 5101 Lives-sur-Meuse (Namur) ».
  - `/bergerie-lives/raw-skills/infos/` : phrase répétée 2 fois « Accueil et visites sur demande, par téléphone ou par e-mail. »
  - site : pas de `robots.txt`.
  - site : pas de sitemap (au moment de l'audit ; le build a pourtant écrit `sitemap-index.xml` dans `sites/bergerie-lives-raw-skills/dist`).

## Points à signaler (faits)

- Le crawl a rencontré une page 404 ; la capture 404 provient d'une URL sondée volontairement (`/__shoot-missing-page-…`).
- Violation axe sérieuse unique : `color-contrast`, sur la page 404.
- Accueil et Séjourner : aucune violation axe, mais 33 et 21 contrastes marqués « à revoir ».
