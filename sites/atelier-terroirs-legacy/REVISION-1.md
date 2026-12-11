# Révision 1 · atelier-terroirs legacy

Corrigés : 9 (F1-1, F2-1 à F2-8) · refusés : 0 · impossibles : 0. F3 non traités (hors périmètre F0/F1/F2). Hypothèse : le formulaire de réservation reste, marqué « démonstration ».

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `partenaires-vignerons.astro` : style inline retiré, classe `rows--vins` ; `page.css` : `.rows--vins .d` 6/span 7 en desktop, 1/-1 en mobile | h3 de 272/312/342 px à 320/360/390 (plus de pile verticale), 0 débordement |
| F2-1 | corrige | `plats-a-emporter.astro` : classe `t8` ; `page.css` : span 8 desktop seulement | prix sur la même rangée que le plat à 320/360/390 et 1440 |
| F2-2 | corrige | `Base.astro` : 3 `openingHoursSpecification` (lun-mer 10-16, jeu-ven 10-23, sam 18-23) | grep dist index : présent |
| F2-3 | corrige | `public/og.jpg` 1200×630 (bar), `og:image`, `twitter:card=summary_large_image` dans `Base.astro` | grep dist salles : balises présentes, `dist/…/og.jpg` existe |
| F2-4 | corrige | `h2.visually-hidden` « Les salles » / « Les domaines » | grep dist |
| F2-5 | corrige | `page.css` : `.pagehead` bas 24 px, `.pagehead + .sec--tight` haut 40 px | écart lead → première ligne : 250 → 64 px (320 à 1440) |
| F2-6 | corrige | `page.css` : `.nav__tel, .link` en inline-block, padding-block `--space-2xs` | hauteurs 30 à 33 px (≥ 24) sur accueil et salles |
| F2-7 | corrige | `SiteFooter.astro` : `<footer>` devenu `<section aria-label="Contact et horaires">` | 1 seul `<footer>` (KYW) dans dist |
| F2-8 | corrige | `reservation.astro` : note « Démonstration… voie réelle : Réserver en ligne », couverts « (choix illustratif) » | build OK |

Sloplint (src, atelier.) : 24a corrigé ; restent 48 et 34, faux positifs connus (pied KYW, overflow-x dans base.css). Aucun changement de DESIGN.md.
