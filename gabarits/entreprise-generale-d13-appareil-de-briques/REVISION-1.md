# Révision 1 · entreprise-generale-d13-appareil-de-briques

Entrée : `JURY-1.md` (note du critique 6,65, une F1, huit F2, cinq F3). Date : 22/12/2026. Les corrections sont faites
dans le système du gabarit : appareil en demi-brique, joints de 8 px, palette brique, pierre bleue, encre et lin,
Bodoni Moda et Instrument Sans. La direction n'a pas changé.

Les preuves sont des captures ciblées en mouvement réduit, bureau 1440 et mobile 390 (accueil, fiche
`maison-brique-baie-cintree`, Réalisations, devis), plus un contrôle fonctionnel Playwright
(`.logs/rev1-d13-fonctions.log`) et un serveur local sur le port 4531, arrêté depuis. Sur les 8 captures : débordement 0,
erreur JS 0. Build final OK (`.logs/rev1-d13-build.log`, 13 pages, 4,9 Mo).

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 design | Prolonger l'appareil sous le hero | **fait** | Il y a un second mur (`Mur` avec `texte`) aux mêmes joints, dans le prolongement du hero. Il porte la carte h2 « Matières » (double), 4 briques matière (gros plan et étiquette), la carte h2 « Services », 6 cartes service (lien vers `/devis/?type=<id>`), une brique « Réalisations », la carte h2 « Entreprise » (double) et 2 cartes de garantie (BCE avec TVA, accès à la profession). Les rangs alternent 4 et 3 et grandissent avec le texte. L'ancien bloc de cartes, la liste et la grille `deux` ne sont plus sur l'accueil. Capture `d-home` : le mur va sans rupture du nom au devis. Mesure sur l'accueil : 2 murs, 11 et 16 briques. |
| 2 | F2 design | Appareil sur la fiche projet | **fait** | La fiche est un mur au grand module (`plein = 3`) : une brique lin porte le h1, la ligne de données et le texte, la photo maîtresse est une boutisse double, et les autres photos en paysage suivent en rangs décalés. Les portraits restent sous le mur, non recadrés. Les images sont en `position: absolute` pour que leur taille intrinsèque ne gonfle pas le rang (premier essai : rang de 710 px). Capture `d-fiche` : rang de 230 px. |
| 3 | F2 design | Briques vides couleur mortier | **fait** | Les demi-briques, les briques de remplissage et les briques nues des flancs du devis portent un gros plan de matière tiré des photos du client (`textures` dans `site.ts` : brique, pierre bleue, bois, pierre), pris en rotation sous un voile de mortier à 35 %. Le point de la texture pierre a été déplacé (`70% 92%`) parce qu'un objet sombre se lisait comme un trou. Captures `d-home`, `d-real`, `m-home`. |
| 4 | F2 design | Module unique et étiquettes de 10 px | **fait** | L'accueil a deux boutisses doubles de plus : « Demander un devis » et la photo maîtresse « Bardage bois et terrasse ». Il y a toujours au plus une double par rang. Taille mesurée de `.legende` et `.sous` : 14 px au bureau, 13 px au mobile (12 px auparavant). |
| 5 | F2 contenu | Commune, année, surface et durée sur les fiches, filtre par commune | **fait** | `fichesExemple` dans `site.ts` : le dossier ne donne aucune de ces valeurs. Elles s'affichent avec la marque « Titre, texte et données d'exemple » (`d-fiche` : « Construction neuve · Profondeville · 2020 · 180 m² · 10 mois », espaces insécables). Un dossier réel prend le pas sur ces valeurs (`r.commune ?? exemple`). Un groupe de filtres « Commune » marqué `exemple` est ajouté, avec `?commune=` en paramètre. Mesure : `?commune=Floreffe` garde 9 photos sur 25. |
| 6 | F2 contenu | Même sous-titre sous les quatre matières | **fait** | Chaque brique matière affiche l'usage de sa matière, pris dans `matieres[].texte` (des données existantes, rien d'inventé) : « Maçonnerie en blocs et en briques », « … pierre bleue, pavages et marches », « Ossature bois, bardage et terrasses », « … pierre et bâtiments anciens ». `Echantillons.astro` n'était plus utilisé et a été supprimé. |
| 7 | F2 usabilité | Champ fichier « Choose Files » | **fait** | L'input natif est invisible mais reste focalisable dans un libellé-bouton « Joindre des photos ou des plans » (pointillé, soulèvement au survol, contour au focus), avec une liste en français mise à jour au `change`. Test : « 2 fichiers : a.jpg, b.pdf ». Nom accessible de l'input : « Joindre des photos ou des plans ». |
| 8 | F2 contenu | Aucun délai de réponse | **fait** | Ligne sous le chapo : « Réponse sous cinq jours ouvrables, visite du chantier offerte. » avec la marque `exemple`, parce que `devis.delai_reponse` est null. Une valeur réelle du dossier la remplacerait. Capture `d-devis`. |
| 9 | F2 design | Briques vides au mobile, rang nu au-dessus du devis | **fait** | Le flanc du haut est masqué sous 1024 px et le formulaire suit directement le mur (`m-home`). Les demi-briques mobiles portent la texture (correction 3). `appareil.ts` gagne un **linteau** : une brique pleine largeur qui tombe sur un rang décalé vide prend tout le rang, au lieu de produire un rang de remplissage (demi, vide, demi). Hauteur de l'accueil mobile : 4750 px avant le linteau, 3986 px après. Au bureau, rien ne change (aucune brique pleine largeur). |
| 10 | F3 usabilité | Intitulés des filtres | **fait** | « Matière », « Travaux », « Commune » en petites capitales, avec `aria-labelledby` sur chaque groupe. |
| 11 | F3 design | « Préparer l'e-mail » ne change que de couleur | **fait** | `.btn:hover` reçoit translateY(-3px) et l'ombre des briques. Mesure au survol : `matrix(1, 0, 0, 1, 0, -3)`. |
| 12 | F3 contenu | Horaires en double sur le devis | **fait** | La ligne a été retirée de `devis.astro`. Le pied de page la garde. Mesure : 0 paragraphe « Bureau » dans `main`. |
| 13 | F3 technique | Poids des images de Réalisations | non fait | Le mur a déjà un `srcset` (720w + original) et les `sizes` sont maintenant calculés selon le module (25 vw, 33 vw ou 50 vw). Une variante de 360 px coûterait plus d'une ligne (génération sharp de 25 photos). Le jury 2 doit mesurer le poids avant de trancher. |
| 14 | F3 collection | 404 commune de la collection | non fait | Elle est hors du gabarit et doit être signalée à la session de collection. Le `404.html` propre au gabarit existe et n'a pas été modifié. |

## Points à surveiller au jury 2

- Les textures se répètent sur quatre motifs. Le bois, en chevrons, reste le plus visible.
- La photo « Marches en pierre bleue » figure deux fois sur l'accueil : dans le hero et comme échantillon.
- Les rangs de cartes de service grandissent avec le texte. À 1024 px, vérifier la hauteur du rang « Aménagements
  intérieurs », qui porte 164 caractères dans une seule brique.
- Non capturés : le montage animé (mortier) du second mur et de la fiche, et le Flip d'une brique de l'accueil vers une
  fiche, dont la cible `img[data-photo]` est maintenant dans le mur. Le code de `mur.ts` traite déjà tous les `.mur`.
