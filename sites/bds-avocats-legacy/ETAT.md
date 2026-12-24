# ETAT · bds-avocats legacy · phases 1 et 2 sur 3

## Fait
AUDIT.md, DESIGN.md, comp.md, comps c1/c2, 28 pages statiques, données (src/data), photos WebP, build OK (dist/bds-avocats/legacy/).

## Phase 2 (faite)
Menu téléphone en popover, formulaire non relié avec validation, filet du rail (signature, un reveal), états, mobile 320 à 1920, mouvement réduit, comp reproduite, hero review (self, ship). Build OK ; sloplint --render 0 FAIL.

## Reste
- Phase 3 : sweep et critiques, QA navigateur des captures (logo dans la barre, portraits), 5 WARN sloplint (F2 faux positif, 28a façade sous le pli, F15 écarts de colonnes, F19 graisses), RAPPORT.md, log `$LOG`, `pnpm index`, publication selon le workflow.
- Vérifier : srcset des portraits, poids de la peinture hero (sizes 100vw), rendu du logo SVG sur le rail.

## Pièges
- La dénomination s'écrit « BDS - Avocats » (trait d'union, graphie publiée aussi par le cabinet) : le gate 19 refuse tout waiver.
- `page.css` s'importe par `<style is:global>` dans Base.astro (sinon sloplint ne le suit pas).

## Décisions et hypothèses (à reporter au RAPPORT)
- Site suivi (BDS - Avocats, chaussée de Dinant, BCE 0446 030 249) et non la base KYN (Damien Philippot).
- Retiré : « consultation gratuite », « expertise / experts », comptes bancaires, « 4 collaborateurs » (contradictoire), « (article 459 du Code judiciaire) » (référence douteuse), bandeau cookies, carrousel.
- Routes : /avocat/<slug>/ comme l'original ; pages /matiere/<slug>/ avec titre et avocats ; ajout de /mentions-legales/ ; /politique-de-confidentialite/ limitée aux faits.
- Avocats par matière : rapprochement noté au dossier (donnees.json), à confirmer par le cabinet.
- Pas de barreau affiché pour J.-L. David et V. Thirion (non publié). Aide juridique, horaires, langues : non publiés, absents.
- Article repris du site, notes de bas de page retirées, lien vers l'original ; la citation de doctrine du 1er bloc est à relire (guillemet fermant absent à la source capturée).
- Liens externes ajoutés : itinéraire Google Maps, code de déontologie avocats.be.
- Gate 19 : le nom s'écrit « BDS - Avocats » (phase 2, plus de waiver).
