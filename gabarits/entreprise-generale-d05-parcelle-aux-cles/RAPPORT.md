# Rapport : d05 De la parcelle aux clés

Concept : comment une maison se fait, étape par étape, chaque étape tracée au cordeau de craie.

## Contrôles (phase 3)
- Audit : 0 FAIL, 2 WARN (robots.txt et sitemap, sans objet sous `base`).
- 7 pages à 1440 et 390 px : 0 erreur console, pas de débordement, axe 0 violation. Tabulation sur l'accueil : focus toujours à l'écran.
- QA build (avant corrections) : LCP mobile 1656 ms, CLS 0.
- Corrigé : photos recompressées (Réalisations 3,3 Mo vers 2,8 Mo), légende répétée sur l'accueil, en-tête mobile sur deux rangs au lieu de trois, « 01 Terrassement » sur une ligne à 1440.

## Placeholders (à confirmer par le client)
- Textes d'étape, titres et textes de réalisations, réception des travaux et autres éléments marqués « exemple » à l'écran (`illustratif` / `placeholder` dans `site.ts`).
- Regroupement des photos en réalisations par ressemblance ; communes absentes si non connues.

## Ce qui manque
- Photos en haute définition pour `garage-piscine-01` à `04`.
- La photo d'ouverture revient à l'étape 01 de l'accueil : une seconde photo de terrassement réglerait ce doublon.
- Envoi réel des formulaires.

## Leçons structurelles
- `audit.mjs` se lance sur l'URL servie, pas sur le dossier `dist/` d'un gabarit à `base` (sinon 404 sur tous les liens).
- La 404 capturée sur une URL inexistante est celle de la racine `dist/` : contrôler `<gabarit>/404.html`.
