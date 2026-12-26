# Jury final (passe 2) — entreprise-generale-v3-d02 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.5 < 7.2","8 F0/F1 (dont 2 des règles v3)","10 F2 design/usabilité > 2"],"note_stricte":6.5,"notes":{"design":6,"usabilite":7,"creativite":6.5,"contenu":7},"lecture_5s":{"que_fait":"Entreprise générale à Malonne : maisons, annexes et abords (lu d'emblée dans le H1).","services":"Gros œuvre, transformations, aménagements (sous-titre). La liste des six n'apparaît qu'au défilement : deux titres coupés à 1366x768, quatre à 1440x900.","contact":"0479 25 26 16 et « Demander un devis » en haut à droite, immédiat.","effort":["services"]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"defaut"},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":8,"creativite":7.5}},"signature_image_fixe":"partielle"}
```

Verdict : **A_REVISER** — note stricte 6,5 (< 7,2) ; 8 F0/F1 (dont 2 des règles v3) ; 10 F2 design/usabilité (> 2).
Notes : design 6 · usabilité 7 · créativité 6,5 · contenu 7. Étalon : en dessous (gabarit 7 / 6,5 contre 8 / 7,5).
Grille : finition pro et segment équilibré en défaut ; le reste ok. Signature image fixe : partielle.
Lecture en 5 s : que fait — lu d'emblée dans le H1 ; services — liste des six seulement au défilement (effort) ;
contact — téléphone et « Demander un devis » immédiats.

## Corrections (ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Fiche /realisations/batiment-en-pierre/ : « devient un bâtiment habité » est inventé. La donnée dit « Bâtiment ancien en pierre : isolation de façade, pignon vitré » et les trois photos sont en_cours. Reprendre le texte de la donnée (src/data/chantiers.ts). |
| 2 | F1 | creativite | Correction 3 de la revue de collection seulement partielle : l'emboîtement est revenu et les trois colonnes ont disparu, mais rien ne s'ouvre des cadres sur les services (composition immobile, services dans un bloc séparé). La signature du cahier (écartement, épinglage) n'existe plus ; ce point couvre aussi la signature « partielle ». |
| 3 | F2 | contenu | Engagements et affirmations absents des données : « dans l'ordre convenu avec vous » (services-textes.ts, déjà signalé en p3 et non retiré), « pensées d'un seul tenant », « Le volume se monte le plus souvent… » (chantiers.ts). |
| 4 | F2 | contenu | R11 : les légendes de la séquence décrivent la photo (« la bétonnière à portée de main »). |
| 5 | F2 | design | Troisième cadre du héros illisible : 147×108 px à 1440, 65×46 px à 390. L'agrandir ou recomposer le nid. |
| 6 | F2 | design | h1 haché en 6 lignes dans la colonne étroite à 1440 et 1366 (2 lignes en p3). Élargir la colonne ou réduire le corps. |
| 7 | F2 | design | R8 : séquence du chantier à 1440 et 1366, texte dans une colonne étroite loin de la photo, grands vides sable. |
| 8 | F2 | design | R8 : sur les fiches, le bloc « Des chantiers voisins » à une seule carte laisse la rangée disloquée. |
| 9 | F3 | technique | Images agrandies (héros garage-piscine-05 ×1,27 à 1366 et 768, car sizes ignore le recadrage 3:2 ; renovation-01 ×1,57 ; annexe-01/08 ×1,46). Fiche annexe-bois-terrasse à 241 mots pour 250. |
| 10 | F3 | usabilite | À 390, le filtre des réalisations est tronqué au bord droit de la rangée défilante. |
| 11 | F3 | design | Troisième photo terrasse-01 notée « floue » dans actifs.json et différente d'exterieur-05 prévue au cahier. |
| 12 | F1 | design | accueil-1366x768-haut.jpg : héros dominé par la boue d'un terrassement, avec deux incrustations dont la dernière fait environ 140 px. La photo principale et la longue séquence viennent du même chantier garage et piscine. Mettre en photo principale un ouvrage fini d'un autre type (annexe bardée de bois) et remplacer l'emboîtement par une composition à parts lisibles. |
| 13 | F1 | design | planche-realisations-combles-amenages-normal-pleine.jpg : « La sous-pente » s'affiche en vignette, environ trois fois plus petite que « Le palier », à toutes les largeurs ; on croit à une image cassée. Donner le même gabarit aux deux, ou retirer la photo. |
| 14 | F1 | usabilite | i-envoi-et-menu-mobile.jpg : « Votre e-mail est prêt : il reste à l'envoyer ». La demande ne part pas de la page et se perd sans messagerie configurée. Envoyer depuis la page avec une vraie confirmation ; à défaut, proposer « copier ma demande » et le téléphone au même niveau. |
| 15 | F1 | design | accueil-1366x768-haut.jpg : H1 de six lignes, « : » en fin de ligne, qui repousse les services hors du premier écran. Raccourcir, ou élargir la colonne et réduire le corps (trois lignes), pour montrer les six services à 1440x900 et au moins leurs titres à 1366x768. |
| 16 | F2 | design | planche-services-normal-pleine.jpg et planche-contact-normal-pleine.jpg : cadres de couleur épais autour des photos, du formulaire et des coordonnées, effet diapositive. Passer à un filet fin ou à un simple repère de famille. |
| 17 | F2 | design | i-sequence-chantier.jpg et planche-realisations-garage-et-piscine-normal.jpg : environ 350 px de vide entre le trait et le texte, photo moyenne, étape active signalée par le seul trait, titre voisin rogné. Agrandir la photo, rapprocher le texte, estomper les étapes inactives. |
| 18 | F2 | design | planche-accueil-reduit-pleine.jpg : en mouvement réduit, la séquence devient une liste de petites vignettes à gauche, avec les deux tiers de l'écran vides à 1440. Passer en grille ou en grandes paires photo et texte. |
| 19 | F2 | contenu | i-emboitement-fiche-filtre.jpg (rangées 3 et 4) : le filtre des réalisations n'a pas « Toiture, isolation et façade », alors que la page de ce service montre deux réalisations. Ajouter ce filtre. |
| 20 | F2 | usabilite | i-envoi-et-menu-mobile.jpg (liste à 390) et planche-realisations-normal-pleine.jpg (1024) : filtres rognés (« Construct ») sans indice de défilement ; à 1024 le sixième passe seul en pleine largeur. Faire un retour à la ligne en grille régulière. |
| 21 | F2 | design | planche-realisations-garage-et-piscine-normal.jpg : haut de fiche à 1440 avec une photo moyenne et beaucoup de vide. Sur les fiches combles et bâtiment en pierre à 768, la photo est décalée. Photo large sur toute la colonne, alignée au texte. |
| 22 | F2 | design | planche-404-normal-pleine.jpg : « Ce cadre est vide » avec deux rectangles vides, lus comme une image non chargée. Mettre une photo de chantier dans le cadre. |
| 23 | F2 | contenu | planche-realisations-annexe-bois-terrasse-normal-pleine.jpg : fiches sans commune, année ni durée ; 241 mots (controle.json, page-pauvre). Ajouter ces faits, et une présentation d'Eric Depasse sur l'accueil. |
| 24 | F3 | design | i-emboitement-fiche-filtre.jpg (rangée 1) : sur l'accueil, le bouton « Demander un devis » de l'en-tête a un double contour qui ressemble à un focus. Utiliser un contour simple. |
| 25 | F3 | design | i-emboitement-fiche-filtre.jpg (rangées 3 et 4) : après filtrage, un cadre doré entoure la grille et son vide. Le retirer. |
| 26 | F3 | contenu | planche-realisations-salle-de-bain-sous-toiture-normal-pleine.jpg : « Des chantiers voisins » se lit comme un voisinage géographique. Écrire « Réalisations proches ». |
| 27 | F1 | usabilite | R12 test de lecture en 5 s : ses services ne se lit pas sans effort au premier écran (CRITIQUE.md) |
| 28 | F1 | design | R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md) |
| 29 | F2 | contenu | R10 un segment domine la page (CRITIQUE.md) |
