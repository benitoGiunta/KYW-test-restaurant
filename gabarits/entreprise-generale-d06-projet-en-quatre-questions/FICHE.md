# FICHE d06 « Projet en quatre questions »

## Pour qui
- Segments : entreprises générales résidentielles (construction, rénovation, extension, toiture, intérieur, extérieur) qui veulent des demandes de devis préqualifiées.
- Gamme : artisan à PME locale ; fonctionne avec peu de photos.
- Parcours : quatre questions (travaux, commune, logement, surface) qui remplissent un bon de demande, puis envoi par e-mail préparé ; appel direct en un clic depuis chaque page.

## Sections
Accueil (bon et fiche, deux voies, projets comparables, suite, TVA et permis), Services (6, lien `/?type=<id>`), Réalisations, TVA et permis, Contact (envoi, fiche, FAQ), L'entreprise, 404.

## Composants
`Bon` (questions, envoi), `Fiche` (bon imprimé, frappe, Modifier), `Barre` (rappel au défilement), `Envoi` (mailto), `Photo`, `Header`, `Footer` (KYW).

## Limites
- Le bon exige JavaScript (repli : téléphone et page contact).
- Envoi par `mailto:`, sans serveur ni accusé de réception.
- Communes reconnues : Namur, Hainaut, Brabant wallon (liste à relire) ; ailleurs « à confirmer ».
- Menu mobile sur deux lignes avec ces six entrées.

## Données exigées
Nom, adresse, téléphone, e-mail, BCE ; services avec ce qu'ils incluent ; règles des vérifications (permis, TVA) validées ; photos de chantiers par type, avec droits et légendes ; contenu dans `src/data/site.ts` et `src/data/bon.ts`.
