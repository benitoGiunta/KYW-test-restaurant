# Jury final 3 · consultants-gestion-d03 « Jusqu'au bouclage »

Verdict calculé par le workflow (recopié tel quel, non discuté).

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.8 < 7.2","3 F0/F1","7 F2 design/usabilité > 2"],"note_stricte":6.8,"notes":{"design":6.5,"usabilite":7,"creativite":7,"contenu":7},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

- **Verdict** : A_REVISER
- **Motifs** : note stricte 6.8 < 7.2 ; 3 F0/F1 ; 7 F2 design/usabilité > 2
- **Notes** : design 6.5, usabilité 7, créativité 7, contenu 7 (note stricte 6.8)
- **Étalon** : en dessous (gabarit design 7 / créativité 7.5 ; étalon design 7.5 / créativité 6.5)
- **Signature en image fixe** : tenue

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | creativite | Accueil à 390 et 360, mouvement normal : l'anneau se remplit pendant qu'il sort par le haut de l'écran. « conventions » puis « closing » ne s'écrivent que sous l'en-tête (à 390×844, « closing » après 440 px de défilement, centre de l'anneau à y ≤ -96 ; idem à 360×640). Le moment signature n'est jamais visible sur téléphone : fermer l'anneau tant que son centre est à l'écran. |
| 2 | F2 | design | Fiches à 1024 : le bloc « Dans la même famille » est écrasé en une colonne d'environ 90 px, « transaction / s » est coupé en plein mot (cession, acquisition, levée de fonds, transmission familiale) et les liens sont empilés ; même colonne étroite sur reporting (bloc de 414 px de haut contre 194 à 1440). |
| 3 | F2 | contenu | Fiches, « Le premier échange » : le déroulé du rendez-vous est décrit sans source (« vous montrez les chiffres que vous suivez aujourd'hui », « nous voyons ensemble quels partenaires financiers solliciter »), au-delà de la matière d'exemples.json (faq-premier-echange). S'en tenir à cette matière ou retirer le bloc. |
| 4 | F3 | contenu | /proposition « nous en parlons ensemble avant toute proposition écrite » : engagement de procédé absent des données. /cabinet « évite les mauvaises surprises » : plus fort que la matière « limite les surprises ». |
| 5 | F3 | contenu | Premier écran : le h1 « Vendre votre entreprise à Namur, jusqu'au closing » garde la ville, mais ni « cession », ni « conseil », ni « cabinet » n'y figurent (le cahier écrivait « conseil en cession »). |
| 6 | F3 | design | /cabinet : « institutionnels » coupé au milieu du mot dans un parcours replié (toutes largeurs). |
| 7 | F0 | technique | planche-expertises-cession-normal.jpg, -reporting-, -acquisition-, -transmission-familiale-, -levee-de-fonds-, -evaluation-, -conseil-financier-strategique- (1024) et planche-expertises-montage-financier-normal-pleine.jpg : le bloc « Dans la même famille » est écrasé dans une colonne d'environ 40 px, « transactions » se coupe en « transaction / s » et un grand vide reste à côté (8 fiches). Empiler liens puis boutons entre 900 et 1200 px, ou donner à la colonne une largeur minimale. |
| 8 | F1 | creativite | planche-accueil-normal.jpg et -pleine.jpg (390, 360) : l'anneau du premier écran reste à 1 segment sur 9 sous un titre qui promet « jusqu'au closing » ; aucune planche ne le montre se fermer sur téléphone. Le remplir au défilement (sans épinglage si besoin) ou à l'arrivée, et finir sur « Jusqu'au closing ». |
| 9 | F1 | design | planche-expertises-cession-normal.jpg, -acquisition-, -levee-de-fonds-, -transmission-familiale- (1440, 0 %) : premier écran nu (titre, une ligne, un bouton), moitié droite vide, anneau coupé sous la ligne de flottaison. Monter l'anneau à côté du titre et en faire l'image de la fiche. |
| 10 | F2 | design | planche-expertises-normal-pleine.jpg et planche-accueil-normal-pleine.jpg (« Acheter, transmettre ») : anneaux entièrement rouges et quasi identiques, seul le chiffre change. Distinguer Préparation et Action, ou montrer les noms des jalons au survol et au focus. |
| 11 | F2 | design | planche-expertises-evaluation-normal.jpg, -reporting-, -transmission-familiale-, -conseil-financier-strategique- (768) : « Le premier échange » démarre bien plus bas que « Avant de commencer », les colonnes semblent décalées par erreur. Aligner en haut ou empiler. |
| 12 | F2 | contenu | controle.json page-pauvre : reporting 162 mots, transmission familiale 176, conseil financier 224, montage 241, levée 276, évaluation 283 ; planche-expertises-reporting-normal-pleine.jpg n'offre qu'une liste et des généralités. Ajouter un déroulé réel de mission, un livrable, un exemple, un interlocuteur nommé. |
| 13 | F2 | usabilite | planche-expertises-evaluation-normal.jpg, planche-expertises-montage-financier-normal-pleine.jpg, planche-expertises-cession-normal-pleine.jpg : « Le cabinet a écrit sur le sujet » cite des articles sans lien visible (cul-de-sac), avec un extrait sans substance. Lier l'article ou retirer le bloc. |
| 14 | F2 | design | planche-expertises-cession-normal-pleine.jpg (« Cas racontés ») : trois colonnes de texte serré, longs paragraphes sous des titres rouges soulignés, repris des études de cas. Réduire chaque cas à deux lignes et un lien. |
| 15 | F2 | design | planche-etudes-de-cas-normal-pleine.jpg : texte continu (1485 mots selon controle.json), 28 dossiers en petites lignes grises, petit anneau sans légende. Donner à l'anneau un sens lisible, ajouter un filtre par type d'opération et un repère visuel (image ou grand chiffre) par cas détaillé. |
| 16 | F2 | usabilite | planches/INDEX.md : aucune planche de survol, de focus clavier ni de transition, donc rien n'est prouvé. Vérifier que boutons, liens et anneaux répondent dans le mouvement du site et pas par la seule couleur, et le montrer. |
| 17 | F3 | contenu | planche-accueil-normal-pleine.jpg contre planche-expertises-normal-pleine.jpg : les mêmes anneaux comptent des « jalons » ici et des « étapes » là, et planche-cabinet-normal-pleine.jpg ajoute « Cinq temps ». Garder un mot et dire le lien entre les cinq temps et les neuf jalons. |
| 18 | F3 | creativite | planche-expertises-conseil-financier-strategique-normal.jpg : « 1·2 étape sur 9 » est obscur. Écrire « étapes 1 et 2 sur 9 ». |
| 19 | F3 | creativite | planche-proposition-normal-pleine.jpg : formulaire sans anneau alors que le contact en a un. Faire de « 1. Vous, 2. La société, 3. Le besoin » un anneau à trois segments qui se remplit. |
| 20 | F3 | contenu | planche-cabinet-normal-pleine.jpg et planche-accueil-normal.jpg : « professionnels expérimentés et attentifs à vos besoins », « valeurs humaines qui font la différence », « nous verrons ensemble comment vous aider » sont génériques. Remplacer par des faits. |
| 21 | F3 | design | planche-accueil-normal-pleine.jpg : à 768 le troisième associé reste seul sur sa ligne, à 390 les trois portraits plein cadre allongent beaucoup la page. Grille de trois ou liste compacte. |
| 22 | F3 | design | planche-accueil-normal.jpg (390, 360) : quand la barre du bas apparaît, « Entretien » disparaît de l'en-tête et laisse un trou entre « Appeler » et « Menu ». Resserrer les deux boutons. |
