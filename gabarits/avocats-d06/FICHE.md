# Fiche · avocats d06 « Le dossier annoté »

## Pour qui
- Cabinets qui publient leurs honoraires et des explications détaillées (matières, situations, questions fréquentes) : association ou cabinet de 2 à 10 avocats, particuliers et entreprises.
- Gamme : intermédiaire à haute, ton sobre et précis. Peu indiqué pour un cabinet sans honoraires publiables ni contenu rédigé.
- Parcours : lire le taux ou la situation, puis « Ouvrir un dossier » (fiche) ou appeler. Un clic depuis chaque page.

## Pages et sections
- Accueil : § 3 honoraires (ouverture), § 1 équipe, § 2 matières, § 3 suite (barème, abonnement, frais), § 4 situations, § 5 premier rendez-vous, § 6 fiche d'ouverture, § 7 mentions.
- Matières (index et 9 fiches en trois lectures : situation, procédure, coût), avocats (index et 5 fiches), honoraires, mémos, ouvrir un dossier, contact, mentions, 404.

## Composants
`Para` (§ à folio et marge), `Annot` (trait de stylo SVG), `Agrafe` (photo agrafée), `Fiche` (formulaire), `Rdv`, `Bareme`, `Ex` (pastille « exemple »), `Header` (folio du § courant), `Footer` et `KywFooter`. Mouvement : `src/motion/annot.ts`.

## Données exigées (`src/data/site.ts`)
Identité, adresse, téléphone, heures, barreau ; avocats (rôle, inscription, matières, photo) ; matières avec situations, résumé et questions ; honoraires (taux, barème, abonnement, frais, TVA) ; mémos (titre, matière, lien). Les textes de marge (`dossier`) reprennent des faits des honoraires : à mettre à jour avec eux.

## Limites
- Signature liée aux chiffres publiés : sans taux ni frais, les annotations perdent leur raison d'être.
- Densité de texte élevée, voulue ; prévoir un contenu relu.
- Formulaire de démonstration, à brancher.
- Deux portraits absents (initiales et « Portrait à fournir »).
