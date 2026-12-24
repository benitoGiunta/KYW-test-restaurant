# ETAT, phase 1 (construction-1)

## Fait
- Concept « le fil de la Meuse », DESIGN.md, engine (verbatim engine.md et astro.md), tokens, polices.
- Contenu `src/data/site.ts` ; pages `/`, `/matieres/`, `/cabinet/`, `/rendez-vous/`, `/honoraires/`, `/mentions/`, 404 ; favicon, og.png.
- Build passe (`dist/citalex-avocat/awwwards/`). Un h1, noindex et mention sur les 7 pages.

## Reste
- Phase 2 : tracé du fil (`motion/setup.ts`, `[data-fil]`), entrées, hovers ; `interactions`/`reveal` non encore balisés (`data-*`).
- Phase 3 : captures et mesures (hero 1440, 1280, 1024, 390 ; gouttière des `.display`) : aucune QA navigateur faite ; contraste du grand « CITALEX » décoratif du pied (#35606A sur #1F4147, aria-hidden) à contrôler ; og.png à regarder ; `pnpm index`.

## Décisions et hypothèses
- Pourcentage « fonction du résultat » non repris (art. 446ter) ; liste des méthodes introduite par « parmi lesquelles ». TVA ni affichée ni qualifiée.
- Aucun e-mail publié : pas de formulaire maison ; lien vers le formulaire du site actuel, précédé de la mise en garde.
- « Près du Parlement wallon » et « 25 ans d'expérience » écartés (adresse changée en 2025 ; chiffre interdit). Aide juridique : le cabinet n'en parle pas, rien n'est dit de lui.
- « Droit financier », « Circulation routière », « Insolvabilité » (formulaire seulement) ne sont pas des matières.
- Photos écartées : panorama (personne coupée), dessins encadrés (œuvres d'un tiers), logo (wordmark typographique).
- Grep déontologie : « Garanties », « Expertise » (listes du cabinet) et « sans pouvoir garantir le résultat » restent volontairement.
- Texte des matières : première phrase du cabinet, superlatifs retirés ; « Faillites » et « Liquidation » reformulés sobrement.
