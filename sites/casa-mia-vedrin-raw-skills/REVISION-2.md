# Révision 2 · Casa Mia (Vedrin) · raw-skills

Révision ciblée de REVUE-2.md (aucun F0 ; F1 1-2 ; F2 3-6). Build OK, `verifier-livraison.mjs` OK, Playwright (mouvement réduit) : 0 erreur console, 0 débordement sur les points mesurés.

| id | décision | changement | preuve |
|----|----------|------------|--------|
| 1 | corrigé | entre 48 et 88rem, la pizza passe sous les actions, sans marge négative (`site.css`) | adresse, bouton, lien masqués à 0 % à 780×1000, 900×700, 1024×768, 1180×820, 1280×800, 1440×900 ; 1366×768 : voir note |
| 2 | corrigé | fourchette calculée sur entrées froides et chaudes (`index.astro`) | « 7 plats, de 16 à 24 € » |
| 3 | corrigé | la recherche glisse sous l'en-tête à toutes les largeurs, sauf pendant la saisie ; décalage d'ancre recalculé (`site.css`, `casa.ts`) | bas de la barre collée 148 px à 1440 et 820 (222 avant), 102 à 390 ; 12 ancres : titre 12 à 14 px sous les puces |
| 4 | corrigé | hauteur de l'arche extérieure plafonnée à 1,75 × la largeur de la salle (`site.css`) | 820×1180 : 459 × 618 px |
| 5 | corrigé | l'adresse est dans l'arche (`<address>` lisible), retirée de la colonne voisine (`infos.astro`) | 1 `address` dans `main` |
| 6 | corrigé | deux phrases (`maison.astro`) | texte relu sur le build |

Note 1366×768 : la mesure donne 25 % sur l'adresse parce que la boîte de ligne du titre déborde sur elle ; la capture montre l'adresse entièrement lisible.

Effet assumé : entre 768 et 1408 px, l'arche pizza est plus petite (260 px au plus) et commence près du pli ou dessous. En contrepartie le bouton d'appel remonte (bas à 658 px à 1366×768, F3 11 réglé à cette taille ; 1280×720 non mesuré).

F3 (7-11) non traités hors effet ci-dessus.
