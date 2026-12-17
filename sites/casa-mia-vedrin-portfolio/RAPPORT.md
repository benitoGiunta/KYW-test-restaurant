# RAPPORT — casa-mia-vedrin · portfolio (Guinguette)

## QA (phase 3)
- Build : OK, 7 pages. Audit de l'agent captures : 0 FAIL ; WARN = faux positifs connus (sitemap/robots sous base, phrase répétée horaires) ; 0 erreur console, 0 requête en échec, pas de débordement.
- Corrigé : (1) contraste texte anthracite sur corail 4,26:1 (boutons, chapeau du manifeste) : `--c-corail` #e4452f → #e8553f (4,76:1), favicon aligné ; (2) mobile, parasol du manifeste chevauchait le titre « Simple, convivial… » : déplacé en haut à droite, vérifié par capture ciblée 390 px.
- Mesure maison du contraste, 6 pages × 1440 et 390 : plus aucun écart, sauf le mot décoratif « Avis » (aria-hidden, 2,56:1, grand corps décoratif, accepté).
- Non refait : pages histoire, sur-place, traiteur, reservation sans planche de captures ; seulement mesurées (contraste, aucun écart).
- Faux positif ignoré : contraste du `.kyw-footer__note` (paquet partagé, hors périmètre).

## Placeholders
4 avis « Exemple d'avis » ; détails terrasse (jours, places) ; modalités traiteur ; réservation par téléphone « à confirmer » ; e-mail non affiché ; carte datée d'octobre 2023 (prix à confirmer).

## Points ouverts
`gabarits/UTILISATION.md` non mis à jour (interdit ici) ; photo tagliatelles non utilisée.

## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/casa-mia-vedrin.md.
