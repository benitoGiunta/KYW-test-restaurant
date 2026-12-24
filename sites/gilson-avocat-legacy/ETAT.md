# ETAT · gilson-avocat-legacy (fin de la phase 3, 24/12/2026)

## Fait
- Phase 1 : AUDIT.md, DESIGN.md, comp.md, 14 pages.
- Phase 2 : Bricolage variable condensée (wdth 75) ; menu `popover` sous 60rem (avec et sans script) ; adresse et numéro dans l'en-tête de chaque page ; hero rempli (mosaïque 4/5, cartel en 8e case) ; signature « deux portes » (`#dossier-ouvert`, filet `:target`) ; états hover/active/focus ; mouvement réduit ; matières en un bloc ; fiche resserrée (lieux en tête, aide sous la formation) ; og.jpg et balises og ; revue hero `self`.
- Build à jour ; sloplint --render sur 8 routes : 0 FAIL, 0 REFLEX ; mesure 320 à 1440 sans débordement ni cible sous 44 px ; controle-metier sans alerte (les deux lignes « §9 » sont légitimes : « pension », diplôme « d'études spécialisées »).

- Phase 3 (QA) : 15 pages mesurées à 320, 390, 1024, 1440 ; 3 corrections (« 5000 Namur », coupure des e-mails après « @ », graisse 500 passée à 600) ; sloplint 0 FAIL, 0 REFLEX ; contrôle métier sans ALERTE ; RAPPORT.md ; build à jour.

## Reste
- `pnpm index` (dist/index.html partagé, hors des chemins de cet agent) et publication.
- À vérifier avec le cabinet : voir Décisions ci-dessous.

## Pièges
- `public/og.jpg` est composé (titre, adresse, portraits) : à refaire si ces textes changent.
- sloplint gate 50 ne voit pas `overflow-wrap` posé via `@import` : h2 de 16 lettres et plus évités, règle doublée dans Base.astro.

## Décisions et hypothèses
- Nom affiché : « Van de Laer, Gilson & Associés » (logo du cabinet). Barreau : Namur-Dinant (donnees.json).
- Aide juridique citée pour les quatre avocats que l'annuaire indique.
- Omis : assureur ETHIAS et consultation à 80 € (documents de 2014/2017), SRL d'Olivier Van de Laer (annuaire seul, hors site).
- À vérifier avec le cabinet : coordonnées de Guillaume Van de Laer divergentes ; Clara Degueldre peut-être stagiaire (titre « Avocate » seul).
- Vie privée : texte général, sans délégué ni adresse inventée ; aucun formulaire ni cookie.
