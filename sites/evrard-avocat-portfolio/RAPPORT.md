# RAPPORT · Avocats Evrard, variante portfolio (avocat-v1, phase 3, 24/12/2026)

Gabarit `avocats-d11` (voir `DESIGN.md`). 18 pages, `dist/evrard-avocat/portfolio/`. Build final OK.

## QA
- Captures (`QA-build.md`) : accueil, matières, 404 racine ; 0 erreur console, 0 requête en échec, CLS 0, pas de débordement.
- Audit : 0 FAIL, 4 WARN. Libellé « Ouvrir la page de cette situation » répété sur le panneau (voulu), une phrase reprise deux fois sur l'accueil, ni robots.txt ni sitemap à la racine du site (maquette noindex).
- La violation de contraste du rapport est sur la 404 racine commune (hors site). La 404 du site (« Sens interdit ») est vérifiée à 390.
- « Lien d'évitement pas en premier » : faux négatif, « Aller au contenu » est le premier arrêt clavier.
- Complément : 10 pages en 1440 et 390 après défilement à la molette (pied KYW visible en 1440), liens d'en-tête au clic réel (accueil, matières), 9 pages message et 404 à 390 et 320 sans débordement. Aucun écart.
- Aucune correction de code nécessaire.

## Contrôle déontologique
- Grep § 9 : seules occurrences métier « spécialiste » / « Spécialité » (titre affiché par le site du cabinet) et « médecins experts » (expertise médicale). Le reste vient du CSS et des URL.
- Aucun contenu du gabarit (HEGER, lorem) dans `src/` ; pas de tiret cadratin ; noindex et mention maquette sur les 18 pages.

## Placeholders
Aucun. La seule mention illustrative est celle du pied KYW.

## Sections réduites faute de matière
Aucun montant d'honoraires publié ; droit de la famille limité à une phrase ; portrait remplacé par les initiales ; pas d'avis clients ni de chiffres d'expérience.

## À confirmer avec le cabinet
- Deux numéros BCE (0816.320.425 affiché par le site, SRL 1026.794.983) : structure actuelle à confirmer.
- Titre de spécialiste : repris du site, non recoupé à l'annuaire de l'Ordre.
- « Avocat » sans barreau local (non prouvé).

## Non fait
`pnpm index`, push et publication (arbre partagé avec d'autres agents).
