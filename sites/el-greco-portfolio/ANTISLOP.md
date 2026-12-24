# Anti-slop : el-greco portfolio (23/12/2026)

Impeccable 4.13.20 : avant 63 (slop 38, quality 25, 24 distincts) ; après 54 (slop 33, quality 21, 18 distincts).

## Changements
- Texte : « avec passion et fierté » retiré, chutes à deux-points réécrites (histoire, manifeste), 404, libellés de liens précisés.
- UI : surtitres supprimés (dont « Erreur 404 »), capitales espacées passées en casse de phrase (sauf texte circulaire du badge).
- Mouvement : bouton pause sur le bandeau, flottement des objets limité à un cycle, badge tournant au survol seulement, ressort retiré des cartes d'avis.
- Qualité : interligne des avis 1,35.
- Faux contenu : rien à retirer.

## Faits corrigés (data/restaurants/el-greco/donnees.json, `horaires` : jeudi à dimanche « à confirmer »)
- Accueil, réservation et pied de page disent désormais que ces horaires sont à confirmer.
- « Aux quatre coins de la Grèce » → « Photos des Cyclades » (photos de stock des Cyclades seulement, `site.ts`).

## Signalements gardés
- bounce-easing : « rebondit » (hero et boutons), verbe de motion du DESIGN.md.
- italic-serif-display : italique d'accent, signature du gabarit. cream-palette : palette protégée.
- marquee : bandeau d'état conservé, désormais avec pause (figé en mouvement réduit).
- cramped-padding (bandeau, pied, sections) : bandes pleine largeur voulues.
- low-contrast survol 1,0 et 1,9 : fonds `::before` masqués au repos (survol vérifié au navigateur).
- low-contrast 1,5 : mot géant « Avis » décoratif (`aria-hidden`), signature.

## À arbitrer
- Slogan « à partager, comme à la maison » : proposé (`placeholder: true`), sans marque visible à l'écran.
- « Depuis 1986 » : un avis évoque un changement de propriétaire (à confirmer).
