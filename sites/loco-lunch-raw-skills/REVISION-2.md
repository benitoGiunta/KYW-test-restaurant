# Révision 2 · Loco (raw-skills)

F0 : aucun. F1 et F2 : 2 corrigés, 0 refusé, 1 impossible dans le périmètre du site. F3 non traités.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| 1 débordement page Loco | corrigé | deux colonnes `minmax(min-content, 1fr) minmax(0, 480px)` (site.css) | `scrollWidth` égal à la fenêtre de 880 à 1040 px par pas de 4, et à 932, 960, 1000, 1024, 1440 ; photo entière à 932 (capture) |
| 2 bouton du héros | corrigé | libellé et numéro insécables ; héros étroit (conteneur <= 27rem) : numéro entier sur une seconde ligne sans « · » (site.css, index.astro) | 768×1024, 820×1180, 900×600, 960×540, 1024×521, 1180×520, 1366×560 : deux lignes propres, 261×72, contenu dans le cadre ; 390, 844×390, 932×430, 1024×768, 1440, 1920 : une ligne de 48 px ; capture 768 |
| 3 pied KYW de 484 à 520 px | impossible ici | aucun : le défaut est dans `packages/kyw-footer`, partagé par tous les sites, et CLAUDE.md interdit de le surcharger dans un site | à traiter par la session mère : `kyw-footer.css:8`, seuil `max-width:480px` à porter à 560px (ou `flex-wrap: wrap`), puis rebuild des sites |

Build OK (5 pages), 0 erreur console sur les pages mesurées.
