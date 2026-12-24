# Critique des directions · consultants-gestion · tour 2 (2026-12-24)

**Verdict global : OK** (15 OK, 0 à reprendre, 0 à remplacer). Aucune reprise d'auteur ne suit : le constructeur applique les « Consignes » ci-dessous ; elles priment sur le texte du cahier quand les deux se contredisent.

Historique : tour 1, A_REPRENDRE (d02, d03, d04, d05, d06, d07, d09, d10, d11, d13, d14, d15) ; tour 2, OK.

## Contrôle automatique

`matrice-diversite.py consultants-gestion` : 0 FAIL, 0 WARN. Aucune direction `A_REMPLACER`.

## Constats d'ensemble

- Les reprises du tour 1 sont appliquées (mécaniques, fonds, pitchs, étalon de d09, méthode sur `/cabinet` dans les 15 cahiers).
- Test de copie refait sur les captures étalons (haut, et milieu de page pour les mécaniques reprises) : plus de direction qui reprenne à la fois fond, place du titre et mécanique. d02 reste proche de press-stripe pour le seul geste « tirer un objet ».
- Les quinze étalons sont notés ≥ 7,5.
- Les défauts restants sont des contradictions internes, des tailles qui ne tiennent pas à 1440×900 et des contrastes : tous corrigeables à la construction.
- À surveiller au jury, sans bloquer : d11 (complément qui bascule, effet de titre rotatif très répandu) et d14 (schéma de ligne) sont les deux signatures les plus faibles. d14 suppose plusieurs bureaux, d05 trois associés avec portrait.
- Limite du dossier : les fiches d'expertise peu documentées restent sous `mots_min` ; ne rien écrire pour les remplir.
- Planche des heros (règle 10) : vérifier en priorité d09, d14 et d15 (trois papiers presque identiques, séparés seulement par la composition).

## Par direction

### d01 · Registre des opérations : OK

Preuve : registre mono clair sans recouvrement avec atoutcapital ; trois états lisibles ; réserves du tour 1 recopiées dans le cahier. Aucune consigne nouvelle.

### d02 · Chemises de dossiers : OK

Preuve : le tiroir vu de dessus sur carton gris-bleu n'est plus la rangée de press-stripe. Réserves : une inclinaison de 55° écrase le texte des onglets à environ 57 % de sa hauteur ; le h1 « Cession » coiffe aussi deux levées de fonds et une acquisition.

