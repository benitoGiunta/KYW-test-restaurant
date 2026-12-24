# État (phase 3 sur 3, construction-3, 24/12/2026 : terminé)

## Fait
- Phase 1 : gabarit d13 adapté, 17 pages, favicon, OG, grep déontologie propre.
- Phase 2 : signature (lamelles, sommaire à 10 colonnes, rideau, entrée) vérifiée ; sommaire indicatif en mouvement réduit ; titres de bloc h2 remis à l'échelle ; états (appui, champs, message de formulaire) ; menu du téléphone (Fermer, Échap, toucher à côté) ; pastille « Appeler le cabinet » sur Rendez-vous ; 320 x 568 ; pied 1rem ; CSS mort du gabarit retiré.
- Contrôles ciblés : accueil et 17 pages à 1440, 390, 320 (dont mouvement réduit), 0 débordement, 0 erreur console, clics d'en-tête OK ; build OK ; grep § 9 : seules des occurrences d'encodage d'URL (lien OpenStreetMap de contact).

## Reste
- QA faite (voir RAPPORT.md). Revue indépendante et publication : hors de cette passe.
- Pièges pour les contrôles : sur l'accueil, les titres « trop larges » viennent des copies des lamelles (masquées) ; cliquer un lien `tel:` en Playwright bloque les clics suivants sur la même page.

## Décisions et hypothèses
- Adresse : BCE (Chaussée de Charleroi 63/002), à confirmer ; l'ancienne adresse du site n'est affichée nulle part.
- Pas de « spécialiste » : « domaine de prédilection » pour famille, divorce, pénal.
- Pas de JSON-LD d'horaires ni de géolocalisation.
- Phrases générales des huit matières sans texte du cabinet (et divorce par consentement mutuel / désunion irrémédiable) : à faire relire en revue.
- Photo de Namur : auteur et licence inconnus, à vérifier avant mise en ligne réelle.
