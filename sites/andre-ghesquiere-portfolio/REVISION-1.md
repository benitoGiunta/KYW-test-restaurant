# Révision 1 · portfolio · André & Ghesquiere (REVUE-1)

Liste traitée : F0 (aucun), F1 (R1-1), F2 (R1-2 à R1-5). Les F3 sont hors de cette révision ciblée.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1-1 | corrigé | `scroll-margin-top` sur `[id]` remplacé par `html { scroll-padding-top }` (`src/styles/base.css`) | Maj+Tab à 1440 et 390 sur accueil, matières, avocats : 0 focus sous l'en-tête (top min 72). Ancres après clic et en accès direct : 72 |
| R1-2 | corrigé | « droit patrimonial » ajouté à la phrase du hero (`src/pages/matieres.astro`) | grep `dist/` |
| R1-3 | corrigé | « cette aide est gratuite ou partiellement gratuite » (`src/pages/matieres.astro`) | grep `dist/` |
| R1-4 | corrigé | troisième phrase du hero : « Julie André et Blaise Ghesquiere, barreau de Namur-Dinant. » (`src/pages/index.astro`) | à 1440x900, 1024x600 et 390x844, phrase et boutons dans l'écran, pas de débordement |
| R1-5 | corrigé | TVA BE 0817.612.901 sur la ligne de Julie André (`src/data/site.ts`, `src/pages/mentions.astro`) | grep `dist/` ; source : pied du site actuel (`site-actuel/textes/accueil.txt`) |

Build réussi ; contrôle métier : 0 ALERTE. Image OG inchangée (les textes qu'elle porte n'ont pas bougé).

À vérifier (`a_verifier`) :
- aucun numéro de TVA trouvé pour Blaise Ghesquiere ;
- `data/avocats/andre-ghesquiere/donnees.json` dit encore qu'aucun numéro TVA n'est publié (non modifié ici) ;
- l'adresse (343 boîte 4) diffère de celle du site actuel (317).
