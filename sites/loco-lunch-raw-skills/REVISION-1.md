# Révision 1 · Loco (raw-skills)

13 findings F1/F2 corrigés, 0 refusé, 0 impossible (aucun F0). F3 (14 à 18) hors périmètre, non traités. Preuves : build OK, script Playwright ciblé (0 erreur console), captures et grep de `dist/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| 1 | corrigé | numéro dans l'en-tête et les CTA dès 768 px (Base, index, carte, site.css `.num`) | « 081 » présent dans `main` à 1440, 1366, 932, 844, 768 |
| 2 | corrigé | grille carrée seulement si hauteur >= 520 px ; paysage bas : photo d'abord (site.css) | 844×390 : h1 top 278 pour un cadre à 64, droite 693/844 |
| 3 | corrigé | `justify-content: safe center` | première photo à x=0 à 1100, 1200, 1280 ; 73 à 1440 |
| 4 | corrigé | trois colonnes « dès 5,50 / 6,50 / 7 € » sous 900 px | bords droits 129, 253, 378 à 390 ; 105, 207, 308 à 320 |
| 5 | corrigé | `scroll-margin-top` selon la hauteur mesurée de l'index (mouvement.js) ; index 109 → 95 px | titre à 8 px sous l'index (ancres 1 et 3, 320, 390, 1440) |
| 6 | corrigé | « Les suggestions suivent les saisons. » | grep : phrases absentes de `dist/` |
| 7 | corrigé | trois photos libres Pexels (wrap 2955819, sandwich 1647163, salade 1213710) sur l'accueil, « Photos illustratives » | capture 390 |
| 8 | corrigé | faux plan remplacé par carreau + adresse + lien | capture Infos 1440 |
| 9 | corrigé | section réseaux supprimée | grep : absente |
| 10 | corrigé | quatre valeurs, grille de 4 | capture Loco 390 |
| 11 | corrigé | photo retirée de la liste | code carte/index.astro |
| 12 | corrigé | marge haute des tarifs réduite | 1440×900 : titre « Trois prix » dans le premier écran |
| 13 | corrigé | en-tête resserré sous 360 px | nav 209/209 à 320 |
