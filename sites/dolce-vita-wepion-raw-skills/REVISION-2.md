# Révision 2 · La Dolce Vita (raw-skills) · réponse à REVUE-2

Révision ciblée : 0 F0, 1 F1, 2 F2 corrigés. F3 non traités (hors commande).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 titre sur l'assiette | corrige | corps du h1 `clamp(3.25rem, 6.15vw, 7rem)` et assiette à `min(92%, 760px, 78svh)` (`src/pages/index.astro`). La valeur proposée (5,6vw) passait le h1 à 81 px à 1440, sous la règle R4 de DESIGN.md (≥ 88 px). | Distance de chaque mot du h1 au liseré (anneau compris), à 901 / 1024 / 1100 / 1280 / 1366 / 1440 / 1536 : 56 / 42 / 46 / 41 / 37 / 56 / 53 px au minimum ; 390 : 72, 768 : 125, 1920 : 213. h1 88,6 px à 1440. Capture du héros à 1440 regardée avec un réglage intermédiaire. |
| F2-1 note des Scaloppine | corrige | `scaloppine` retiré de `notesFamille` (`src/data.js`) | notes présentes sur pizze, le-preferite, secondi seulement |
| F2-2 index sous filtre | corrige | `filtrer()` masque le lien d'une famille sans plat et le rétablit sur « Tout » (`src/pages/carte/index.astro`) | à 390 et 1440 : Épicé 3 liens, Végétarien 4, Signature 5, 0 lien inerte ; Tout 10 |

- `DESIGN.md` : R3 précisée (le titre déborde de sa colonne sans toucher l'assiette).
- Build `pnpm build:site` : exit 0. Aucun débordement horizontal aux largeurs mesurées.
