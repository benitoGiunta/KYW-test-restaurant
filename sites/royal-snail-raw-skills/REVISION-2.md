# Révision 2 · La Table du Royal Snail (raw-skills), réponse à REVUE-2.md

Aucun F0.

| Id | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F1-A | corrigé | les 4 `public/og/*.jpg` régénérées par `og.mjs` (nouveau) : titres actuels, Cormorant et Instrument Sans du site, colonne de texte de 500 px, accueil sur `03-table-salle-interieur.jpg`, La table cadrée à `100% 45%` | bord droit du texte à 459, 498, 462, 568 px pour un cercle à 624 ; polices chargées ; les 4 images de `dist/` ouvertes : titres entiers, pas de croissant gris |
| F2-A | corrigé, sauf limite de source sur la carte | `sizes` : La table `(min-width: 600px) 1000px, 180vw` ; Carte `(min-width: 900px) 600px, 100vw` | agrandissement (scale 1,1 inclus, largeur mesurée après animation) : La table 0,84 à 390 DPR 2, 0,78 à 1440 DPR 1, 1,00 à 1440 DPR 2 ; Carte 0,97, 0,93 et 1,49 à 1440 DPR 2 ; `scrollWidth` égal à la fenêtre |

Reste : les verres de la carte à 1440 DPR 2 restent agrandis 1,49 fois, car l'original ne fait que 800 × 532 px (`data/restaurants/royal-snail/photos/`). Il faudrait une photo plus grande du client.

F3 non traités (hors liste). Pas de QA complète : à la revue suivante.
