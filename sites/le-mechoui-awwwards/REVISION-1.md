# Révision 1 · Le Méchoui · awwwards (ciblée F0-F2)
F0 : aucun. Corrigés : R1-01 à R1-11 (11/11).
- R1-01 : `.page-titre .split-line { padding-top:.18em; margin-top:-.18em }` ; capture x2 390 px : « À propos » porte son accent (1440 : même règle, non recapturé).
- R1-02 : style en ligne retiré, `.index a` retrait gauche = axe + 1,4 rem sous 760 px ; mesuré : texte à x = 72 px à 390 et 320 px, pas de débordement.
- R1-03/04 : « maison de quartier », « appelez la maison », « Appelez avant de venir », « demandez-les au téléphone » supprimés ; titre/méta « Commander en ligne » (nav inchangée).
- R1-05 : slogan = « couscous, tajines et grillades à la carte » ; « la broche fait le reste » retiré ; méta 404 sans « broche » (h1 404 gardé : image de marque).
- R1-06 : SplitText `aria:'none'` (engine/reveal.ts) : aria-label du #mashwi absent (null).
- R1-07 : pied du site en `<div>` ; seul `kyw-footer` reste footer de page.
- R1-08 : « À emporter ou livré, commande en ligne ». R1-09 : légende corrigée. R1-10 : notes de coulisse retirées. R1-11 : « des légumes ».
Vérifs : grep des anciennes phrases = 0 ; rebuild q.sh OK. Non rejoué : axe complet.
