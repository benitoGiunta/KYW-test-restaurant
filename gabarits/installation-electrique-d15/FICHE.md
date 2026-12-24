# Fiche · installation-electrique-d15 « Vantaux ouverts »

## Pour qui
Électricien résidentiel et petit tertiaire qui travaille avec des architectes et des particuliers qui construisent ou transforment, et qui a de belles photos de chantiers (surtout d'éclairage). Gamme : sur mesure, sobre. Parcours : voir une pièce éclairée, parcourir les réalisations, décrire le projet (formulaire) ou appeler, en un clic depuis chaque page.

## Sections et pages
- Accueil : vantaux (titre, photo, identité), chantier mis en avant, constellation de réalisations, architectes et constructeurs, garanties et conformité, formulaire court.
- Neuf et extension, Éclairage et domotique, Réalisations (+ une fiche par chantier), Autoconstruction, Projet, Contact et zone, Questions, Garanties, Conformité, 404.

## Composants
Vantaux (signature, sur toutes les routes), Constellation, Services, Photo, Liens, Appel, Header et menu replié sous 1100 px, pied de page KYW, rideau à deux battants entre pages.

## Données exigées
Identité, téléphone, adresse, horaires ; services avec prestations incluses ; au moins 8 réalisations photographiées (une photo par route, ratio libre) ; méthode, forfaits (facultatifs), garanties, FAQ. Tout est dans `src/data/site.ts` (export `maquette` : textes, photo et titre des vantaux par route).

## Limites
- Repose sur la qualité des photos : une seule grande image par écran d'ouverture.
- Titres de vantaux courts (5 lignes au plus) ; la chasse est mesurée pour Panchang 800 (`src/lib/chasse.ts`), à refaire si la police change.
- Formulaire de démonstration, aucun envoi réel.
- Accord du client requis pour les photos avant toute mise en ligne hors maquette.
