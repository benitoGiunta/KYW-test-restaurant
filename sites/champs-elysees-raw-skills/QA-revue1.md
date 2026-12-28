# QA revue 1 : champs-elysees / raw-skills

Build : `scripts/q.sh champs-elysees-raw-skills-revue1-build` exit 0 (sortie `dist/champs-elysees/raw-skills/`).
Serveur local : `dist/` sur http://127.0.0.1:4504/ (arrêté après les captures).
Captures : `.shots-champs-elysees-raw-skills-revue1/`, un dossier par page.

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /champs-elysees/raw-skills/ | `.shots-champs-elysees-raw-skills-revue1/home/` | `.shots-champs-elysees-raw-skills-revue1/home/planche.png` |
| Carte | /champs-elysees/raw-skills/carte/ | `.shots-champs-elysees-raw-skills-revue1/champs-elysees-item/` | `.shots-champs-elysees-raw-skills-revue1/champs-elysees-item/planche.png` |
| 404 (page inexistante) | /__shoot-missing-page-1798416728127 | `.shots-champs-elysees-raw-skills-revue1/404/` | `.shots-champs-elysees-raw-skills-revue1/404/planche.png` |

Note : `shoot.mjs --crawl` a enregistré 3 pages ; `audit.mjs` a parcouru 4 pages (il inclut aussi `/maison/` et `/infos/`, sans capture dans ce dossier).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) / élément | 96 / img | 44 / img | 36 / p |
| LCP mobile (ms) / élément | 932 / img | 1020 / img | 216 / p |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 7 / 7 | 7 / 7 | 1 / 1 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe sérieuses | 0 | 0 | 1 (color-contrast) |
| Contrastes à vérifier (axe) | 26 | 23 | 0 |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : tabs (stops) | 12 | 12 | 3 |
| Clavier : focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : lien d'évitement premier arrêt | non (flag false ; premier arrêt = « Aller au contenu ») | idem | non |
| Survol : cibles / sans changement / couleur seule | 7 / 0 / 1 | 7 / 1 / 1 | 2 / 2 / 0 |
| Survol : cibles couvertes | 0 | 0 | 0 |
| Réduction de mouvement : texte caché / mouvement | 0 / non | 0 / non | 0 / non |
| FPS scroll desktop (floor headless) / mobile | 61 / 60 | n.d. | n.d. |

Détail des violations axe (404) : `color-contrast`, 2 nœuds, `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Détail des cibles tactiles trop petites (accueil) : « TOUTE LA CARTE, 94 LIGNES → » 252×23 et « L’HISTOIRE DE LA MAISON → » 233×23 (liste complète dans `home/report.json`, clé `desktop.smallTargets`).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 6
  - tirets em/en dans le texte visible : `/` (2), `/carte/` (2), `/maison/` (2), `/infos/` (9)
  - `site` : pas de robots.txt
  - `site` : pas de sitemap

## Remarque d'outil

`scripts/planche.py` lit mal ses options : `--colonnes 4 --largeur 480` sont pris pour des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches sont sorties en 1920 px de large (4 colonnes à 480 px), donc le résultat est correct mais les avertissements apparaissent à chaque appel.
