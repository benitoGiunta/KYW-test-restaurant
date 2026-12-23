# Anti-slop (23/12/2026)

Impeccable 4.13.20, avant → après : 18 → 18 signalements, slop 6 → 6, défauts distincts 8 → 8. Tous gardés (voir plus bas).
La passe a porté sur le texte, un fait périmé et la couture en boucle. Palette, polices, mise en page et concept inchangés.

## Changements
- Texte : héros, étapes du devis, menus, chef, devis, 404, pied et méta-descriptions réécrits (deux-points en cascade, formules creuses, « premium », « incontournable »).
- Mouvement : la couture du liseré court 5 s puis se fixe (`lisere.ts`, `DESIGN.md`).
- Fêtes et ateliers : la carte affiche tous les services du menu des fêtes (la bûche était coupée) ; prix retiré de la description, déjà dans le champ prix.

## Faits corrigés
- Atelier Future Maman : la session du 8 décembre est passée (date du jour : 23/12/2026), retirée. La session de fin janvier reste, « date communiquée par le chef » (source : `data/restaurants/toque-chez-vous/donnees.json`, date non annoncée). La donnée source garde l'ancienne date.

## Signalements gardés
- `repeating-stripes-gradient` (5) : points de couture du liseré, signature du concept.
- `italic-serif-display` (1) : « chez vous. », italique d'accent du héros.
- `low-contrast` (10) : faux positifs, le dégradé de `a.link` est un soulignement de 1 à 2 px, pas un fond.
- `tight-leading` (2) : citations composées en taille display.
