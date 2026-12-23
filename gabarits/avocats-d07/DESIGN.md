# Gabarit avocats d07 · Roue des situations

## Concept Card
- Idea: on choisit ce qui vous arrive, le site range le droit derrière.
- Metaphor: la roue à dates d'un tampon dateur qu'on tourne cran par cran.
- Signature: la roue des 23 situations publiées par le cabinet ; cran central agrandi, aplat de fond par famille, panneau (matière, question de la FAQ, avocats, rendez-vous). Phase 2 : Draggable + Inertia, snap par cran (recette « drag avec inertie » de patterns.md).
- Emotion: ne plus avoir peur d'appeler.
- Motion verb: tourner (crans, rotation sur un centre situé à gauche ; l'entrée tourne de 90°).
- Screenshot: aplat ciel (1re situation), pastilles paille et menthe des crans voisins sur l'arc, roue en slab noir, « J'ai commis une infraction de roulage... » au cran central, panneau blanc à droite.
- Étalon: https://d.law/ (outil en ouverture, couleur franche, bouton visible). Plus vivant que lui : la couleur suit la situation.

Territoires écartés : (b) le formulaire du tribunal à cocher (froid) ; (c) la porte de cabinet qui s'ouvre par matière (portable, sans ancrage).

## Système
- Palette : ciel #9CC9E8, paille #F3D46B, menthe #9FD8B5, encre #1C1C1C, blanc #FFFFFF. Un seul aplat à la fois (ouverture et pages de situation). Texte toujours encre (≥ 9:1 sur les trois aplats).
  - Accueil et pages de situation (revue de collection, 23/12) : un aplat par situation en rotation ciel, paille, menthe (1re = ciel), chaque cran tourné change la couleur ; pastille de l'aplat de chaque cran sur l'arc (bureau), carte voisine à son aplat (mobile) ; « Trois choses à faire » et « Qui paie l'avocat ? » reprennent l'aplat choisi.
  - Matières (index, pages) : aplat par famille, paille : circulation, pénal, créances et contrats ; ciel : dommage corporel, responsabilité médicale, assurances ; menthe : construction, bail et voisinage, famille.
- Typo : Bespoke Slab 500/700 (Fontshare) titres et roue, -0.01em ; General Sans 400/500 (Fontshare) texte, 17 px, interligne 1.55.
- Grille : ouverture 5/7 (roue / panneau), puis 12 colonnes, cartes 4/4/4 ; gouttière clamp(16px, 4vw, 48px).
- Radius : 16 px panneaux et cartes, 999 px boutons et pastilles. Filets encre 2 px. Aucune texture, aucun pictogramme.
- Images : portraits N/B du cabinet recadrés en pastilles rondes.
- Motion : une seule famille d'ease du moteur ; la roue tourne 90° à l'entrée, oscille de 2° toutes les 6 s tant qu'on n'a pas touché ; étapes qui s'empilent ; reduced motion : liste verticale, panneau sans animation.

## Wireframes
```
Accueil · Roue (S12, outil d'abord)          Étapes (cartes empilées)
+--------------------------------------+    +--------------------------------+
| HEGER      Matières Cabinet  [RDV]   |    | h2            [ 1 trouver    ] |
| h1 Qu'est-ce qui vous arrive ?       |    |                 [ 2 demander ] |
| situation -1   | [matière]           |    |                   [ 3 l'acte ] |
| SITUATION ●    | Question FAQ ?      |    +--------------------------------+
| situation +1   | réponse             |    Aide : deux cartes 6/6
|  (arc) [▲][▼]  | avocats  [RDV][Tel] |    Équipe : pastilles en rang (7)
|                | horaires, assist.   |    Honoraires : liste à filets
+--------------------------------------+    Pied : coordonnées + KYW
390 : liste horizontale à snap, panneau dessous, barre basse (assistante 64 px, Appeler, Rendez-vous)

Situation : aplat, h1 = la phrase, panneau blanc 7 col + colonne « autres situations » 5 col
Matière   : h1, résumé, situations (liens), sous-matières en lignes, FAQ repliée, avocats
Cabinet   : avocats en cartes 4/4/4 puis assistantes, valeurs en 2 colonnes, publications en lignes
Honoraires: table à filets (taux, proportionnel, frais, TVA) + 2 cartes d'aide
Rendez-vous : formulaire 7 col, à préparer 5 col (exemple)
```

## Test de généricité
Sans le nom, restent les 23 situations à la première personne publiées par le cabinet ; la roue est vide sans ces phrases. Changé après le test : pas de hero « accroche + photo » (le titre est une question courte, la roue est le visuel), pas de trois cartes d'expertises, pas de bleu et or.

## Décisions
- Pas de préchargeur (l'outil doit être utilisable tout de suite).
- Aucun délai, prix de premier rendez-vous ni acceptation de l'aide juridique : inconnus au dossier.
- Contenus illustratifs marqués « exemple » : étapes, documents à apporter.
- Mobile : pas de Draggable (le snap natif suffit et ne bloque pas le défilement vertical) ; inclinaison des crans au défilement.