Consignes :
- Aucun texte d'onglet sous transformation 3D : empilement par décalage et échelle en 2D, ou onglets redressés face au lecteur ; nom du client en 14 px au moins, sans déformation, à 1440 et à 390.
- h1 : « Transmission et levée de fonds à Namur : neuf dossiers » (au lieu de « Cession d'entreprise à Namur : les dossiers bouclés »).

### d03 · Jusqu'au bouclage : OK

Preuve : aplat vermillon et anneau dans l'axe, loin de carlfinance et des planches de d12. Réserves : neuf libellés longs sur `textPath` débordent de leur arc et sont à l'envers en bas du cercle ; arc plein blanc et arc vide rose (#F0B3A4) se distinguent mal en image fixe.

Consignes :
- Aucun libellé sur `textPath` : les arcs portent les numéros 1 à 9 ; le jalon en cours s'écrit à l'horizontale au centre de l'anneau ; la liste complète des neuf jalons est lisible à côté ou dessous.
- Arc vide : simple contour blanc de 1 à 2 px ; arc rempli : bande blanche pleine. Les captures 0, 50 et 100 % se distinguent en vignette de 320 px.

### d04 · La main passe : OK

Preuve : noms fixes, filet témoin, 150 vh ; seul partage vertical clair et sombre de la collection. Réserves : le h1 traverse les deux fonds ; le framboise #C2285B sur nuit n'atteint qu'environ 3:1.

Consignes :
- Le h1 est posé sur un fond unique (bandeau clair au-dessus du partage) ou chaque moitié a son encre propre ; aucun mot à cheval sur les deux fonds, à 1440 et à 390.
- Le verbe en framboise fait 24 px au moins ; aucun texte courant en framboise sur la moitié sombre.

### d05 · Trois associés : OK

Preuve : trois portraits bord à bord sous un h1 à gauche, plus d'escalier de juxtapose. Réserve : des portraits de 480 × 640 px, les noms et le h1 ne tiennent pas dans 900 px de haut.

Consignes :
- Chaque portrait occupe un tiers de la largeur sur 60 svh au plus (`object-fit: cover`, visage entier) ; h1, trois noms et trois visages sont visibles sans défiler à 1440×900 et à 390×844.

### d06 · Onze et des chiffres : OK

Preuve : trois états distincts au défilement, damier noir sans carte arrondie. Réserves : 6 × 200 px ne fait pas « bord à bord » à 1440 ; trois rangées de 267 px sous un h1 dépassent l'écran.

Consignes :
- Grille centrée de 1 200 px au plus, marges au même noir ; aucun portrait agrandi pour combler.
- Au premier écran à 1440×900 : h1 et au moins deux rangées entières, aucun visage coupé (le h1 peut occuper deux cases de la grille).
- Le chiffre de la case agrandie reste plus petit que le h1.

### d07 · Où en êtes-vous : OK

Preuve : quatre bandes d'aplat, plus de poteau ni de crème ; vignette unique. Réserve : la couleur du texte des bandes n'est pas fixée ; le blanc échoue sur le jaune et passe mal sur le vert et le vermillon.

Consignes :
- Questions et texte en encre #141414 sur les bandes vermillon, verte et jaune ; en blanc sur la bande bleue ; 4,5:1 au moins pour tout texte de moins de 24 px.

### d08 · Proposition en une phrase : OK

Preuve : phrase à trous sur outremer, distincte de mercury et de la bande indigo de d13. Réserve : une phrase en 40 px sur trois lignes ne peut pas occuper « plus de la moitié de l'écran » (deux consignes du cahier incompatibles).

Consignes :
- h1 72 px, phrase 48 à 52 px, interligne 1,6 au moins, quatre lignes ou plus à 1440 ; la phrase occupe au moins 40 % de la hauteur (remplace « 40 px » et « plus de la moitié ») ; champ e-mail et bouton visibles sans défiler.

### d09 · Nom en marge : OK

Preuve : nom vertical sur toute la hauteur, étalon raggededge comparable, aucun jeu de mots. Réserve : violet #6B3FA0 sur nuit #17151C donne environ 2,5:1, sous le seuil même en très grand.

Consignes :
- Sur les chapitres nuit, le nom et tout texte violet passent en violet clair #B08FE0 ; #6B3FA0 seulement sur ivoire.
- Le nom est visible et entier dès 0 % ; pour un nom de dix caractères au plus, sa colonne fait 200 px de large au moins à 1440 (lettres couchées) : c'est ce qui sépare la vignette de d14 et d15.

### d10 · Le rapport de gestion : OK

Preuve : feuillet sur kraft annoté à l'encre rouge ; vignette désormais distincte de d01 et d14 ; ni vidéo ni cas glissants de wearecollins. Réserve : les « très grands chiffres » de l'annexe contredisent la règle du h1 le plus grand.

Consignes :
- Les chiffres de l'annexe restent plus petits que le h1 (h1 80 px, chiffres 72 px au plus à 1440).
- Au premier écran, l'entourage rouge et la flèche sont visibles à 1440×900 et à 390 ; le trait rouge fait 3 px au moins pour se voir en vignette.

### d11 · Cinq atouts : OK

Preuve : phrase fixe et compléments entiers, noir et vert, sans encrage mot à mot ; distinct de la mosaïque noire de d06. Réserve : h1, phrase, complément long en grand et compteur doivent tenir ensemble.

Consignes :
- h1, phrase fixe, complément entier et compteur visibles ensemble à 1440×900 et à 390×844, pour le plus long des cinq atouts ; aucun complément tronqué.

### d12 · Roadshow : OK

Preuve : gris pierre sombre, titre collé et rangée horizontale, distinct d'oci et du tiroir clair de d02. Réserves : `art_direction` donne un rayon de 4 px alors que les consignes exigent des angles droits ; #7FC6E0 sur #5E6B73 donne environ 3:1.

Consignes :
- Rayon 0 sur les planches.
- L'accent #7FC6E0 ne sert à aucun texte de moins de 24 px sur le fond #5E6B73.

### d13 · Carnet d'acquéreurs : OK

Preuve : fond clair et bande indigo, plus de partage vertical ; destination unique `/expertises/acquisition` ; plus de formulaire V7. Réserve : le premier écran dit trois fois « reprendre une PME » (h1, sous-titre, question géante), et l'action du héros (inscription) laisse l'entretien au second plan.

Consignes :
- La question « Vous souhaitez reprendre une PME ? » apparaît une seule fois au premier écran ; le sous-titre se réduit à « Recevez dans votre mailbox des profils d'entreprises susceptibles de vous intéresser. », placé contre le champ e-mail.
- h1 : « Conseil en acquisition d'entreprise à Namur » (sans « Reprendre une PME »).
- « Demander un entretien » est un bouton visible dans l'en-tête à 1440 et à 390.

### d14 · Place des Célestines : OK

Preuve : ligne tracée et grand panneau, plus de rail daté. Réserves : « au repos le panneau revient à Namur » contredit l'état 100 % ; fond #F3EEE3 quasi identique à celui de d15 ; le pitch de galerie promet « proche de chaque dirigeant ».

Consignes :
- En fin d'épinglage, le panneau reste sur Watermael-Boitsfort, ligne complète.
- Le panneau de station est un aplat vert-de-gris foncé #2F6F69, texte blanc, d'au moins 40 % de la hauteur du premier écran ; le nom de commune reste plus petit que le h1.
- Dans `directions.json` et la galerie, `pitch_galerie` : « Le cabinet depuis Namur et ses autres bureaux, parcourus station après station. »

### d15 · L'arche qui s'ouvre : OK

Preuve : papier plein, serif et arche, plus aucune bande de barberhauler. Réserve : une arche à 60 % de la largeur (864 px) ne peut pas montrer « le portrait entier » 3:4, haut de 1 152 px.

Consignes :
- L'arche grandit jusqu'à 100 svh moins l'en-tête de haut, au rapport 3:4 (remplace « 60 % de la largeur ») ; à 100 %, visage et épaules entiers, phrase d'approche à côté.
- À 0 %, l'arche montre les yeux de David Franeau (pas seulement le ciel ou la veste).
