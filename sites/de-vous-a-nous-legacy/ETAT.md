# ETAT · de-vous-a-nous · legacy · fin de la phase 1

## Fait
Audit (`AUDIT.md`), deal Atelier (seed ci-dessus), draw a14d44, scaffold, stamp, comps c1 et c2, `DESIGN.md`, `comp.md`. Contenu réel dans `src/data/site.ts` (carte, menu, horaires, liens). Pages : `index` (one-page complète : hero poster, à propos, bande salle, Menu Dégustation, suggestions avec tabs, galerie bento, horaires et adresse + réservation, colophon) et `404`. KywFooter, noindex, title, description, JSON-LD sur chaque page. Build OK : `dist/de-vous-a-nous/legacy/`.

## Reste (phases 2 et 3)
Nav (barre rétractable, menu mobile à 375, état courant), reveal unique, sticky booking bar, jour courant dans les horaires, air Atelier (WebGL optionnel, sinon grain statique), états de bouton complets (hover/active/focus/disabled), QA navigateur 375/1440 avec captures, `sloplint --render --url`, mesures LCP, Sweep et RAPPORT.md, leçons structurelles dans agents/.

## Décisions et hypothèses
- Hero Poster gardé (draw proposait Counter). Galerie en bento (5 plats) ; hero 1151 px de large (seule façade disponible), voile sombre.
- Horaires : jours fermés du bloc Info du site (lundi, mardi, samedi midi, dimanche soir) ; heures 12 h 00 à 14 h 00 et 19 h 00 à 21 h 00 de Restaurant Guru, marquées `data-placeholder="true"` et « à confirmer » (un seul avis, pas de slot `.fill`).
- Supprimé : « midi et soir, sauf le mardi » (contredit le bloc Info) ; logos Michelin et Gault&Millau (marques tierces) remplacés par deux liens texte (liens d'origine gardés) ; aucune note ni nombre d'avis ; aucune réservation en ligne (pas d'URL RestoBookings) : réservation par téléphone et e-mail.
- Photos : 13 images du client converties en WebP (PIL, 1600 px), alt tiré de `photos/index.json` ; photo de main de cuisinier (04) non utilisée (personne non identifiée).
- Pas de capture ni QA en navigateur dans cette phase : mise en page vérifiée par build et sloplint source seulement ; le rendu réel reste à contrôler (hero, bento, mobile).
