# Agrandir à la main (d09)

## Pour qui
- Segments : entreprise générale ou maçon qui réalise des extensions (annexe, garage, carport, terrasse) chez des
  particuliers.
- Gamme : indépendant ou petite entreprise au nom du patron, sans prix publiés.
- Parcours : le visiteur pose un volume contre la maison (glisser, bouton ou toucher), lit les travaux et voit les
  photos, puis appelle ou demande un devis pour ce volume. Devis et téléphone en un clic depuis chaque page.

## Sections et pages
- Accueil : plateau et réserve de volumes, quatre sections volume aux compositions distinctes, chantier, méthode, devis.
- Agrandissements (sommaire des quatre volumes, travaux, « Aussi chez nous »), Réalisations, Entreprise, Devis, 404.

## Composants
- `Plateau.astro` (glisser-déposer GSAP Draggable et Inertia, boutons équivalents, annonces aria-live).
- `Dessin.astro` et `lib/axo.ts` (axonométrie à 45° dessinée en SVG), `Photo`, `DevisForm`, `Header`, `Footer`, `Loader`.
- Contenu dans `src/data/site.ts` (export `volumes`), couleurs par volume dans les tokens.

## Accessibilité et repli
- Clavier et toucher par boutons ; à 390 px pas de glisser. Mouvement réduit : ni glisser ni rebond.
- Sans JS : tous les volumes sont posés, les sections portent le contenu.

## Limites
- Quatre volumes fixes : un métier sans extension (toiture, rénovation intérieure seule) n'entre pas dans le plateau.
  Un volume nouveau demande un dessin dans `lib/axo.ts`.
- La maison est générique, pas celle du client.
- Le formulaire prépare un e-mail (aucun envoi serveur).

## Données exigées
- Nom, adresse, téléphone, e-mail, TVA, heures de bureau, communes ou provinces desservies.
- Par volume : liste des travaux et au moins une photo avec texte alternatif (sinon le bloc dit qu'aucune photo
  n'est publiée, comme le carport ici).
- Année d'installation, expérience du fondateur, photos de chantier pour les réalisations.
