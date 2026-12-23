# Gabarit d13 « Câble à la borne »

**Pour qui** : installateurs de bornes de recharge, avec photovoltaïque et électricité générale autour ; segments énergie et tertiaire / PME (particuliers, copropriétés, entreprises). Gamme G2. Ambiance décidée, moderne, claire.

**Parcours** : principal, suivre le câble (audit, pose, mise en main), choisir son lieu (domicile, copropriété, entreprise), demander un devis borne. Secondaire : questions et conformité. Devis et appel accessibles depuis chaque page (en-tête, barre basse en mobile).

**Sections et pages** : accueil (parking plein écran, scène du câble épinglée, mise en main, pour qui, questions, garanties, devis), bornes particuliers, bornes entreprises, photovoltaïque, FAQ, réalisations, devis, garanties, zone, conformité, services, 404 (12 pages).

**Composants** : `CableScene` (signature), `TeteCable` (signature des pages intérieures), `MiseEnMain`, `Faq`, `Garanties`, `DevisForm`, `Photo`, `Header`, `Footer`. Contenu dans `src/data/site.ts`.

**Limites** : la scène est pensée pour trois étapes exactement ; épingle seulement à partir de 1200 x 790 px (colonne avec fil en dessous) ; les positions des cartes et le tracé sont calés sur une scène 1200x750, à revérifier si les textes s'allongent ; les vues de la mise en main sont des schémas, pas des captures d'application.

**Données exigées** : nom, coordonnées, horaires, trois étapes de pose par lieu, fonctions de la borne, questions fréquentes, services, garanties, zone, photo large d'une borne posée, photo d'un tableau, photo d'une borne détourable (détourage fait à la main, polygone), photos de réalisations.
