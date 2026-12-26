# Imagerie : actifs du client (entreprise-generale-v2)

Étape 1c, 24/12/2026. 64 photos de `photos/` (index.json) décrites, mesurées et triées dans `actifs.json`.
Mesures par sharp (largeur, poids, variance du laplacien à 1000 px, luminance, bandes blanches, logo, empreinte 8×8),
regard sur 6 planches de 12, recadrages contrôlés sur 3 planches et une planche des coins bas droits.

## Décisions de méthode

- **Logo de l'entreprise** (sceau vert « D E / Depasse Eric / 0479 25 26 16 ») incrusté en bas à droite de 29 photos
  (garage-piscine-05 à 08, sanitaire-01 à 08, terrasse-04 à 08, transformation-01 à 08, exterieur-06 à 08,
  direct-2592). Détecté par les pixels vert vif du quart bas droit ; retiré par une coupe de toute la largeur au-dessus
  du sceau (1,45 × sa hauteur détectée, pour emporter le texte circulaire), vérifié sur la planche des coins : plus
  aucune trace. Sur sanitaire-01 à 03 (309 px de large) le sceau couvrait le quart inférieur : il reste 309 × ~350 px.
- **Bandes blanches** : exterieur-06 et transformation-02 (haut 120 px, bas 17 px), transformation-01 et 03 (gauche
  86 px, droite ~70 px) : coupées puis `trim()`.
- **Coupes de désencombrement** : annexe-02 (piquet de nichoir à gauche), annexe-05 (câbles rouges, sacs et terre en
  bas), exterieur-01 (bac noir à gauche), exterieur-02 (arrosoir, tuyau et terre à droite), exterieur-03 (perceuse et
  seau), garage-piscine-08 (bâche et meule à gauche), terrasse-04 et 07 (camionnette lettrée et passant en haut),
  transformation-03 (planches au premier plan), sanitaire-07 (seau au sol).
- **Phase** appliquée strictement : terre nue, étiquettes sur les vitrages, sol en panneaux bruts, membrane drainante
  apparente ou panneau de chantier = `en_cours`. Conséquence : **aucune photo de construction neuve n'est « finie »**
  (maison à baie cintrée : menuiseries posées mais abords en terre). Ces photos se légendent « clos et couvert »,
  « gros œuvre et menuiseries », jamais « maison terminée » ou « clés en main ».
- **Netteté** : règle du rôle (sous le 1er quartile de la collection, variance 2534, ou < 80) → 16 photos `floue`.
  Le quartile est relatif : annexe-01, terrasse-01 ou neuf-05 sont lisibles en vignette mais ne vont pas en grand format.
- **Doublons** : direct-2593 = cadrage vertical d'annexe-05, direct-2594 = cadrage vertical de neuf-02 (champ
  `doublon_de` ; une seule des deux par page). transformation-01 et 03 ont une empreinte quasi identique (distance 2)
  parce que c'est le **même point de vue avant / après** de la grange : paire avant-après exploitable, pas un doublon.
- **Droits** : toutes « publiées par l'entreprise sur son site, accord à demander hors maquette » : aucun tiers, aucune
  exclusion pour droits.
- **Visages** : aucun visage reconnaissable (ouvriers de dos ou lointains sur garage-piscine-04, exterieur-08,
  transformation-02 ; reflet du photographe dans le miroir de sanitaire-06, non identifiable).

## Comptes

- 64 actifs : 35 `realisation`, 29 `chantier` ; 18 `fini`, 46 `en_cours`.
- 34 recadrages (`photos/recadrages/`, WebP q82, jamais agrandis) ; 3 `exclure_grand_format` (neuf-06 encombré et flou,
  renovation-02 309 px et floue, transformation-07 cartons et câbles au centre) ; 16 `floue` ; 12 basse résolution
  (largeur_max 200 à 600 px : garage-piscine-01 à 04, renovation-01 à 05, sanitaire-01 à 03).
