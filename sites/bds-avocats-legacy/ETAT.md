# ETAT · bds-avocats legacy · phase 1 sur 3

## Fait
AUDIT.md, DESIGN.md, comp.md, comps c1/c2, 28 pages statiques, données (src/data), photos WebP, build OK (dist/bds-avocats/legacy/).

## Reste
- Phase 2 : nav (menu téléphone : fermeture, Échap), formulaire, un reveal, états ; les trois questions de reproduction de comp.md.
- Phase 3 : sloplint --render, QA navigateur (375 px : hero, logo dans la barre, portraits), critiques, RAPPORT.md, `pnpm index`, publication selon le workflow.
- Vérifier : srcset des portraits, poids de la peinture hero (sizes 100vw), rendu du logo SVG sur le rail.

## Décisions et hypothèses (à reporter au RAPPORT)
- Site suivi (BDS – Avocats, chaussée de Dinant, BCE 0446 030 249) et non la base KYN (Damien Philippot).
- Retiré : « consultation gratuite », « expertise / experts », comptes bancaires, « 4 collaborateurs » (contradictoire), « (article 459 du Code judiciaire) » (référence douteuse), bandeau cookies, carrousel.
- Routes : /avocat/<slug>/ comme l'original ; pages /matiere/<slug>/ avec titre et avocats ; ajout de /mentions-legales/ ; /politique-de-confidentialite/ limitée aux faits.
- Avocats par matière : rapprochement noté au dossier (donnees.json), à confirmer par le cabinet.
- Pas de barreau affiché pour J.-L. David et V. Thirion (non publié). Aide juridique, horaires, langues : non publiés, absents.
- Article repris du site, notes de bas de page retirées, lien vers l'original ; la citation de doctrine du 1er bloc est à relire (guillemet fermant absent à la source capturée).
- Liens externes ajoutés : itinéraire Google Maps, code de déontologie avocats.be.
- Gate 19 : seul le nom « BDS – Avocats » garde son tiret (waive dans page.css).
