# Jury final 3 · entreprise-generale-v2-d13 (verdict calculé par le workflow, 25/12/2026)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.5 < 7.2","5 F0/F1","8 F2 design/usabilité > 2"],"note_stricte":6.5,"notes":{"design":6,"usabilite":7,"creativite":7,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":7},"etalon":{"design":8,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER** ; note stricte 6,5 (< 7,2) ; 5 F0/F1 ; 8 F2 design/usabilité (> 2).
- Notes : design 6 · usabilité 7 · créativité 7 · contenu 6. Étalon : en dessous (gabarit 6,5 / 7 ; étalon 8 / 6,5).
- Signature sur image fixe : tenue.

## Corrections (copie du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Accueil, « Des ouvrages terminés » : la section montre neuf-01 (maison en brique), photo en phase en_cours dans actifs.json (terre nue, étiquettes sur les vitrages). Le titre affirme un fait faux : retirer neuf-01 de VUES_FINIES (src/data/demande.ts) ou changer le titre. |
| 2 | F1 | design | Encart du type de travaux mesuré à 552 x 414 px à 1440, alors que la consigne du cahier dit 360 px au plus (à 390 : 357 x 160, conforme). |
| 3 | F2 | contenu | « Après » (accueil et fiche bâtiment en pierre) posé sur transformation-03, phase en_cours avec abords en terre : écrire « État actuel » ou un libellé qui ne dise pas le chantier fini. |
| 4 | F3 | contenu | /zone/ : « d'où partent les équipes » au pluriel alors que le dossier donne une seule équipe (deux ouvriers qualifiés et un apprenti). |
| 5 | F3 | design | Le même bâtiment en pierre sert les tuiles « Rénovation » et « Toiture » ; la même arche coffrée revient aux questions 2 et 3. |
| 6 | F3 | design | Bloc « Autre » vide et aussi grand que les tuiles photo à 1440 et 768 ; à 390 x 844 il est coupé par le bas de l'écran. |
| 7 | F3 | design | Fiche combles et section « Pendant les travaux » de la fiche bâtiment en pierre : petites vignettes isolées avec de grands vides. |
| 8 | F3 | technique | Envoi simulé annoncé « votre demande est envoyée » : à brancher avant toute mise en ligne réelle. |
| 9 | F1 | usabilite | planche-accueil-normal.jpg, planche-devis-normal.jpg (1440, 768) : la question 1 est coupée au premier écran ; « Aménagements intérieurs/extérieurs » sans libellé à 1440, 4 choix sur 7 visibles à 768. Réduire le bloc de titre et la hauteur des tuiles pour que les 7 réponses et leurs libellés tiennent. |
| 10 | F1 | contenu | « Des ouvrages terminés » montre la maison en brique, dont la page s'ouvre sur un chantier échafaudé et légende trois vues « en cours ». Retitrer (« Des chantiers, en photos ») ou ne garder que des ouvrages finis, et mener chaque page par la vue la plus aboutie. |
| 11 | F1 | contenu | planche-realisations-*-normal-pleine.jpg et controle.json « page-pauvre » (127 à 170 mots) : un chantier se résume à un titre, une ligne et des photos. Ajouter les faits fournis par le client (commune, année, demande de départ, travaux faits, durée), sans rien inventer. |
| 12 | F2 | design | Fiches bâtiment en pierre, combles, salle de bain (1440, 1024) : « Pendant » vignette seule sur un tiers de rangée, photo de tête à demi-largeur avec grand vide à droite, galeries calées à gauche. Composer chaque rangée sur toute la mesure. |
| 13 | F2 | design | Accueil (1440) : sous la question, colonnes d'une ligne, FAQ étroite, texte courant minuscule, grands vides. Monter le corps de texte, élargir les preuves, resserrer les intervalles, varier le rythme. |
| 14 | F2 | design | L'avant/après est plus petit et plus étroit que la mosaïque, les deux vues n'ont pas le même cadrage. L'agrandir sur toute la mesure et recadrer les deux sur le même pignon. |
| 15 | F2 | design | Photos ternes ou sous-exposées (combles, terrasse à contre-jour, grange). Corriger exposition et balance ou choisir une autre vue de tête. |
| 16 | F2 | usabilite | « Quels travaux ? » nomme la question 1, le filtre des réalisations et le sélecteur de services. Réserver la formule au formulaire ; « Filtrer les chantiers » et « Nos six types de travaux » ailleurs. |
| 17 | F2 | design | (390, 360) : « Entreprise Depasse » casse sur deux lignes à cause des trois boutons. Interdire la césure du nom et compacter les boutons. |
| 18 | F2 | design | Accueil (1440, 360) : le H1 ne dit pas le métier ; « entreprise générale à Malonne » est un surtitre minuscule, sur deux lignes à 360. L'agrandir et le détacher du H1. |
| 19 | F2 | contenu | « L'entreprise et son fondateur » ne montre pas le fondateur et aligne cinq engagements génériques. Portrait réel d'Eric Depasse et pratiques vérifiables. |
| 20 | F2 | contenu | Zone : quatre lignes, sans carte, communes ni chantier situé. Carte légère du rayon d'intervention depuis Malonne. |
| 21 | F2 | usabilite | Récapitulatif (390) : « · modifier » minuscule, passe à la ligne avec un point orphelin sur « Budget ». Colonne à droite, cible ≥ 24 px, sans point médian. |
| 22 | F3 | usabilite | Envoi (390) : confirmation très longue, libellés et valeurs empilés, « Votre demande » répété. Reprendre le tableau du récapitulatif. |
| 23 | F3 | design | Devis (1440, 1024) : libellés de la jauge illisibles (gris minuscule). Les agrandir ou les retirer. |
| 24 | F3 | design | Réalisations, service construction neuve (768) : dernière carte orpheline centrée. L'étendre sur les deux colonnes. |
| 25 | F3 | design | Zone, devis (390) : « Horaires » centré mais sa ligne justifiée bord à bord. Centrer la ligne. |
