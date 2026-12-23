# QA build : installation-electrique-d09

Gabarit : `gabarits/installation-electrique-d09/` (build via `scripts/build-site.mjs`, sortie `dist/gabarits/installation-electrique-d09/`).
Build : OK, 15 pages construites en 2,35 s (journal `.logs/installation-electrique-d09-build-build.log`). `build_ok` = true.
Serveur de test : `serve.mjs dist --port 4516` (PID 31726), arrêté après les captures.

## Captures et planches (shoot)

Le crawl de `shoot.mjs --crawl --nav` a produit 3 dossiers de page (sortie `.shots-installation-electrique-d09-build/`) :

| Dossier | URL | Captures | Planche |
|---|---|---|---|
| `home/` | `/gabarits/installation-electrique-d09/` | 19 PNG (d-*, m-*, h-*, k-*, r-*) + `report.json` | `.shots-installation-electrique-d09-build/home/planche.png` |
| `gabarits-item/` | `/gabarits/installation-electrique-d09/conformite/` | 27 PNG + `report.json` | `.shots-installation-electrique-d09-build/gabarits-item/planche.png` |
| `404/` | `/__shoot-missing-page-1798013641763` (sonde de page absente) | 19 PNG + `report.json` | `.shots-installation-electrique-d09-build/404/planche.png` |

Résumé global : `.shots-installation-electrique-d09-build/summary.json`.
Note : `scripts/planche.py` n'accepte pas `--colonnes` ni `--largeur` (ces options ont été lues comme des fichiers et ignorées, avec un message « ignoré »). Les planches ont été produites avec la mise en page par défaut (1920 px de large, 19 images chacune).

## Chiffres des report.json

| Mesure | home | gabarits-item (conformite) | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast` x2) |
| CLS desktop | 0,001 | 0 | 0 |
| CLS mobile | 0 | 0,001 | 0 |
| LCP desktop (ms) | 260 | 228 | 56 |
| LCP mobile (ms) | 1436 | 1064 | 340 |
| Débordement horizontal | non | non | non |
| Éléments hors écran (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (desktop et mobile : « la page d'accueil » 128x20) |
| Éléments GL cachés | 0 | 0 | 0 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Fps scroll desktop | 55 (pire trame 50 ms) | 60 (17 ms) | 60 (17 ms) |
| Fps scroll mobile | 57 (pire trame 50 ms) | 58 (83 ms) | 61 (17 ms) |
| Clavier : focus bloqué | non | non | non |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 1 | 2 |
| Mouvement en boucle inactif | non | non | non |

Détail des violations axe (404) : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (seuil 4,5:1).
Clavier (home) : arrêts sur « la page d'accueil » puis « Réalisé par », puis sortie de la page.

## Audit (audit.mjs, 14 pages crawlées)

Résultat : 0 FAIL, 7 WARN.

WARN :
1. `/gabarits/installation-electrique-d09/` : phrase répétée 2x, « À partir de 55 € HTVA ».
2. `/gabarits/installation-electrique-d09/conformite/` : le titre saute le h1 vers h3.
3. `/gabarits/installation-electrique-d09/zone/` : meta description de 186 caractères (cible 50-160).
4. `/gabarits/installation-electrique-d09/lots/tableau/` : meta description de 207 caractères (cible 50-160).
5. `/gabarits/installation-electrique-d09/lots/tableau/` : phrase répétée 2x, « À partir de 55 € HTVA ».
6. site : pas de robots.txt.
7. site : pas de sitemap (l'audit ne voit pas le sitemap-index.xml généré par le build, `gabarits/installation-electrique-d09/dist/sitemap-index.xml`).

Pages crawlées : 14. Page la plus lourde : `/gabarits/installation-electrique-d09/realisations/`, environ 2765 KB (images 2689 KB, 61 polices).

## Limites observées

- Le crawl de `shoot.mjs` n'a retenu que 3 pages (home, conformite, sonde 404), alors que l'audit en crawle 14. Les autres pages n'ont donc pas de captures ni de report.json.
- Les FPS desktop sont mesurés en headless sur GPU logiciel : valeurs plancher seulement.
- Aucun fichier source modifié.
