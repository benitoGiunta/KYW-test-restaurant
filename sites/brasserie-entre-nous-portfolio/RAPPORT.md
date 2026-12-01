# RAPPORT : brasserie-entre-nous · portfolio (QA, phase 3)

## Corrections (vérifiées par capture ciblée à 360 et 390 px)
- Nav mobile fixe en bas : « À emporter » et « Contact » coupés (défilement horizontal). Police et marges réduites : plus de débordement (scrollWidth = clientWidth à 360 et 390), aucun défilement horizontal de page.
- CTA « Généreux, belge et entre nous » (mobile) : le parasol recouvrait le titre. Déplacé dans la marge basse de la section (marge basse augmentée).

## Résultats QA (agent captures, build précédent)
- 0 erreur console, 0 requête en échec, 0 violation axe sur `/` et `/carte/`, 0 FAIL audit, CLS <= 0,031, aucun débordement.
- 404 : contraste 4,36:1 de `.kyw-footer__note` (composant `packages/kyw-footer`, non modifié) : à traiter dans le paquet, pas dans le site.
- WARN restants, non corrigés : répétition des horaires (voulue : bandeau, section, pied de page), robots.txt/sitemap (faux positifs sous base, fichiers présents dans dist).
- Non relus : les pages histoire, terrasse, emporter, réservation n'ont pas de planche de captures.

## Placeholders
- 10 photos libres Picsum/Unsplash (`placeholder: true`, légendes neutres) ; une seule photo cliente (illustration).
- Horaires du site actuel (contradiction Rankeat signalée à l'écran), réservation par téléphone uniquement, entrecôte 23,00 €.
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page.

## Leçons structurelles
- Nav fixe mobile à 6 liens : police en `vw` plutôt que défilement (proposée dans data/usage/test-3/lecons-proposees/brasserie-entre-nous.md).
