# Révision 2 · Côté Meuse portfolio

| id | décision | changé | preuve |
|---|---|---|---|
| F0 | aucun | - | - |
| F1-1 en-tête home illisible | corrigé | `src/styles/base.css` : `[data-theme='photo']` reçoit l'en-tête clair et les sous-étiquettes crème (comme `sombre`) ; dégradé conservé, héros bateau/terrasse intacts | couleur calculée `rgb(250 248 242)` à 1440 et 390 ; capture haut de home 1440 : logo, liens et sous-étiquettes lisibles sur le dégradé |
| F2-1 galerie terrasse à trous | corrigé | `base.css` : règles `:has` pour galeries de 4 (2 x 2, `span 6`) et de 3 (2 + 1 pleine largeur) | boîtes mesurées terrasse : 4 images 671x503 sur 2 colonnes, sans trou |
| F2-2 photo à horaires sur /histoire/ | corrigé | `histoire.astro` : `ponton-nuit.webp` remplacée par `quai-meuse-bateaux.webp` ; rangée de 3 sans trou | boîtes histoire : 671 / 671 / 1370 px ; grep du fichier : plus de `ponton-nuit` |
| F2-3, F2-4, F2-5 | refusé (F2 de forme/éditorial, hors liste ciblée ; F2-5 en partie résolu par F2-1) | - | - |
| F3 | non traité | - | - |

Hypothèse : l'en-tête de la home reste sur le dégradé du héros uniquement (en-tête absolu, non collant). Build OK (scripts/q.sh). Serveur http.server arrêté.
Publiable : oui.
