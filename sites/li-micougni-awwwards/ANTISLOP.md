# Anti-slop · li-micougni awwwards (23/12/2026)

DA protégée : ardoise, craie, orange et brun rouge ; Young Serif et Schibsted Grotesk ; titres coupés qui se recollent.

## Mesure (Impeccable 4.13.20, `--no-config`)
- Avant : 51 signalements, 0 slop, 10 défauts distincts.
- Après : 49 signalements, 0 slop, 9 défauts distincts.

## Changements
- Texte (10 passages) : « passionnés de l'horeca », chutes à deux-points (« Deux amis, un nom wallon », « un coup de fil »),
  triade « Locale, de saison, faite maison », « La maison l'explique ainsi », « appelez-nous » harmonisé.
- UI : surtitre « Terrasse arrière » fondu dans la phrase ; titres du pied en casse de phrase.
- Qualité : interlignage des chapôs et de la 404 porté de 1,2 à 1,3.
- Faux contenu : rien à retirer. Faits inchangés.

## Signalements gardés (faux positifs, vérifiés au navigateur à 1440)
- `gray-on-color` (27) et `low-contrast` « on #e57f35 » : le dégradé est le trait de survol des liens,
  de taille `0%` au repos et de 2 px au survol ; il n'est pas un fond de texte.
- `low-contrast` « :hover 1.0:1 » : le survol des CTA remplit le bouton par `::before`/`::after` (moitiés qui se
  rejoignent), le texte reste lisible sur la couleur de remplissage.

## Signatures gardées
- Respiration de la faille (boucle lente, coupée en mouvement réduit) : repos déclaré dans DESIGN.md.
- « Ici, on se retrouve entier » avec « entier » en orange, et la 404 « à moitié » : concept demi/entier.
- « Passionnés » subsiste dans `data/restaurants` (source) ; seul le site est reformulé.
