# Jury 1 · consultants-gestion-d07 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.65 < 7.2","6 F0/F1","6 F2 design/usabilité > 2"],"note_stricte":6.65,"notes":{"design":6.5,"usabilite":7,"creativite":6.5,"contenu":6.5},"etalon":{"lecture":"proche","gabarit":{"design":7,"creativite":7},"etalon":{"design":7.5,"creativite":7.5}},"signature_image_fixe":"partielle"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6.65 < 7.2 ; 6 F0/F1 ; 6 F2 design/usabilité > 2
- Notes : design 6.5 · usabilité 7 · créativité 6.5 · contenu 6.5 (note stricte 6.65)
- Étalon : proche (gabarit design 7 / créativité 7 ; étalon 7.5 / 7.5)
- Signature en image fixe : partielle

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | design | Signature à l'état ouvert : la bande fait 1443 px à 1440x900 (1807 à 768, 2047 à 390). Seul le filet rouge du haut est visible, les filets vert et jaune sont hors écran. Compacter le panneau et le formulaire pour que la bande ouverte et les trois filets tiennent dans l'écran. |
| 2 | F2 | design | Accueil à 1440, bande ouverte : grand aplat bleu vide à gauche (sous le déroulé et les opérations) face au formulaire long. Rééquilibrer la grille du panneau. |
| 3 | F2 | creativite | Questions des quatre bandes à 43 px à 1440 et 22 px à 390, alors que le cahier les demande en très grand (grotesque monumentale). Les agrandir en les gardant sous la taille du h1 (72 px / 32 px). |
| 4 | F3 | design | Accueil au repos : bandes inégales à 1440 (119/119/165/165 px) au lieu de quatre bandes égales. |
| 5 | F3 | design | /cabinet : grille d'équipe irrégulière (vignettes plafonnées à 200 px à côté de portraits de 299 px), biographies en petit sur 4 colonnes, page très longue à 390. |
| 6 | F3 | design | Accueil, section « Les associés » : trois portraits sur quatre colonnes, un quart de la largeur reste vide à 1440. |
| 7 | F3 | usabilite | Sous 1280 px, le numéro de l'en-tête est remplacé par « Appeler » : le lien tel: est bien là, mais le numéro n'est pas visible. |
| 8 | F3 | contenu | 11 WARN phrases-copiees-accueil : questions des expertises (voulu par le cahier) et notes du formulaire / mention RGPD du socle. |
| 9 | F1 | contenu | planche-cabinet-normal-pleine.png, planche-cabinet-normal.png : « Premier contact », première des cinq étapes de la méthode, n'a aucun texte à toutes les largeurs alors que les quatre autres en ont un. Écrire ce qui se passe à ce premier contact. |
| 10 | F1 | design | planche-cabinet-normal-pleine.png : les portraits de Frédéric (consultant senior), Nathan Pirotte et Théo Peters sont rendus aux deux tiers environ de la taille des autres. Imposer le même cadre et le même ratio (recadrage à la largeur de colonne ou source en plus grande définition). |
| 11 | F1 | usabilite | planche-etudes-de-cas-normal-pleine.png : les 9 cas sont tous ouverts, ce qui donne un mur de texte interminable à 390. Les fermer par défaut avec une ligne de résultat visible (qui a repris quoi) et ajouter un sommaire par situation en tête. |
| 12 | F1 | usabilite | planche-accueil-interaction-bande2.png et -pleine.png : après un clic, les trois autres situations deviennent des liserés sans libellé, et « Revoir les quatre situations » est un petit lien placé sous tout le formulaire. Garder les bandes repliées avec leur nom, cliquables. |
| 13 | F1 | contenu | planche-expertises-cession-normal-pleine.png, planche-expertises-transmission-familiale-normal-pleine.png, planche-expertises-levee-de-fonds-normal.png : le héros répète les deux mêmes paragraphes génériques (« Nous intervenons à vos côtés comme intermédiaire… »). Écrire pour chaque situation une accroche propre : enjeu, délai, premier geste. |
| 14 | F1 | contenu | planche-expertises-cession-normal-pleine.png, planche-etudes-de-cas-normal-pleine.png : les 15 opérations et les 9 cas sont tous datés 2026, à côté d'un classement 2025 à 23 transactions ; cela ressemble à la date de mise en ligne. Vérifier l'année de chaque opération, sinon la retirer. |
| 15 | F2 | design | planche-accueil-interaction-bande2-pleine.png : à 1440, après le clic, la section noire « Demandez un entretien individuel » n'a plus de formulaire et laisse sa moitié droite vide. La réduire à un bandeau d'appel ou la masquer. |
| 16 | F2 | creativite | planche-accueil-interaction-bande2.png : le choix de situation n'a d'effet que dans le premier bloc. Propager la couleur et le filtre au reste de la page (cas, associé référent, bouton) et soigner l'ouverture : à 180 ms le formulaire n'est pas encore là à 1440. |
| 17 | F2 | contenu | planche-accueil-normal-pleine.png : « Des dirigeants passés par là » n'a rien pour la transmission familiale et les colonnes (6, 1, 2) sont déséquilibrées. Montrer un cas de transmission (Yvelec est décrit comme une transmission) et deux ou trois histoires avec leur issue plutôt qu'une liste en petit gris. |
| 18 | F2 | design | planche-expertises-cession-normal-pleine.png, planche-expertises-evaluation-normal-pleine.png, planche-contact-normal-pleine.png, planche-proposition-normal-pleine.png : à 1440 et 1024 la moitié droite des héros reste vide et les pages sortent du même moule. Y placer une donnée propre (nombre d'opérations, associé à appeler) et varier le rythme. |
| 19 | F2 | design | planche-cabinet-normal-pleine.png : les biographies forment des colonnes de texte très inégales avec de grands trous. Montrer nom, rôle, deux lignes et contact, puis replier le reste. |
| 20 | F2 | contenu | planche-accueil-normal-pleine.png, planche-etudes-de-cas-normal.png : « chiffre déclaré par le cabinet » et « C'est un chiffre déclaré par le cabinet » font douter du client. Remplacer par une légende discrète citant la source (FUSACQ 2025). |
| 21 | F2 | contenu | planche-expertises-cession-normal-pleine.png : le registre aligne des titres de communiqués (« Closing accompagne… », points d'exclamation) sans liens. Passer en colonnes société, opération, repreneur, secteur, et lier vers le cas quand il existe. |
| 22 | F2 | design | planche-accueil-normal.png, planche-contact-normal-pleine.png : libellés des bandes, secteurs des cas et mentions de formulaire sont minuscules et pâles à 1440. Monter à 14-16 px. |
| 23 | F2 | creativite | planche-accueil-reduit-pleine.png comparée à planche-accueil-normal-pleine.png : aucune signature de mouvement prouvée hors du clic, ni entre les pages. Ajouter une transition où la bande choisie devient le héros de sa page. |
| 24 | F3 | design | planche-cabinet-normal-pleine.png : la méthode en cinq temps casse en 4+1 à 1024 et 3+2 à 768. Passer en liste numérotée verticale sous 1200. |
| 25 | F3 | contenu | planche-cabinet-normal-pleine.png : la liste « reconnue pour : » a des puces sans majuscule, et « Une équipe de professionnels expérimentés et attentifs à vos besoins » est passe-partout. Réécrire. |
| 26 | F3 | design | planche-accueil-normal-pleine.png : à 390 et 360 le troisième portrait est orphelin ; à 768 les colonnes de cas s'empilent de façon bancale. Trois colonnes ou une liste horizontale. |
| 27 | F3 | usabilite | planche-etudes-de-cas-normal-pleine.png : à 390 le signe « − » tombe seul sur sa ligne. L'aligner à droite du nom. |
