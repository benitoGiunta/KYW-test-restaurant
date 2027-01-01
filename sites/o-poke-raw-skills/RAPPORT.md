# Rapport QA · O'Poké raw-skills

Build et contrôle de livraison : OK, 5 pages (`dist/o-poke/raw-skills/`). Détail : `CONTROLE.md`.

## Corrigé en phase 3
- Accueil bureau : grand vide entre le titre et le bandeau.
- Carte bureau : moitié droite vide (ouverture et vedette).
- Infos : horaires coupés en mobile, table étroite en bureau, adresse répétée.
- Sauces : vide au-dessus de la roue.
- 404 : titre trop bas.
- Deux boutons Commander sur le même écran ; survol absent sur le lien de la page courante.
- Accord « Nems végétariens ».

## Illustratif ou placeholders
- Photos de bols (bandeau et trois recadrages) : image générique, marquée « Photo d'illustration » à l'écran (accueil, carte, sauces) et dans les textes alternatifs.
- Mention « Maquette KYW, certaines données sont illustratives » (pied KYW).
- Aucun texte de remplissage.

## Éléments à demander au restaurant
- Photos de vos bols et de votre comptoir.
- La composition des poké bowls.
- La réservation, si vous en prenez.
- Le prix de l'« Arizona original thé vert et miel 50 cl » : 3,90 € (Boissons) et 3,80 € (Boissons asiatiques) sur la carte actuelle ; marqué « prix à confirmer ».
- Vente à emporter, livraison et repas sur place : signalés par une source tierce ou non confirmés ; le site ne mentionne que la commande en ligne sur Takeaway.com.

## Restes connus (hors site)
- `@kyw/footer` : note en #6b787d sur #fbfaf8, contraste 4,36 (seuil 4,5), signalé par axe. Non surchargé (règle du dépôt).
- axe : le pied du restaurant et le pied KYW forment deux repères `contentinfo`.
- Socle D (Refero, web-typography, Modern Web Guidance) non utilisé ; skills Emil et lint DESIGN.md seulement.
