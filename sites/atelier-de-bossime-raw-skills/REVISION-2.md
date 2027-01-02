# Révision 2 · L'Atelier de Bossimé (raw-skills) · revue passe 2

Révision ciblée : 0 F0, 1 F1, 2 F2. Les F3 ne sont pas traités.

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| F1-A en-tête mobile superposé | corrigé | Sous 400 px, la navigation passe sur une seconde rangée (`src/styles/global.css`) | 320, 340, 360, 399, 400, 640, 641 px, 5 pages : 0 chevauchement |
| F2-A débordement à 320 px | corrigé | Sous 360 px : h1 d'accueil plafonné à 11,5vw, tableau des horaires resserré (`global.css`) | `scrollWidth` = 320 ; h1 et cellules dans l'écran (accueil, Venir) |
| F2-B logo mobile 64 x 21 px | corrigé | Sous 640 px, logo sans les sous-lignes (`src/assets/logo-court.png`, `components/Entete.astro`), lien haut de 44 px | cible 112 x 44 sous 400 px, 96 x 44 de 400 à 640 px |

Hauteur de l'en-tête : 101 px sous 400 px (57 px auparavant), 57 px de 400 à 640 px.

Build : réussi (5 pages). Pas de QA complète (révision ciblée).
