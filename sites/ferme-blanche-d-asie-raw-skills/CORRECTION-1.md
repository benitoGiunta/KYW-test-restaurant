Anti-slop : avant 27/5 → après 27/5 (Impeccable 4.13.20)

Marqueur `MARQUEUR-RECTIFICATION` refusé (journal de lecture non chargé dans cet environnement) ; les 4 planches ont été ouvertes avant correction. Signalements Impeccable identiques à ceux gardés dans ANTISLOP.md.

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| R1 | contenu (bloquant) | corrige | 01, 03, 04, 05, 06, 08, 09, 10 recadrées de 1400×935 à 1400×840 : filigrane « Find Your Place » (y ≥ 865) supprimé des fichiers ; images `og/` contrôlées, aucun filigrane visible | data/review/ferme-blanche-d-asie/captures/raw-skills-01.webp ; capture après correction : shoot.mjs (accueil, carte) arrêté car trop lent, domaine, infos, carte mobile vérifiés par captures Playwright pleine page (scratchpad), aucun filigrane |
| R2 | brouillon (bloquant) | corrige | « Schéma illustratif… » → « Plan simplifié, sans échelle. » | scan : 0 libellé |
| R3 | contenu (mineur) | corrige | « Le parking privé est devant la maison » → « Le restaurant a un parking privé. » | build |
| R4 | slop (mineur) | corrige | carte, assortiment 50 : liste et mentions répétées → « Les cinq plats du menu découverte, à partir de 2 personnes. » ; aucun tiret d'incise trouvé sur /carte/ (« −10 % » est un signe moins) | texte rendu |
| R5 | langue (mineur) | corrige | infos « Sur place » : minuscules après les virgules | build |
| R6 | lisibilite (mineur) | refuse | photos de plats 11 et 12 très sombres à la source (aperçu de partage de /carte/ presque noir) : demander de meilleures photos au client | luminance moyenne 16 à 22/255 |

À vérifier : la disposition du plan simplifié de /infos/ (kiosque, maison, parking, allée) n'est sourcée par aucun relevé. Les originaux de `data/restaurants/ferme-blanche-d-asie/photos/` gardent le filigrane (les autres variantes sont à contrôler).
