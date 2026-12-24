# QA build : entreprise-generale-d11-carnet-de-chantier

Source : `gabarits/entreprise-generale-d11-carnet-de-chantier/`. Build : OK (11 pages, `dist/gabarits/entreprise-generale-d11-carnet-de-chantier/`, journal `.logs/entreprise-generale-d11-carnet-de-chantier-build-build.log`).
Serveur local : `dist` sur port 4520, arrêté après les mesures.

## Captures et planches

Dossier des captures : `.shots-entreprise-generale-d11-carnet-de-chantier-build/`
Le crawl a trouvé 10 pages ; `shoot.mjs` en a capturé 3 (`home`, `gabarits-item`, `404`). Les 7 autres pages du crawl n'ont pas de dossier de capture.

| Page | Dossier | Planche |
|---|---|---|
| home (`/`) | `.shots-entreprise-generale-d11-carnet-de-chantier-build/home/` | `.shots-entreprise-generale-d11-carnet-de-chantier-build/home/planche.png` (1920 x 5280, 19 images) |
| gabarits-item (`/albums/`) | `.shots-entreprise-generale-d11-carnet-de-chantier-build/gabarits-item/` | `.shots-entreprise-generale-d11-carnet-de-chantier-build/gabarits-item/planche.png` (1920 x 5280, 19 images) |
| 404 (`/__shoot-missing-page-*`) | `.shots-entreprise-generale-d11-carnet-de-chantier-build/404/` | `.shots-entreprise-generale-d11-carnet-de-chantier-build/404/planche.png` (1920 x 5280, 19 images) |

Remarque : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré »). Les planches ont donc été produites avec la largeur par défaut (1920 px).

## Chiffres par page (report.json)

| Mesure | home | gabarits-item (albums) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 : `color-contrast`, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, requis 4,5:1) |
| LCP desktop | 184 ms (img) | 196 ms (img) | 64 ms (p) |
| LCP mobile (throttled) | 1428 ms (img) | 2192 ms (img) | 248 ms (p) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,179 | 0,259 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Cibles tactiles trop petites | 0 | 0 | 1 (desktop : « la page d'accueil » 128x20) |
| Texte caché réduit | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 3 | 2 | 0 (2 cibles testées, 2 sans réaction) |
| FPS défilement desktop / mobile | 59 / 53 | 60 / 48 | 61 / 61 |
| Mouvement réduit : texte caché / animé | 0 / non | 0 / non | 0 / non |

Titres h1 : home « Entreprise Depasse » ; albums « Albums » ; 404 « Page introuvable ».

## Audit (audit.mjs)

Résultat : 0 FAIL, 4 WARN. Pages crawlées : 10. Page la plus lourde : `/albums/abords/` (~1878 KB, 127 polices, 1737 images).

- WARN `/albums/` : meta description de 43 caractères (cible 50 à 160).
- WARN `/le-patron/` : le niveau de titre passe de h1 à h3.
- WARN site : pas de `robots.txt`.
- WARN site : pas de sitemap détecté par l'audit (le build a pourtant généré `sitemap-index.xml`).

## Chiffres audit de contraste (needs review)

- home : 4 contrastes à vérifier manuellement.
- albums : 3 contrastes à vérifier manuellement.
- 404 : non indiqué dans le journal.
