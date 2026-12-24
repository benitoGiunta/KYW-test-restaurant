# Anti-slop : sushi-world-namur, variante awwwards (23/12/2026)

## Mesures Impeccable 4.13.20 (total / slop / distincts)
- Avant : 18 / 0 / 7. Après : 17 / 0 / 6.

## Changements
- Texte : chute à deux-points de la réservation, « pas de ce restaurant », « part du classique et le pousse vers la fantaisie », méta Histoire et 404.
- UI : capitales espacées retirées (navigation, boutons, noms des menus, « Menu / Fermer ») ; flèches décoratives des boutons de réservation retirées.
- Mouvement : le passage du couteau au repos ne boucle plus (un seul passage de moins de 5 s).
- Qualité : interlignage de l'accroche 1,3 ; note du pied KYW à 13 px.

## Faits corrigés (source : data/restaurants/sushi-world-namur/donnees.json, carte)
- Tiger Roll cité comme roll de 8 pièces : il en compte 12. Remplacé par le California saumon avocat (8 pièces).
- « Ingrédients et allergènes indiqués pour chaque plat » (accueil, histoire, carte) : faux, 7 descriptions sur 286 citent les allergènes, 57 sont vides.

## Gardés
- `cramped-padding` « pied » : mot géant volontairement rogné.
- `low-contrast` au survol (12) : aplat en `::before` ; 0 défaut réel mesuré au navigateur (le seul écart, la ligne d'index, vient d'une barre latérale prise pour un fond).
- `.display` en capitales, slogan du client, coupes en huit tranches : DA déclarée dans DESIGN.md.
- « 8 pièces par roll, dès 5,00 € » : le prix est celui du Maki concombre (8 pièces).
