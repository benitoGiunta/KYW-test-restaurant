# Révision 2 · raw-skills · INCORЯECT

Périmètre : F0, F1, F2 de REVUE-2.md (F0 : aucun). Build `pnpm build:site` OK. Vérification ciblée (Playwright sur `dist/`, mouvement actif, 3,5 s d'attente avant capture) : accueil à 360, 390, 412, 768 x 1024, 1024 x 768, 1440 x 900 : 0 débordement ; 0 erreur console.

| id | décision | changement (`src/styles/global.css`) | preuve |
|---|---|---|---|
| R22 | corrigé | sous 768 px, `.entete:focus-within { top: 0; }` | Maj+Tab après défilement, 390 et 720 x 450, accueil, carte, Venir : les trois liens à y = 0 (avant : -44) ; sans focus, en-tête de retour à -44 |
| R23 | corrigé | `mask-image` sur `.scene__photo` : bord bas fondu sur 35 % (mobile et tablette portrait), bord gauche fondu sur 30 % (à partir de 768 px) | captures : plus d'arête à travers le titre aux 6 tailles |

Ordre de focus sous 768 px (point à vérifier de R22) : logo, La carte, La maison, Venir, Réserver, alors que la navigation s'affiche au-dessus du logo. Non changé : l'ordre reste cohérent, tout est visible au focus, et déplacer la navigation dans le DOM toucherait aussi le bureau.

Limites : le contraste du titre n'a pas été remesuré (le fondu remplace des pixels de photo par le fond sombre). `:focus-within` laisse aussi l'en-tête complet après un toucher sur « Réserver », tant que le focus y reste (comportement non mesuré).

F3 non traités (hors périmètre) : R18, R19, R20, R21, R24, R25. La pastille de R25 se voit moins depuis le fondu, sans changement de sa règle.
