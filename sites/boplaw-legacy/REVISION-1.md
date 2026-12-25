# Révision 1 · Boplaw Avocats · legacy

Traité : les 8 F2 de REVUE-1.md (8 corrigés, 0 refusé, 0 impossible). Les 9 F3 n'étaient pas dans le périmètre.

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F2-01 | corrigé | légende « Coût horaire des prestations, selon l’avocat » (page honoraires) | grep dist : 1 page ; « Tarif des prestations » : 0 |
| F2-02 | corrigé | première phrase du bloc « Une approche pragmatique » retirée (`site.ts`) ; engagements retirés de l'accueil (`index.astro`) | grep dist « réparti en plusieurs départements » : 1 fois sur l'accueil, 1 fois sur la page cabinet |
| F2-03 | corrigé | titre « Le cabinet » (`index.astro`) | grep dist « Un cabinet accessible » : 0 ; capture 1440 et 320 |
| F2-04 | corrigé | plus de chapô sur les pages matière (`[slug].astro`) ; `court` reste sur l'accueil et les compétences | HTML du bandeau roulage : h1 seul |
| F2-05 | corrigé | sous 40rem, grille en deux rangées, logo 80px, boutons 44px (`page.css`) ; bouton Menu placé après les actions pour suivre l'ordre visuel (`Nav.astro`) | en-tête 97px à 320, 360, 390, 640 (avant 123) ; aucun chevauchement ni débordement ; menu s'ouvre à 320 |
| F2-06 | corrigé | classe `simple` (pages de compétences des fiches, avocats des Mentions), classe `lien` (téléphone et e-mail du cabinet dans les Mentions, lien annuaire) | aucun lien `.simple`, `.lien` ou `.faits` sous 44px sur 9 pages, 6 largeurs |
| F2-07 | corrigé | prénom composé en `span.nw` (`Entete.astro`) ; espace sécable après « Maître » dans ce h1 (`[slug].astro`) | « Jean-François » sur une ligne à 320, 360, 390, 640, 1024, 1440 ; h1 dans sa boîte |
| F2-08 | corrigé | JSON-LD `LegalService` : nom, adresse, téléphone, e-mail, géo ; sans horaires ni note (`Base.astro`) | présent sur les 24 pages construites |

Build : 24 pages. Contrôle métier : 0 ALERTE ; les montants restent sur la seule page honoraires. Sloplint (accueil, cabinet, fiche, honoraires) : 0 FAIL. Pas de QA complète ni de revue 2.
