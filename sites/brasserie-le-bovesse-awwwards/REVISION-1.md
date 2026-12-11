# Révision 1 · Brasserie Le Bovesse · awwwards
Corrigés : F1-1, F1-2, F2-1, F2-2, F2-3, F2-4. Refusés : 0. F3 non traités (hors liste).
- F1-1 : six noms recopiés de donnees.json (gratin, grenouilles x2, grillés, grill, grecque) ; grep dist : 0 occurrence des fautes.
- F1-2 : `.mur__grille` en `role="region" tabindex="0" aria-label` ; axe à 390, 768, 320 : 0 violation.
- F2-1 : plage du hero au repos remontée sur la voûte et les baies (66 % / 10 % / 28 %) ; portrait du serveur en `verre: true`, plage sur le plateau (50 % / 78 %). Non vérifié en capture (hypothèse de cadrage d'après la photo source).
- F2-2 : phrase de la véranda sans « vue sur l'avenue » ; chapeau « Cinq assiettes de la maison » ; grep : 0 occurrence.
- F2-3 : pied du site en `<section aria-label="Contact et horaires">` ; un seul `<footer>` (kyw-footer) ; axe : plus de landmark dupliqué, pas de `region`.
- F2-4 : lien « Réserver une table » de la carte en inline-block, min-height 24 px (mesure non refaite à 768).
Rebuild via q.sh : OK.
