# RAPPORT QA : la-toque-noire, variante portfolio (construction-3, phase 3)

## Résultat
Aucune correction nécessaire : planches accueil et carte lues, 4 pages non capturées par l'agent captures (pâtes, histoire, à emporter, réservation) capturées ici en 1440 et 390 (fullPage puis fenêtres à la molette en 1440).
- Débordement horizontal : 0 sur les 4 pages, 1440 et 390. Erreurs JS / requêtes en échec : 0.
- Éléments à opacity 0 après défilement : 0 (pâtes, histoire), 1 sur à emporter et réservation (bouton en fin de fondu, visible sur la capture).
- Les captures fullPage montrent des sections vides : artefact des révélations au défilement, absent en capture à la molette.
- Audit build : 0 FAIL, 8 WARN, tous faux positifs connus (phrase d'horaires répétée, robots/sitemap sous base).
- Axe : 1 contraste sur la 404 (`.kyw-footer__note`, #6b787d sur #fbfaf8, 4,36:1) : composant `packages/kyw-footer`, hors périmètre. 40 et 29 « contrastes à revoir » = textes sur photo, non confirmés.
- Build final : `node scripts/build-site.mjs sites/la-toque-noire-portfolio` passe (7 pages), noindex et mention Maquette KYW présents partout.

## Placeholders
- 8 photos Unsplash (illustratives, crédits en pied de page et page La maison), aucune du restaurant.
- Horaires midi lun-ven 12:00-14:30 (annuaires, à confirmer) ; soir lun-sam 18:30-22:00.
- Formulaire de réservation : démonstration sans envoi ; réservation réelle par téléphone.
- Pas de fondateur, chef, équipe, date ni GPS ; note Google non affichée.

## Points ouverts
- `gabarits/UTILISATION.md` : ajouter « forno : dolce-vita-wepion, la-toque-noire » (non modifiable ici).
- `pnpm index`, commit de dist/ et publication : session de correction.
- Contraste de la note du pied KYW sur la 404 (paquet partagé).

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/la-toque-noire.md.
