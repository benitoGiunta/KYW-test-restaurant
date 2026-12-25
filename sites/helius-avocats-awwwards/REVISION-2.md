# Révision 2 · Helius Avocats · awwwards

Liste traitée : F1-1 et F2-1 de `REVUE-2.md` (aucun F0). Les F3 sont hors de cette révision ciblée.

| id | décision | ce qui a été changé | preuve |
|---|---|---|---|
| F1-1 astre perdu après navigation | corrigé | `src/motion/ombre.ts` : arrivée fixe `A0` (plus de cumul de la baisse), rappel de l'intro à 0,01, une heure déjà visée (`viserHeure`) prime sur l'intro | Cadran à l'écran, 1440 et 1120 : `--a` = 0,2500 et écart astre/anneau 1,0 px au chargement direct, après 3 allers-retours Honoraires, via Cabinet, via Matières et au retour arrière |
| F2-1 décalage d'en-tête 960 à 1151 px | corrigé | `src/styles/site.css` : `:root { --header-h: 7.25rem }` ; `scroll-margin-top: 1rem` sur les éléments focalisables ; `src/motion/setup.ts` : une zone de texte focalisée est ramenée en entier sous l'en-tête | 960, 1024, 1100 : `scroll-padding-top` 116 px = en-tête, `.matiere__tete` collant à 132 px ; Maj+Tab sur Rendez-vous (960, 1024, 1100, 1440, 390) : 0 élément sous l'en-tête ; Matières : 0 |

Reste connu : sur l'accueil, les deux portraits (605 à 685 px de haut) passent en partie sous l'en-tête au Maj+Tab à 700 px de haut. C'est F3-5, non traité.

Build réussi, contrôle métier sans ligne ALERTE, 0 erreur console. Aucun texte du premier écran modifié : image OG inchangée.
