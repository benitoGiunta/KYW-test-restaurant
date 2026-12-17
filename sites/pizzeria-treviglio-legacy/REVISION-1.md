# Révision 1 · pizzeria-treviglio legacy (liste F0, F1, F2 de REVUE-1.md)
- F0 : aucun.
- F1-1 corrigé : bloc `application/ld+json` `Restaurant` dans `Base.astro`, objet `jsonLd` dans `site.ts` (adresse, 2 téléphones, e-mail, horaires mar-dim 12:00-15:00 et 17:30-22:00/23:00, lundi absent, `servesCuisine`, `sameAs`, sans `aggregateRating`). Vérifié : 1 bloc sur 5 pages.
- F2-1 corrigé : `Footer.astro` en `<section class="foot" aria-label>` ; 1 seul `<footer>` par page (celui de kyw-footer, intact).
- F2-2 corrigé : « Quelques plats de la carte, de la pizza Treviglio à l’ossobuco. » ; 0 occurrence de l’ancienne phrase.
- F2-3 corrigé : cadres photo plafonnés à 300 px CSS (`.print [data-slot]`, `.diptych`, `.cat .head2 .print`, `sizes="300px"`) ; mesure 298 px de large à 1440 et 390, 0 débordement. Pas de photo libre ajoutée (hypothèse : le plafond à la taille source suffit).
- F2-4 corrigé : `/about/` réécrit sur les faits du dossier (titres « Qui nous sommes », « L’équipe » ; plus de « passionnée », « légendaire », « inimitable », « authentique », « amour inconditionnel » ; un seul « passion »). h1 : « Une pizzeria au four à bois à Flawinne ».
- Non traités (F3, hors périmètre) : légende d’avis x3, apostrophes, cibles 24 px, CTA, og, itinéraire.
- Rebuild via scripts/q.sh : OK, 5 pages, noindex présent partout.
