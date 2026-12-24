# QA build : avocats-heger / legacy (avocat-v1, passe build)

Build : `scripts/q.sh avocats-heger-legacy-build-build` exit 0, 14 pages, sortie `dist/avocats-heger/legacy/`.
Serveur de test : `dist/` sur 127.0.0.1:4503 (arrêté après usage).

## Pages captées

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `.shots-avocats-heger-legacy-build/home/` | `.shots-avocats-heger-legacy-build/home/planche.png` |
| /matieres/ (liste, parcours "Matières") | `.shots-avocats-heger-legacy-build/avocats-heger-item/` | `.shots-avocats-heger-legacy-build/avocats-heger-item/planche.png` |
| 404 (page inexistante) | `.shots-avocats-heger-legacy-build/404/` | `.shots-avocats-heger-legacy-build/404/planche.png` |

Chaque planche : 1920 px de large, 19 vignettes (d-*, m-*). Les options `--colonnes`/`--largeur` de `scripts/planche.py` ne sont pas prises en compte (parseur qui les lit comme des fichiers, message "ignoré"), d'où la largeur par défaut.

## Chiffres (report.json)

| Mesure | Accueil | /matieres/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 1 (serious) : `color-contrast`, 2 nœuds |
| Contraste à vérifier | 0 | 0 | 0 |
| CLS desktop / mobile | 0,001 / 0,009 | 0,001 / 0,001 | 0 / 0 |
| LCP desktop / mobile (ms) | 372 / 684 (élément h1) | 348 / 664 (h1) | 40 / 208 (p) |
| Chargement load desktop / mobile (ms) | 689 / 1254 | 639 / 1170 | 25 / 394 |
| Stabilisation desktop / mobile (ms) | 2891 / 3248 | à lire dans report.json | à lire dans report.json |
| Hauteur page desktop / mobile (px) | 3681 / 5170 | 1995 / 2802 | 900 / 844 |
| FPS défilement desktop / mobile | 61 / 61 | 60 / 61 | 60 / 61 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Cibles tactiles petites | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (texte) | 0 | 0 | 0 |
| Focus invisible / sans focus visible | 0 / aucun | 0 / aucun | 0 / aucun |
| Parcours clavier bloqué | non | non | non |
| Mouvement réduit | pas de mouvement | pas de mouvement | pas de mouvement |

Clavier (accueil) : 12 arrêts de tabulation, premier arrêt "Aller au contenu" (lien d'évitement). Survol : 7 cibles mesurées, changements de couleur/fond/bordure ou soulignement sur les boutons et liens principaux, aucun changement sur les liens téléphone et logo.

## Audit (`audit.mjs`, URL de l'accueil)

- FAIL : 0
- WARN : 110 (fichier `.logs/avocats-heger-legacy-build-audit.log`). Exemples : "no canonical link", "missing og:title", "missing og:description".
- L'audit a été lancé sur l'accueil seul (sans `--crawl`).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit.
