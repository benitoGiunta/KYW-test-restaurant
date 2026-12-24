# Gabarit d04 « Schéma unifilaire »

**Pour qui** : électriciens résidentiels et petits tertiaires, segments rénovation et conformité, neuf et extension. Gamme G2.

**Parcours** : lire le schéma, choisir un départ, lire sa fiche ou la page du circuit, demander un devis prérempli (`?circuit=`). Appel et devis accessibles depuis chaque page (cartouche vertical en desktop, barre basse en mobile).

**Sections et pages** : accueil (schéma à sept départs, autres départs, conformité, bornes, avis, zone), 14 pages circuit, Conformité, Bornes, Réalisations (filtres), Devis, Contact, FAQ, Certifications et garanties, Zone, 404 (24 pages).

**Composants** : `Schema`, `Symbole`, `Ligne` (signature des pages intérieures), `Planche`, `Cartouche`, `Photo`, `Header`, `Footer`. Contenu dans `src/data/site.ts`.

**Limites** : sept départs maximum sur le schéma principal (les autres en liste) ; sous 1024 px et au tactile la fiche est la page du circuit ; schéma illustratif, sans calibre.

**Données exigées** : nom, coordonnées, horaires, services (situation et contenu compris), méthode conformité et bornes, communes, photos de chantier, avis publié.
