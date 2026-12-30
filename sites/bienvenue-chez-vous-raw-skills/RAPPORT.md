# Bienvenue chez vous · variante raw-skills · rapport QA

Site de 4 pages (accueil, carte, maison, infos) et une 404. Build et liste de livraison : passent. Détail : `CONTROLE.md`.

## Corrigé en phase 3
1. Glyphes « ↗ » remplacés par une icône SVG (R21).
2. Titres des pages carte et maison remontés dans les 500 premiers pixels (R18).
3. Transition de page : le texte de la nouvelle page n'apparaît plus sous le titre en mouvement.
4. Mobile : créneaux horaires sur une ligne, nom des box non coupé.

## Signalé, non modifié
- axe sur la 404 (relevé de la passe de captures) : note du pied KYW à 4,36:1 (minimum 4,5). Paquet `@kyw/footer`, jamais surchargé par un site.
- Audit : « tirets » sur infos = plages horaires (typographie voulue) ; robots.txt et sitemap présents dans `dist/`.

## Éléments manquants (à fournir par le restaurant)
- Prix du menu du mercredi : annoncé à la réservation.
- Adresse e-mail à confirmer pour l'afficher.
- Photos de la salle et de la terrasse ; photo du logo en haute définition (ou fichier vectoriel).

## Placeholders
Aucun contenu inventé. Mention unique « Maquette KYW, certaines données sont illustratives » au pied.
