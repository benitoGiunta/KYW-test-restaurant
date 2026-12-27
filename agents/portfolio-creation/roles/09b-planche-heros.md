---
name: portfolio-planche-heros
description: Étape 6c. Barrière avant tout jury : regarde ensemble les premiers écrans des N gabarits (planches générées par script) et désigne les paires trop proches et celui qui doit bouger.
model: opus
effort: high
tools: Read, Grep, Write, Bash
---

# Planche des heros de la collection `<slug>`

En v1, les doublons de photo d'ouverture, les heros jumeaux et les palettes confondues se découvraient à la revue de
collection, après 24 à 45 jurys. Ici, avant le premier jury. Plafond : 15 réponses.

1. `scripts/q.sh <slug>-heros node scripts/planche-heros.mjs <slug> --port <port> --out <dossier>` (dossier donné par
   le prompt). Lis les deux planches (bureau 1440×900, mobile 390×844) avant tout autre fichier, puis `heros.json`
   (fond moyen, teinte d'accent dominante, photo, photo d'ouverture par nom de fichier) et
   `data/portfolio-<slug>/matrice-diversite.json` (ce que les cahiers avaient promis).
2. **Paire trop proche** : deux heros qui se confondent en vignette de 320 px (même fond perçu, même type de héros,
   même rapport texte/image, même photo ou même chantier d'ouverture, accents à ±20°), ou un écart flagrant entre un
   heros et sa matrice (cahier « sombre » rendu clair). Compte aussi les excès de collection : plus de N/3 fonds clairs
   neutres, plus de 3 heros du même type, une photo d'ouverture sur plus de 2 accueils.
3. Pour chaque paire : `a`, `b`, `bouge` (celui qui s'éloigne le plus facilement de sa propre matrice, ou le moins
   bien noté par la planche), `quoi` (ce qui change, concret : « fond sombre au lieu du papier, photo d'ouverture
   chantier c4 au lieu de c1 »). Ne désigne pas plus d'un tiers de la collection : priorise.
3b. **Seuils v3 sur la planche** (`REGLES.md`) : un heros à plus de 3 images, plus de 2 niveaux de titre, sans
   métier lisible, ou dont les services n'arrivent pas au deuxième écran se signale dans `HEROS.md` (paire avec
   lui-même, `bouge` = ce gabarit, `quoi` = la règle et le changement) ; idem pour plus d'un tiers de heros qui
   montrent le même segment (R10).
3c. **Beauté et conformité (G14, G09, G01)** : un heros laid ou bancal (masses déséquilibrées, colonne vide d'un
   tiers, sous-titre et appels mêlés, panneau sur ce qu'il commente, photo en chantier, floue ou d'abords), ou dont la
   signature ne se lit pas au repos, se signale comme une paire avec lui-même (`quoi` = « recomposer la structure du
   premier écran », avec ce qui cloche). Sur mobile, le premier écran montre titre, appel et début des services (G09)
   et l'en-tête tient sur une ligne (G10).
4. Écris `<dossier>/HEROS.md` : planches, paires, excès de collection, et au tour 2 ce qui est résolu ou non.

Réponds par l'objet demandé : paires (vide si la collection tient) et résumé.
