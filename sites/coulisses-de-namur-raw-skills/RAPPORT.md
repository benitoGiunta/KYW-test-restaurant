# Rapport QA — Les Coulisses, variante raw-skills

Détail règle par règle : CONTROLE.md. Build et verifier-livraison.mjs : OK.

## Corrigé en phase 3
- Titres, noms de plats et citation en cursive qui se chevauchaient (interligne) ; réserve sous les h1.
- Carte à 390 px : prix rognés à droite (colonne de grille trop large, masquée par overflow-x).
- Formules : prix en cursive qui sortaient des cadres.
- Titre « infos » (l'adresse) remplacé par « Nous trouver à Floreffe » ; titres intérieurs dans les 500 px.
- Accueil : bouton de réservation visible au premier écran à 390 et 1440 ; image du héros mieux dimensionnée.
- Numéro géant qui débordait ; rubriques de la carte en deux colonnes au bureau ; répétition du « midi » ; meta description trop longue ; virgule mal placée dans un avis.

## Non refait ou restant
- audit.mjs et axe non relancés après correction. Avant correction : 0 FAIL ; seul défaut de contraste sur la 404 brute du serveur (pied KYW).
- Détecteur Impeccable non lancé. Socle D partiel (Refero, web-typography, Modern Web Guidance non téléchargés) ; lint design.md : 0 erreur, 4 avertissements.
- Carte mobile à 9 px du plafond de 6 000 px.

## Éléments à demander au restaurant (placeholders)
- Photos des plats et du local de Floreffe (les photos montrées viennent de l'ancienne adresse de Namur ; celle du héros sans légende de lieu).
- Prix des vins (affichés sur place).
- Plan d'accès : dessin stylisé, pas une carte réelle.
