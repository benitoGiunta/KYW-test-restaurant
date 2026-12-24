# Révision 2 · portfolio · Christine Paermentier & Aline Comps

Révision ciblée (F0 : 0, F1 : 1, F2 : 0). Build `pnpm build:site` sans erreur.

| id | décision | ce qui a été changé (fichier) | preuve |
|---|---|---|---|
| R1 (F1) | corrigé | Seuil d'empilement porté à 580 px (`signature.css` : `min-height: 581px` / `max-height: 580px` ; `matchMedia` de `panneau.ts`). Sous 375 px de large et de 581 à 620 px de haut, texte de situation à 1rem (sinon le titre de l'affiche 04 passait encore 11-12 px sous l'en-tête à 320×581 et 360×581). `DESIGN.md` mis à jour. | Playwright sur `dist/` : 375×548, 320×568, 720×501, 960×540, 1280×505, 1280×560, 375/720/960/1280×581, 320×621, crans 0 à 6 : rien sous l'en-tête, rien sur le sommaire, rien de masqué, pas de débordement horizontal. 320×581, 320×600, 360×581, 360×600, 360×621, 374×581, 375×581, crans 4 à 6 : titre à 15 px au moins sous l'en-tête, liens à 16 px au moins au-dessus du sommaire. |

F3 (P8 à P13) : hors périmètre, non traités.
