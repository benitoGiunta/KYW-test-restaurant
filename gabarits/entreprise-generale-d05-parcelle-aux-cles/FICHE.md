# Gabarit d05 : De la parcelle aux clés

## Pour qui
- Entreprise générale résidentielle qui a des photos de gros œuvre (terrassement, fondations, dalle, élévation, façade) et veut montrer qu'elle sait mener un chantier dans l'ordre.
- Gamme G3 ; segments clé sur porte, neuf sur plan, extension ; ambiance claire, pédagogique, rassurante.
- Parcours principal V1 (rendez-vous sur place), secondaires devis (V2) et appel (V6). En un clic depuis chaque page.

## Pages et sections
- Accueil : ouverture, six étapes (terrassement à façade), avant le chantier, maison à la baie cintrée, rendez-vous.
- Les étapes, Réalisations, Services, Rendez-vous, Devis, 404.

## Composants
Cordeau, Etape, PhotoLegende, Avant (onglets, accordéon en mobile), Baie, RendezVous, Formulaire (mailto), Header, Footer.
Signature : la ligne de craie qui claque à chaque étape (`src/motion/cordeau.ts`).

## Données exigées
Tout est dans `src/data/site.ts` : entreprise (nom, adresse, téléphone, e-mail, horaires, TVA), services, réalisations
avec photos, `etapes` (texte, travaux au dossier, 1 à 2 photos par étape), `baie`, `avantChantier`. Les dimensions des
images sont déclarées dans `dimensions`. Une version 960 px de la photo d'ouverture est attendue (`-960.webp`).

## Limites
- Sans photos de gros œuvre par étape, le gabarit perd sa raison d'être.
- Pas de mouvement au repos (choix). Formulaire sans serveur : il prépare un e-mail.