- **Grand format possible** (ni floue ni exclue, largeur_max ≥ 1200) : 29 photos, 
  (annexe-05, exterieur-01, 04, 05, garage-piscine-08, terrasse-02, 03 ; + exterieur-04).

Par service (une photo peut en servir plusieurs) : construction-neuve 21, exterieur 18, interieur 16, extensions 11,
renovation 11, toiture-facade 4.

Par chantier (unité de diversité, 23 chantiers) : maison-brique-baie-cintree 9, garage-et-piscine 8,
annexe-brique-foncee 5, salle-de-bain-sous-toiture 5, annexe-bois-terrasse 4, abords-pierre-bleue 4,
combles-amenages 4, maison-brique-claire 3, allee-brique-orange 3, batiment-en-pierre 3, sdb-vasques-bois 2,
terrasse-gabions 2, jardin-avant-escalier 2, et 10 chantiers à une photo (sdb-douche-vitree, sdb-meuble-fonce,
cuisine-ilot, pavage-muret-brique, terrasse-composite, ouverture-mur-porteur, sol-carrele, pavage-gros-plan,
piece-sous-toiture-baie, longere-brique).

## Services faibles ou sans photo

- **Toiture, isolation et façade** : 4 photos, aucune de couverture en cours ni de toiture vue de près ; seules
  transformation-02 (isolation de façade en cours), transformation-03 (parement pierre, petite), transformation-08
  (longère, toiture neuve vue de la rue) et annexe-08 (détail de bardage). Pas de photo prise ailleurs : composition
  typographique, schéma de paroi ou détail en dessin.
- **Aménagements intérieurs** : 16 photos mais toutes ≤ 1200 px utiles (sanitaire-05 seule à 1200 ; direct-2592 700 ;
  renovation-* 200 à 600) et la plupart avec sol brut : jamais en bandeau pleine largeur, vignettes et grilles serrées.
- **Rénovation** : la paire avant / après de la grange (transformation-01 → 02 → 03) est le meilleur récit, mais en
  677 px de large : curseur avant-après en colonne, pas en plein écran.

## Portraits

**Aucun portrait disponible** (Eric Depasse, fondateur, sans photo dans donnees.json ; aucun visage reconnaissable).
Une direction « patron » ou « équipe » ne peut pas reposer sur une photo : signature typographique, citation, ou photo
à demander au client (à reporter dans `a-demander-au-client.md`).

## Les 6 photos les plus fortes pour une ouverture (une par direction au plus, chantiers distincts)

1. `neuf-01` (1200 px) : façade à grande baie cintrée, la plus spectaculaire ; légende « clos et couvert », pas « fini ».
2. `photos/recadrages/annexe-05.webp` (1400 px, fini) : annexe bois et terrasse claire, ciel nuageux.
3. `photos/recadrages/garage-piscine-08.webp` (1400 px, fini) : piscine et plage claire.
4. `terrasse-02` (1500 px, fini) : terrasse dallée, gabions et claustra bois, lumière franche.
5. `exterieur-04` (1500 px, fini) : marches et palier en pierre bleue, façade en moellons (ouverture « matière »).
6. `photos/recadrages/transformation-08.webp` (1200 px) : longère en brique rénovée, toiture neuve (ouverture
   « rénovation »).

Réserves pour une direction « chantier » ou « process » : `photos/recadrages/exterieur-07.webp` (1600 px, contre-jour
d'échafaudage), `neuf-04` (coffrage d'arche, 1200 px), `annexe-06` (portique rouge, 1500 px),
`photos/recadrages/garage-piscine-06.webp` (dalle coulée, 1600 px). Ne jamais ouvrir deux directions sur la même photo.

## Planches

Planches de contrôle (non commitées, régénérables) : `python3 scripts/planche.py <sortie>.png <12 photos>` sur
`photos/*.webp` (regard) et `photos/recadrages/*.webp` (après recadrage).
