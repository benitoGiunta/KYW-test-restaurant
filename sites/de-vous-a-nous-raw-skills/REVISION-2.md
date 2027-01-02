# Révision 2 · De Vous à Nous · raw-skills

Révision ciblée de REVUE-2.md : 0 F0, F1-1, F2-1, F2-2. Les F3 sont hors périmètre et n'ont pas été touchés.

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrigé | alpha du grain `.5` → `.06` dans `--grain` (`src/styles/site.css:10`), valeur prévue par `DESIGN.md` | pixel de la laque à 1440 : (24, 26, 26) au lieu de (80, 82, 82). Texte de `.laque` et `.pied`, 5 pages à 1440 et 390 : contraste médian minimal 5,49:1, aucun texte sous 4,5:1 ; prix de la carte au p90 : 7,06:1 au minimum |
| F2-1 | corrigé | `scroll-padding-inline: var(--g)` sur `.enfilade` (`src/styles/site.css:222`) | `scrollLeft` = 0 au chargement ; première photo et légende à x = 72 (1440) et 20 (390) ; `scrollWidth` 390 = 390 |
| F2-2 | corrigé | « Salle, véranda, terrasse » → « Salle et terrasse » (`src/pages/maison.astro:68`) | 0 page HTML de `dist/` contenant « véranda » |

Build : `pnpm build:site` réussi (5 pages).

Notes de mesure :
- Le p90 descend sous 4,5:1 sur deux éléments seulement, « Restaurant » (accueil 1440) et le bouton « Retour à l'accueil » (404). Leur médiane est conforme. Hypothèse, non vérifiée au pixel : le rectangle capturé déborde sur le fond voisin (étiquette pivotée, pourtour du bouton).
- Observation hors liste : à 1440, la galerie s'aligne sur la gouttière (x = 72), alors que le titre, borné à 1280 px, commence à x = 152.
