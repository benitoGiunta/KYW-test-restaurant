# Révision 1 (legacy) · F0, F1, F2 de REVUE-1.md

F0 : aucun. F3 (R7 à R11) : hors périmètre de cette révision ciblée, non traités.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | adresse en lien vers la carte dans le pied du héros (`index.astro`, `page.css`) | 390×844 : y 449 à 493, hauteur 44 px ; visible aussi à 360×740 et 1440×900 (609 à 653) |
| R2 | corrigé | lien « Code de déontologie d'AVOCATS.BE (Ordre des barreaux francophones et germanophone) » vers le PDF (`mentions.astro`) | URL : HTTP 200, `application/pdf`, titre « en vigueur au 30.04.2026 » (version « extranet ») |
| R3 | corrigé | nom de la société devant chaque BCE (`Colophon.astro`) | capture du pied à 390 et 1440 |
| R4 | corrigé | phrase « n'envoie pas encore de message » au-dessus du premier champ, `noscript` doublon retiré ; mise en garde inchangée (`index.astro`) | 390 : avis à y 2379, champ Nom à 2504 ; capture du formulaire |
| R5 | corrigé | « Identification des deux sociétés, coordonnées et protection des données. » (`mentions.astro`) | grep dans `dist/` |
| R6 | corrigé | héros bureau : `min-height: min(calc(100svh - 17rem), 44rem)` (`page.css`, `DESIGN.md`) | titre « Matières » : 813 à 868 px à 1440×900, 723 à 773 à 1280×800 |

Contrôles : build OK ; débordement horizontal 0 sur accueil et mentions à 360, 390, 768, 1024, 1280, 1440, 1920 ;
grep déontologie (mots principaux) 0 ; sloplint `src --url` : 0 FAIL (13 REFLEX sur le blanc pur et 1 WARN sur le
libellé de la navigation, fichiers non touchés pour ces points).
