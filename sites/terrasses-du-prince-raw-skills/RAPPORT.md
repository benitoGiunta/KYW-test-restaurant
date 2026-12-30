# Rapport QA : Les Terrasses du Prince, variante raw-skills (30/12/2026)

## Corrigé en phase 3
- Accueil à 1440 et 1280 : le h1 était sous le premier écran ; la scène « mur » tient maintenant dans l'écran.
- Maison : titre réduit (92 à 88 px), bas à 495 px ; photo remplit sa colonne.
- Images : `sizes` relevés sur les cadrages hauts (agrandissement à 768 sur la maison).
- Carte : filtre par plat ou ingrédient, « Entrées » repliée, mentions de comptage « lignes » retirées.
- Accueil : prix des formules plus petits que leur nom ; phrase parlant « de ce site » retirée.

## Contrôles
Détail R1 à R22 dans `CONTROLE.md`. Build et `verifier-livraison.mjs` passent ; aucune erreur console, aucun débordement.

## Ce qui manque ou reste illustratif
- Plan d'accès : schéma stylisé, pas une carte à l'échelle (lien vers le plan réel).
- Menus des fêtes à emporter non repris (millésime non établi).
- Aucun statut ouvert/fermé ni fermetures exceptionnelles (inconnus).
- Mention « Maquette KYW, certaines données sont illustratives » en pied de chaque page.

## Réserves
- Transition vers la carte : léger chevauchement titre/chapeau pendant le mouvement.
- Socle D : seules les skills Emil Kowalski ont été téléchargées (phase 2).
- LCP et audit complet non remesurés après les corrections (mesure d'avant : LCP mobile 1,7 s, CLS 0).
