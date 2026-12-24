# QA build : yves-printz / awwwards (passe build, avocat-v1)

Faits uniquement. Aucun fichier source modifié, aucun commit.

## Build
- `scripts/build-site.mjs sites/yves-printz-awwwards` : exit 0, 7 pages, sitemap créé dans `sites/yves-printz-awwwards/dist`.
- Journal : `.logs/yves-printz-awwwards-build-build.log`.

## Serveur local
- `serve.mjs dist --port 4502` lancé par cette passe : échec `EADDRINUSE` (port 4502 déjà occupé par un autre processus, PID 2733, non lancé par cette passe). Journal : `.logs/serve-awwwards.log`.
- Le PID 9187 noté au lancement est mort. Rien à arrêter par `kill` de cette passe. Le processus 2733 n'a pas été touché.

## Captures
Dossier : `.shots-yves-printz-awwwards-build/`

| Page | Dossier captures | Planche | Contenu |
|---|---|---|---|
| Accueil `/yves-printz/awwwards/` | `.shots-yves-printz-awwwards-build/home/` (40 fichiers, `report.json`) | `.shots-yves-printz-awwwards-build/home/planche.png` (1920×5280, 19 images) | 19 PNG + report |
| Matières `/yves-printz/awwwards/matieres/` | `.shots-yves-printz-awwwards-build/yves-printz-item/` (32 fichiers, pas de `report.json`) | `.shots-yves-printz-awwwards-build/yves-printz-item/planche.png` (1920×1272, 13 images) | captures seules |
| 404 | `.shots-yves-printz-awwwards-build/404/` | aucune (dossier vide) | aucune capture |

Remarque : `scripts/planche.py` ne reconnaît pas `--colonnes` ni `--largeur` (lus comme noms de fichiers, ignorés) ; les planches sont faites avec les valeurs par défaut. Journaux : `.logs/yves-printz-awwwards-build-planche-*.log`.

## Chiffres (accueil, `home/report.json`)

| Indicateur | Bureau | Mobile (throttle) |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| LCP | 52 ms (img) | 880 ms (img) |
| CLS | 0 | 0 |
| Débordement horizontal | non | non |
| Hauteur de page | 6161 px | 7923 px |
| Cibles tactiles petites | 2 (« Son parcours complet » 186×23, « Lire les conditions d'ho… » 263×23) | 2 (169×21, 238×21) |
| Éléments WebGL cachés | 0 | 0 |
| FPS défilement | 60 (pire trame 17 ms) | 60 (pire trame 17 ms) |

Accessibilité axe : 0 violation, 0 serious, 3 « contrastNeedsReview ».
Clavier : lien d'évitement absent en premier (`skipLinkFirst: false`), 0 focus invisible, 0 focus bloqué, 12 arrêts de tabulation relevés (le premier est « Aller au contenu »).
Titre : « Avocat à Namur | Cabinet d'avocat Yves Printz ». H1 : « Votre dossier ne change pas de mains. » Navigation vers `/matieres/` vérifiée.

Pages sans `report.json` : matières et 404 (le rapport de la page matières n'a pas été produit par le shoot).

## Audit (`audit.mjs http://127.0.0.1:4502/yves-printz/awwwards/`)
- Journal : `.logs/yves-printz-awwwards-build-audit.log`. Exit 1.
- Résultat final : **2 FAIL, 0 WARN**.
  - `FAIL /yves-printz/awwwards/` : « HTTP fetch failed for an internal link ».
  - `FAIL site` : « start page http://127.0.0.1:4502/yves-printz/awwwards/ did not load as HTML ».
- « 0 pages crawled » : l'audit n'a rien parcouru. Cause probable : le serveur sur 4502 ne répondait pas HTML au moment de l'audit (port occupé par le processus 2733, cf. plus haut). Non vérifié.
- Les chiffres de l'accueil ci-dessus viennent du shoot, pas de l'audit.
