# d03 « Jusqu'au bouclage » : Concept Card et système

## Concept Card
- Idée : les neuf jalons de `expertises[cession].deroule` sont neuf arcs d'un anneau ; il se ferme sur « closing ».
- Métaphore : le cercle qui se referme au bouclage. Verbe de mouvement : boucler. Émotion : le chemin est connu.
- Moment : le neuvième arc se remplit, « closing » au centre. Étalon : carlfinance (parcours cédant lisible).

## Système
- Palette : vermillon #C8361A (aplat, accent), blanc, encre #1C1310, filet #F0B3A4. Sur l'aplat : h1, numéros, boutons.
- Typo : Instrument Sans (google, un fichier variable, 400 à 700) ; titres 700 à -0,015em, texte 400.
- Grille : axe central (h1, anneau, bande), puis 12 colonnes ; `.duo`, `.rangee`, `.temps`, `.colonnes`. Radius 0.
- Imagerie : portraits N&B (associés sur l'accueil, onze sur /cabinet) ; sinon schéma.
- Mouvement (M2, phase 2) : remplissage au scrub, section épinglée ≤ 150 vh à 1440 ; à 390 IntersectionObserver
  sur les jalons, sans épinglage ; mouvement réduit et sans JS : anneau fermé (état par défaut du composant).

## Mouvement (phase 2, tenu)
- Verbe : boucler. Signature : `[data-motion="anneau"]` (moteur `src/motion/gsap.ts`, fonction `anneau`). f (0 à 9)
  pilote `--r` de chaque arc (`@property`, bande = trait sur l'arc médian, `pathLength 1`, dashoffset `1 - r`).
  ≥ 768 : scène collante 100svh (en-tête dans son padding), piste `::after` de 120vh (course mesurée 120 vh), scrub 0,5,
  0 → 9 sur 95 % de la piste. 0 % : vide, « Préparation · réflexion stratégique » ; 50 % : 4 pleins, le 5e en cours,
  « Action · recherche d'acquéreurs » ; 100 % et repos : fermé, « Jusqu'au closing ».
  < 768 : pas d'épinglage ; l'anneau se remplit une fois à l'arrivée (1,6 s), et chaque jalon de la liste porte un
  mini-anneau (rempli jusqu'à son rang) dont l'arc courant se remplit à l'entrée (`data-motion="jalon"`).
- Survols : bouton, la couleur d'encre se remplit de gauche à droite (0,4 s) ; lien, le soulignement se resserre ;
  carte d'anneau (rangées), toute la carte cliquable, l'anneau se referme arc après arc (45 ms d'écart), aussi au focus.
- Repos : pas de mouvement au repos (brief sobre, conseil financier) ; la vie passe par la signature et les survols.
- Mouvement réduit et sans JS : anneau fermé, « Jusqu'au closing », aucune piste, mini-anneaux pleins jusqu'à leur rang.

## Wireframes
```
ACCUEIL                      /expertises            /expertises/[id]
[en-tête blanc]              h1 + approche          h1 + résumé | anneau grand
███ h1 centré ███            Transactions           jalons Préparation | Action
███  anneau  ███             o  o  o  o             cas / opérations du type
blanc : sous-titre [CTA]     Conseil financier      avant de commencer | atouts
jalons 1-4 | 5-9 + CTA       o  o  o  o             autres anneaux
3 anneaux réduits / 3 cas
3 associés / invitation

/etudes-de-cas               /cabinet               /contact      /proposition         404
h1                           h1 | anneau 5 arcs     h1, arc |     h1, 3 arcs | form    anneau
anneau 2-3 arcs | cas ×9     5 titres de méthode    formulaire    (vous, société,      ouvert
registre 28 opérations       11 personnes, atouts   bureaux       besoin)              + accueil
```

## Test de généricité
L'anneau porte les mots du déroulé de Closing et se ferme sur le mot de son approche : aucun autre cabinet ne peut
le reprendre sans ces données.

## Consignes de construction
- h1 plus grand texte, métier + Namur ; téléphone en en-tête (V1) sur toutes les pages : socle + Base.
- Portraits : `Portrait.astro` borne à `largeur_max` (≤ 320 px), alt = `sujet`.
- Aucune durée, prix, délai ; « sans engagement » seul ; FUSACQ avec libellé complet et « chiffre déclaré ».
- Labellisation : texte de Thierry Dehout seul ; atouts toujours précédés de `atouts_intro`.
- Révision 1 : numéros 1 à 9 sur les arcs, libellé du jalon courant le long du cercle (textPath, extérieur, ≥ 768) ; arc vide = contour, arc plein = bande. Appel final en aplat (texte blanc, 5,2:1) ; logo en encre.
- Aucune ligne verticale à puces ; premier écran dans l'axe ; méthode (cinq titres) sur /cabinet.
