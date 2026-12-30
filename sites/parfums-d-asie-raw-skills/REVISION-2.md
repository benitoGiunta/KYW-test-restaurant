# Révision 2 · Parfums d'Asie raw-skills (réponse à REVUE-2)

Périmètre : F0 (aucun), F1 et F2. Les F3 (R4 à R8) ne sont pas traités (révision ciblée) ; R8 reste visible sur l'accueil bureau.

| id | décision | ce qui a été changé (fichier) | preuve |
|----|----------|-------------------------------|--------|
| R1 | corrigé | Au-delà de 860 px : titre à gauche, cadre carré à droite, `object-position: 92% 50%` (`global.css`) ; `sizes` adapté (`index.astro`) | captures 1440 et 1024 : deux lanternes, vases, banquettes et tables visibles ; la zone floutée n'est plus au centre (bord gauche du cadre, peu visible). Actions dans le premier écran de 900x700 à 1920x1080 ; 0 débordement de page aux 7 largeurs ; h1 dans sa colonne. Mobile inchangé (cadre 4:5) |
| R2 | corrigé | Paragraphe réécrit pour le client (`index.astro`) | `dist/` : 0 « cite le canard », nouveau texte présent |
| R3 | corrigé | Switzer 600 préchargé ; Switzer 400 et 600 en `font-display: optional` (`Base.astro`) | CLS carte 0,000 (1440, sans et avec polices retardées de 800 ms ; 390 retardées) ; accueil, salle, infos ≤ 0,012 |

Effet connu de R3 : sur une connexion très lente, le texte courant reste dans la police de repli jusqu'à la page suivante.

Build : `scripts/q.sh revision-pda-build pnpm build:site sites/parfums-d-asie-raw-skills`, réussi (5 pages).
