# Planche des heros — consultants-gestion, tour 1 (24/12/2026)

Planches : `planche-heros-bureau.png` (1440×900), `planche-heros-mobile.png` (390×844), mesures `heros.json`
(script `scripts/planche-heros.mjs`, port 5516, 84 s, 15 gabarits d01–d15). Matrice : `../../matrice-diversite.json`
(fail 0, warn 0).

## Lecture d'ensemble

La collection tient pour l'essentiel : 15 premiers écrans lisiblement distincts en vignette (registre de transactions
d01, dossiers kraft d02, cadran rouge d03, noms géants clair/sombre d04, trio de portraits d05, mosaïque sombre or d06,
bandes de situations d07, formulaire bleu d08, CLOSING vertical d09, sommaire annoté d10, manifeste vert sur noir d11,
cartes en lattes d12, inscription acquéreur d13, ligne des bureaux d14, portrait en arche d15). Types de héros
conformes à la matrice (aucun type au-delà de 3 : typo_seule 3, outil 3, les autres ≤ 2).

## Paires trop proches (3 gabarits à bouger sur 15, sous le plafond de 5)

| a | b | bouge | motif | quoi |
|---|---|---|---|---|
| d05 | d15 | **d05** | même photo d'ouverture `david-franeau` (le script la détecte, bureau et mobile) ; d05 s'écarte de sa matrice, qui promettait `photos/remy-templier.jpg` (chantier portrait-remy-templier) | Rémy Templier en premier portrait (à gauche, ou plus grand que les deux autres) ; David Franeau ne figure plus en tête de d05, il reste l'ouverture propre de d15 |
| d08 | d13 | **d13** | deux héros « outil » qui sont tous deux un formulaire sur un aplat bleu-indigo (231° / 247°, 16° d'écart) ; en mobile, la moitié basse de d13 est un bloc indigo à champs blancs, comme d08 | bande d'inscription en encre quasi noire (ou teinte hors 200–270°, p. ex. ocre/olive ~90°, libre dans la collection) ; l'indigo réservé au texte tapé et au curseur ; fond clair neutre conservé |
| d09 | d04 | **d09** | même type `nom_geant` et même fond `evolutif` promis ; d04 montre l'évolution (moitié papier / moitié encre), d09 s'ouvre sur un papier uni (#d5d0ca) qui gonfle l'excès de fonds clairs neutres | premier écran sur l'état sombre ou saturé de l'évolution (encre, ou violet 267° plein) avec CLOSING en couleur papier ; le passage au papier vient au défilement |

## Excès de collection

- **Fonds clairs neutres** : plafond N/3 = 5 ; rendus perçus en vignette : d01, d02, d04 (moitié haute), d05, d09,
  d13 (haut), d15, soit 7 (plus d10 et d14, clairs chauds). Le déplacement de d09 en ramène un ; d13 garde son fond
  mais perd l'aplat bleu. Reste 6 : tolérable si d12 est rendu vraiment sombre (voir surveillance).
- **Types** : aucun excès (max 3).
- **Photo d'ouverture** : `david-franeau` sur 2 accueils (d05, d15) — plafond non dépassé, mais paire ci-dessus.
  Les trois associés reparaissent aussi dans la mosaïque d06 (ouverture `maxime-claes`) : inhérent au métier (trois
  associés photographiés), sans confusion de vignette (fond sombre et tuiles or).

## Surveillance (non désignés, à revoir au tour 2)

- **d12** : matrice `sombre`, rendu ardoise moyenne (#979fa2 en moyenne, cartes claires). Pas un écart flagrant,
  mais un fond nettement plus sombre retirerait un clair de plus et renforcerait le trio sombre (d06, d11).
- **d04 / d15** : accents 337° / 322° (15°), haut de page identique en vignette (titre sérif léger sur crème, petit
  bouton cramoisi/prune). La moitié basse les sépare (noms clair/sombre contre portrait en arche) ; si d15 bouge un
  jour, viser un accent hors 300–360°.
- **d02 / d06** : teinte kraft 37° et or 37–44° dans la même plage, mais fonds opposés (gris clair / sombre) : sans
  confusion.

## Tour 2

Sans objet (tour 1).
