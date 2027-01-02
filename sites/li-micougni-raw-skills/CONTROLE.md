# Contrôle C (D5) · li-micougni · raw-skills · phase 3

Mesures Playwright (script hors dépôt) à 1440, 1280, 768 et 390 px sur les 5 pages, et relecture pleine page à 1440 et 390.

| R | État | Preuve |
|---|---|---|
| R1 | tenu | Ardoise, Arc gravé, Trois traits, Arches (DESIGN.md), visibles sur les captures |
| R2 | tenu | motifs rendus conformes à PLAN-SECTIONS.md (accueil 5, carte 7, maison 5, infos 4, 404) |
| R3 | tenu | scène ardoise pleine page à 1440×900, sans colonne vide de plus de 200 px |
| R4 | tenu | h1 accueil 100,8 px, plus gros élément du premier écran |
| R5 | tenu (corrigé) | héros agrandi jusqu'à 2,58× à 768 : `sizes` relevé ; après correction, 0 image agrandie à 1440 et 768 (accueil, carte) |
| R6 | tenu | ardoise de charcuteries au premier écran |
| R7 | sans objet | photos du lieu et des plats disponibles |
| R8 | tenu | Bespoke Slab + Switzer ; texte minimal 15 px ; héros mesuré : h1 4,4 à 7,3 (grand texte, seuil 3), chapeau 5 à 7,8, surtitre ≥ 4,5 |
| R9 | tenu | schiste, crème, brique (fonds mesurés), grain d'ardoise |
| R10 | tenu | entrée, révélation, survol des lignes ; 0 lien sans effet au survol (88 liens) ; transition vue sur 4 images ; reduced motion : captures entières peintes |
| R11 | tenu | 53 lignes : grille régulière et index collant ; 390 px : 7979 px de haut |
| R12 | tenu | 50 prix chiffrés de donnees.json retrouvés, 0 manquant |
| R13 | tenu | 3 ardoises et 3 grillades nommées avec prix sur l'accueil |
| R14 | tenu | aucun créneau incertain ; « Prix sur place » pour le menu de la semaine |
| R15 | tenu (corrigé) | horaires une fois par page ; pied allégé sur infos |
| R16 | tenu | une action pleine par écran ; numéro en très grand sur infos seulement |
| R17 | tenu | 390×844 : marque, image, h1 et « Réserver une table » visibles |
| R18 | tenu | h1 des pages intérieures entre 180 et 290 px du haut à 1440 |
| R19 | tenu | `verifier-livraison.mjs` OK, polices 58,3 Ko |
| R20 | tenu (corrigé) | voir ci-dessous |
| R21 | tenu | 0 glyphe Unicode d'icône |
| R22 | tenu | scrollWidth = largeur à 390, 768, 1280, 1440 ; le passage 390 → 800 → 390 n'a pas été rejoué |

## Relecture R20 : défauts trouvés et corrigés
- Accueil 1440 : arête verticale entre le fond ardoise et le voile de la photo : remplacée par un masque en fondu.
- Accueil 390 : ligne visible au bas de la photo (même cause) et surtitre à 2,3:1 : masque et remontée du texte réduite.
- Carte 390 : prix de « Calamars frits » passé seul à gauche : prix aligné à droite.
- La maison 1440 : titre sur 5 lignes avec « une » isolé : colonne élargie, corps réduit (4 lignes).
- Carte : erreur console « Transition was aborted » : promesses de la transition interceptées.

Tableaux, grilles, boutons, ornements au repos : rien d'autre à reprendre.

## Révision 1
- Mise en ligne : remplacer le lien « Formulaire sur limicougni.com » (Infos, `reservation.url`), qui pointe vers l'ancien site Webador.
- JSON-LD sans `openingHours` : une seule borne connue pour mardi et dimanche, le reste à confirmer.
- « Magret de canard » : 30,90 € (plats) et 28,50 € (grillades), conforme à la source, à faire confirmer par le client.
