# ETAT · atelier-terroirs legacy · phase 1 sur 3

## Fait
Audit (sloplint --before, AUDIT.md), deal/draw/scaffold Squeeze, comps c1/c2 (capture écrasée), DESIGN.md, données (`site.ts`, `carte.json`, `emporter.json`), 9 pages statiques (accueil, carte, événements, salles, plats à emporter, vignerons, contact, réservation, 404), photos WebP du client, pied KYW et noindex vérifiés sur chaque page, build OK (`dist/atelier-terroirs/legacy/`).

## Reste
Phase 2 : nav aboutie (popover), états des contrôles, reveal unique, jour courant dans les horaires, formulaires (data-endpoint vide), QA navigateur desktop/375, contraste du `.sec--band`, bandeau photo du bar (source 1200 px, flou possible), `pnpm index`. Phase 3 : sweep, RAPPORT.md, entrée du journal.

## Décisions et hypothèses
- Thème Squeeze malgré l'usage par bayti-legacy : seul thème proposé qui garde le vert de la marque.
- Fêtes, carte-cadeau et réservation en ligne gardent leurs liens externes d'origine.
- Dropped : bandeau cookies, snippet Odoo cassé, newsletter, « Spécialité à la trancheuse » (tableau non lisible, prix null), horaires de salles garbled (« 8h-12h / 13h-17h ») reformulés en « heures adaptables ».
- Accroche du pied « Cuisine de terroir belge, bar et café de spécialité » tirée du dossier (baseline inconnue).
- Aucune donnée fictive ajoutée ; aucun `.fill`.

## À vérifier
Adresse (Floreffe selon BCE, titre d'origine « Namur (Suarlée) ») : `data-verify="true"` ; images des vins (fournisseur) ; salle Poivre, prix identiques à Sel ; couverts max du formulaire (20) choisi sans source.
