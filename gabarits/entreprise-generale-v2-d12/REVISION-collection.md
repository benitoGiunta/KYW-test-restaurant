# Révision finale · entreprise-generale-v2-d12 (revue de collection, 24/12/2026)

Entrée : section « d12 » de `data/portfolio-entreprise-generale-v2/REVUE-COLLECTION.md` (3 F1) et défaut commun 3
(fiches sans récit). Défauts communs 1, 2, 4 à 8 : d12 n'y est pas cité. Preuves : `<scratchpad>/entreprise-generale-v2-d12rf/`
(`acc.mjs`, captures `acc-<taille>-<o>.png`, planches `pl1440.png`, `pl2.png`, journal `.logs/entreprise-generale-v2-d12rf-acc*.log`).

## 1. F1 design : image de départ trop petite, « à Malonne » un écran plus bas : fait
Dans le système (outremer, titre aux deux bords, verbe « agrandir ») :
- La scène ne part plus d'une fenêtre de 46 % : le cadre 4/3 entier est visible dès l'arrivée. Il montre l'arche coffrée
  (neuf-04) agrandie 1/0,46 fois autour du point fixe 73,9 % / 9,8 %, toujours calée sur le cintre de neuf-01.
- ≥ 1100 px : « Construction neuve » en haut ; la façade à fond perdu à gauche ; « à Malonne » juste à droite du haut
  de l'image ; légende, texte et bouton groupés dans la même colonne.
- Mesures, cadre visible à o = 0 (avant : 362 × 271 à 1440) :
  - 1440 × 900 : 924 × 693 px, soit 64 % de la largeur. « à Malonne » à y 169, sous « Construction neuve » (bas à 172), et non plus à 800. Bouton à y 833–882.
  - 1280 × 800 : 807 px, soit 63 %.
  - 1024 × 768 : 615 px, soit 60 % ; titre d'un seul tenant au-dessus de l'image.
  - 768 × 1024 et 390 : pleine largeur.
- `scrollWidth` égal à la largeur de l'écran partout.
- Mouvement réduit : la façade entière occupe le même cadre.

## 2. F1 créativité : l'arche passe à 25 % de la course : fait
Le passage occupe maintenant toute la course (pilotée par `--o`, en CSS) :
- Le cintre s'ouvre sur la baie posée (masque elliptique centré sur l'intrados, o 0,06 → 0,4).
- Pause.
- La brique apparaît autour (o 0,5 → 0,92).
- Pendant tout ce temps, le cadre recule jusqu'à la façade entière (échelle 2,17 → 1, o 0,2 → 1).
- Trois étapes sont nommées sur l'image, d'après les sujets d'actifs.json : 1 Coffrage et armature de l'arche · 2 La baie cintrée, menuiseries posées · 3 La façade en brique. L'étape active est soulignée ; en mobile, seule l'étape active s'affiche.

Preuve sur `pl1440.png`, 1440, aux positions 0 / 25 / 50 / 75 / 100 % de la course : coffrage seul ; cintre ouvert sur la baie ; brique arrivée, cadre encore serré ; façade presque entière ; façade entière. Les cinq vues diffèrent. En mobile, la course dure jusqu'à ce que l'image ait presque quitté l'écran (0,85 de sa hauteur), au lieu du tiers : à mi-course, la baie posée est visible (`acc-390x844-0.5.png`). Cela répond aussi au F2 n° 12 du jury p3.

Limite connue : pendant le passage, neuf-01 est vue agrandie au-delà de `largeur_max`, jusqu'à 2,17 fois sur la seule baie au début. Le rendu est doux, pas pixelisé. Au repos (o = 1), la photo s'affiche à 924 px, sous sa limite de 1200.

## 3. F1 contenu : fiches sans récit : fait, dans la limite des données
- Nouveau fichier `src/data/faits.ts` : trois faits par chantier (Ouvrage, Matériaux, Le chantier). Ils sont tirés mot pour mot des sujets d'actifs.json et du texte de donnees.json.
- Ils s'affichent en liste `dl` sous le chapeau, dans la colonne de tête de chaque fiche.
- Aucune commune, année, durée ni demande du client : ces champs valent `null` et la charte interdit de les inventer. La forme « lieu, point délicat » demandée par le jury n'est donc pas appliquée telle quelle.
- La demande au client est ajoutée dans `client/a-demander-au-client.md`.

## Contrôle
Voir `qa/controle-revision.json` (résultat recopié dans ETAT.md). `apercu.png` recopié (1440 × 900, o = 0).
