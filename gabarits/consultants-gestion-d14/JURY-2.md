# JURY-2 · consultants-gestion-d14 — verdict calculé par le workflow

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.54 < 7.2", "6 F0/F1", "4 F2 design/usabilité > 2"], "note_stricte": 6.54, "notes": {"design": 6.2, "usabilite": 7, "creativite": 6.4, "contenu": 6.8}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 6.5, "creativite": 6.5}, "etalon": {"design": 8, "creativite": 6.5}}, "signature_image_fixe": "tenue"}
```

- Verdict : **A_REVISER** — note stricte 6.54 < 7.2 ; 6 F0/F1 ; 4 F2 design/usabilité > 2.
- Notes : design 6.2 · usabilité 7 · créativité 6.4 · contenu 6.8. Étalon : en dessous (gabarit design 6.5 / créativité 6.5 ; étalon 8 / 6.5). Signature en image fixe : tenue.

## Corrections (21)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | design | Consigne de construction 1 non tenue sur l'accueil : le « 23 » de la bande FUSACQ est bien plus grand que le h1 (240 px contre 86 à 1440, 225 contre 61 à 1024, 96 contre 32 à 390). Le ramener sous la taille du h1 : au plus 72 px à 1440 et 28 px à 390. |
| 2 | F3 | design | /expertises à 1024 : « Conseil financier stratégique » est coupé en « finan-cier » en milieu de mot. |
| 3 | F3 | design | Accueil en mouvement réduit à 1024 : sept colonnes d'adresses trop étroites sous le panneau (code postal et commune séparés, « 19 » seul sur une ligne). |
| 4 | F3 | design | /cabinet à 1440 et 1024 : colonnes de biographies très inégales, grands vides sous les portraits. |
| 5 | F3 | usabilite | Accueil à 390 et 768 : six adresses repliées derrière un toucher, y compris en mouvement réduit, alors que le cahier les veut visibles (repli demandé par la critique p1). |
| 6 | F3 | contenu | Texte alternatif des portraits sans le rôle ; bloc « Cinq temps » identique sur les quatre fiches Conseil. |
| 7 | F1 | creativite | planche-accueil-normal-epingles.jpg : le moment fort (course épinglée de 67 vh) ne fait défiler que sept adresses, rien sur céder, reprendre ou transmettre. Faire de la ligne le parcours d'une transmission (cinq temps avec durée, livrable et cas réel à chaque arrêt) ou laisser choisir « je cède / je reprends / je finance » ; les bureaux passent en liste compacte. |
| 8 | F1 | design | planche-cabinet-normal-pleine.jpg : biographies coupées en deux blocs séparés par un trou, colonnes très inégales, membres sans texte dont les liens flottent à côté d'un petit portrait (Bethume, Pirotte, Peters). Faire une grille de grands portraits égaux avec nom, rôle, une ligne et contact, biographie dépliable. |
| 9 | F1 | design | planche-accueil-normal.jpg, planche-etudes-de-cas-normal.jpg, planche-proposition-normal.jpg : le panneau vert est un grand rectangle aux textes minuscules jetés dans les coins, qui se lit comme un emplacement réservé. Le composer (nom très grand, correspondances, téléphone lisible) ou le réduire, et le retirer là où il ne dit rien (proposition : « Namur »). |
| 10 | F1 | contenu | planche-expertises-transmission-familiale-normal-pleine.jpg et fiches évaluation, montage, reporting : 186 à 270 mots (controle.json), « Nous nous positionnons à vos côtés… » répété, « Cinq temps » identique sur les quatre fiches de conseil. Écrire par fiche les pièces à réunir, la durée, le livrable, les pièges et un exemple. |
| 11 | F1 | contenu | planche-etudes-de-cas-normal-pleine.jpg : les cas sont des communiqués de presse, certains sans texte (R-Medic). Structurer en situation, intervention de Closing, issue, avec secteur et associé référent. |
| 12 | F2 | design | Toutes les planches « pleine » (voir planche-accueil-normal-pleine.jpg) : même trame partout (titre à gauche, texte à droite, filet, points sur une ligne), aucun visuel au premier écran. Varier le rythme avec une composition pleine largeur par page, portraits ou chiffres utilisés comme image. |
| 13 | F2 | creativite | planche-expertises-acquisition-normal-pleine.jpg et planche-expertises-transmission-familiale-normal-pleine.jpg : « station 2 sur 4 » et « station suivante » ordonnent des services qui sont des choix alternatifs, et les points au-dessus des cartes de cas ne signifient rien. Réserver la ligne aux séquences réelles ; dire « autres situations » ailleurs. |
| 14 | F2 | contenu | planche-accueil-normal.jpg, bandeau « 23 » : la note défensive (« À ne pas confondre avec le registre… 28 opérations ») et les trois totaux (23, 28, 9 cas) font douter. Garder « 23 transactions, classement FUSACQ 2025 » avec une source courte et expliquer le registre sur la page des cas. |
| 15 | F2 | usabilite | planche-accueil-reduit-pleine.jpg, 1440 et surtout 1024 : sept colonnes d'adresses en très petit corps, liens sur quatre ou cinq lignes, Namur doublé avec le panneau. Passer en grille de deux à quatre colonnes ou en liste. |
| 16 | F2 | design | planche-expertises-normal.jpg, 1024 : titre coupé « Conseil finan-/cier stratégique ». Interdire la césure dans les titres et passer en deux colonnes à cette largeur. |
| 17 | F2 | design | planche-etudes-de-cas-normal-pleine.jpg : « Acquisition 1 cas » laisse deux tiers de la largeur vides, « Levée de fonds » un tiers. Regrouper en une grille filtrable ou donner au cas unique une mise en page large. |
| 18 | F2 | contenu | planche-expertises-reporting-reduit-pleine.jpg, bloc « La suite » : la description entière de l'expertise suivante (six lignes de jargon avec « etc. ») est recopiée, et sert aussi de chapeau au conseil stratégique. Rédiger une promesse d'une ligne par expertise. |
| 19 | F3 | contenu | planche-accueil-normal-epingles.jpg : Gosselies et Kain sans téléphone alors que planche-contact-normal-pleine.jpg donne le numéro du siège. Appliquer la même règle partout. |
| 20 | F3 | usabilite | planche-contact-normal-pleine.jpg et planche-proposition-normal-pleine.jpg : longue colonne de champs natifs, colonne de gauche vide sur toute la hauteur. Grouper les champs, replier les facultatifs et garder l'aide visible à côté. |
| 21 | F3 | design | planche-cabinet-normal.jpg et planche-expertises-cession-normal.jpg, 1440 : libellés de stations et textes d'étapes très petits pour la largeur. Monter d'un cran le corps minimal. |
