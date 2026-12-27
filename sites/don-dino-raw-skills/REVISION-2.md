# Révision 2 · Don Dino · raw-skills

Portée : F1-1 et F2-1 de REVUE-2 (aucun F0). Les F3 sont hors consigne.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | décalage -2rem porté par `.esprit__legende` au lieu de `.esprit__service`, annulé sous 900 px (`src/styles/site.css`) | haut de légende - bas d'image = +8 px à 360, 390, 768, 900, 1024, 1280, 1440, 1920 ; légende dans la section (≥ 60 px de marge) ; capture 1440 : « En salle » lisible sur le bois ; débordement 0 |
| F2-1 | corrigé | spaghetti `max={2000}`, `sizes="(min-width: 900px) 80vw, 170vw"` (`src/pages/index.astro`) ; pizzaïolo `sizes="(max-width: 699px) 250vw, 100vw"` (`src/pages/maison.astro`) | pixels utiles / servis ≤ 1,04 sur les 16 mesures (390 en 2x : spaghetti 0,91, pizzaïolo 0,88 ; 360 en 2x : 1,04 et 0,88) |

Écart à la revue : 250vw au lieu de 210vw pour le pizzaïolo. Avec 210vw, l'écran 360 en 2x recevait encore 1600 px pour 1767 utiles (1,10).

Coût : LCP de `/maison/` à 390 px (2x, CPU x4, 4G lente, deux passes) 1,60 à 1,62 s avec le fichier 2000 px (159 Ko en AVIF). Accueil 0,97 s.

Build : `pnpm build:site` OK (5 pages).
