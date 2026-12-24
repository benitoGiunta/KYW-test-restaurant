# d09 « Rénovation par lots » : fiche

## Pour qui
- Segments : rénovation et mise en conformité, neuf et extension.
- Gamme : G2. Parcours principal : devis rénovation (V2) ; secondaire : appel (V1).
- Électricien qui veut rendre un gros chantier lisible, avec des photos nettes de ses propres ouvrages.

## Sections
Accueil : établi des quatre objets, lots 01 à 04 (scène collée en bureau), conformité, avis, autoconstruction, FAQ, devis, pied.
Pages (15) : accueil, lots (tableau, lumière, réseau, énergie), conformité, autoconstruction, réalisations, tarifs, devis, FAQ, certifications (hors navigation), zone, contact, 404.

## Composants
`Etabli`, `Objet`, `Postes`, `CaseLot`, `Tete`, `Conformite`, `Avis`, `Faq`, `Fiche`, `DevisForm`, `Header`. Contenu dans `src/data/site.ts`.

## Limites
- Quatre objets exactement : la scène, le rail mobile et le devis sont dessinés pour quatre lots.
- Chaque objet demande une photo frontale nette et un détourage (ou un recadrage rectangulaire).
- Formulaire de devis en démonstration (aucun envoi).
- La scène n'existe qu'à partir de 1024 px avec mouvement ; ailleurs les lots sont empilés.

## Données exigées
Entreprise et coordonnées, horaires, zone, services répartis en quatre lots, quatre photos d'objets, réalisations avec photos, étapes et documents de conformité, forfaits publiés, FAQ, au moins un avis sourcé (sinon étiqueté exemple).
