# JURY-2 · entreprise-generale-v2-d06 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.6 < 7.2","7 F0/F1","6 F2 design/usabilité > 2"],"note_stricte":6.6,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7},"etalon":{"design":8.5,"creativite":8}},"signature_image_fixe":"tenue"}
```

Verdict : **A_REVISER** — note stricte 6,6 < 7,2 ; 7 F0/F1 ; 6 F2 design/usabilité > 2.
Notes : design 6,5 · usabilité 7 · créativité 6,5 · contenu 6. Étalon : en dessous (gabarit 7 / 7, étalon 8,5 / 8).
Signature en image fixe : tenue.

## Corrections (recopiées du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | contenu | Légendes « Longère en brique rénovée : toiture neuve en tuiles noires » (héros) et « Grange rénovée : parement en pierre » (fiche, service rénovation) sans « en cours » alors que actifs.json donne phase en_cours. Cause : `src/data/collection.ts` l. 87 traite « rénové / posé » comme un état déjà dit (régression de la révision 1). |
| 2 | F1 | design | Accueil en mouvement réduit : le héros à hauteur d'écran déborde de l'aplat sapin sur l'aplat 02 ; à 1024×900 il recouvre le haut de la photo de la terrasse. Débord aussi de 77 px à 1440×900 et 34 px à 1024×768 sur la rangée d'onglet. |
| 3 | F2 | design | Accueil et /realisations/ épinglés (25 à 100 %) : lamelles de photos et titre « Const… » tranché visibles entre les onglets empilés au lieu d'intercalaires nets. |
| 4 | F2 | contenu | /devis/ étape 2 : la gratuité dite deux fois. Reprendre methode[1].texte. |
| 5 | F3 | usabilite | /devis/ : pas de champ pour photos ou plans. |
| 6 | F3 | design | Accueil à 100 % : onglet 01 sorti, onglet 02 tranché sous l'en-tête. |
| 7 | F3 | design | Course épinglée de 204 vh (accueil) et 156 vh (/realisations/). |
| 8 | F3 | design | /realisations/ à 768 en mouvement réduit : troisième chantier de rénovation seul sur sa rangée. |
| 9 | F0 | technique | Mouvement réduit 1024 et 1440 : la photo du héros sort du panneau vert, recouvre la section 02. Borner photo et légende à la hauteur du panneau. |
| 10 | F1 | design | Épinglés : « Const » tranchés et lamelles de photos sous les intercalaires ; en fin de course l'onglet 02 / « Rénovation » coupé par l'en-tête. Ne laisser de chaque panneau recouvert que son onglet sur un aplat uni, caler la pile sous l'en-tête. |
| 11 | F1 | contenu | Fiches : grande image et vignette montrent l'avant ou le chantier brut. Ouvrir sur le résultat fini, puis étapes avant / pendant / après. |
| 12 | F1 | contenu | Les 10 pages chantier (117 à 145 mots) : même engagement recopié partout. Ajouter commune, demande, travaux, matériaux, durée, difficulté ; retirer l'engagement recopié. |
| 13 | F1 | contenu | Accueil : deux écrans de slogans interchangeables avant le premier métier. Métiers et chantiers avant les engagements, ou adosser chaque engagement à un fait et une photo. |
| 14 | F2 | usabilite | Épinglage trop long (204 / 156 vh) : revenir sous 150 vh ; supprimer l'épinglage sur /realisations/. |
| 15 | F2 | creativite | Grille des métiers : la couleur a deux sens ; donner un seul sens (le métier), retirer « Engagement 0x ». |
| 16 | F2 | contenu | Terrasses, allées, abords classés « Rénovation » au lieu d'« Aménagements extérieurs ». |
| 17 | F2 | design | Héros 1440 : cadrage coupe la longère ; rien n'annonce la suite. Maison entière, laisser dépasser l'onglet 02. |
| 18 | F2 | contenu | Combles, salle de bain : photos sombres/floues en pleine largeur. Réduire ou retirer ; finir sur une vue d'ensemble. |
| 19 | F2 | design | /realisations/ 390 : légende, titre souligné, description collés. Photo, titre, description, avec de l'air ; retirer la légende des vignettes. |
| 20 | F2 | usabilite | « Autres réalisations » / « autres travaux » : onglets décoratifs sans flèche ni vignette. |
| 21 | F2 | contenu | Services : listes nominales. Dire ce qui est compris, étapes, délais, permis, à la place du bloc engagement. |
| 22 | F2 | contenu | /entreprise/ : aplats vides, équipe de dos, lignes sans contenu, BCE répété, liste administrative. Portrait et parcours d'Eric Depasse, resserrer, registre en mentions. |
| 23 | F2 | contenu | /zone/ : liste, aucune carte, « province de Namur » en minuscule. Carte légère, communes, chantiers par lieu. |
| 24 | F2 | usabilite | /devis/ : ajouter un champ fichier facultatif. |
| 25 | F2 | contenu | Annexe bois terrasse : vignette = détail de sous-face ; prendre la vue finie. |
| 26 | F3 | design | /realisations/ 768 : « Terrasses et allées » seule, demi-rangée vide. |
| 27 | F3 | design | 404 : titre collé sous l'en-tête. |
| 28 | F3 | design | 390 : nom en petit sur deux lignes, identité faible. Logotype, en-tête allégé. |
