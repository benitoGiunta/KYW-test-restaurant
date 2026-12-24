# ETAT · avocats-svs · legacy · phase 3/3 (construction-3), 23/12/2026

## Fait
- Phase 1 : AUDIT.md, DESIGN.md, comps, pages statiques (accueil, mentions, 404).
- Phase 2 : barre collante, menu Popover sous 60rem, tracé animé du trait (arrêté en mouvement réduit), états hover/active/disabled/focus, liens matière vers avocat (`:target`), hero plein écran en `svh`, mobile 320 à 768, libellés raccourcis, build OK (`dist/avocats-svs/legacy/`).
- sloplint statique + rendu : 0 FAIL, 0 REFLEX, 1 waive (44c), 2 NOTE (58).
- Vérifié par Playwright : aucun débordement (320, 390, 768, 1024, 1280), menu (ouverture, Tab, ancre, Échap), sans script, mouvement réduit, aucune erreur console ; grep déontologie : seules occurrences « spécialiste » (Me Versailles, annuaire).

## Phase 3 (faite)
- QA, corrections, og.jpg, contrastes, DESIGN.md § Sur-utilisation, RAPPORT.md, build OK. Entrée `.hallmark/log.json` présente.

## Reste
- `pnpm index`, push, publication (agent publication).

## Pièges
- `.btn` est déclaré après la barre : masquer le bouton Menu par `.nav .nav__btn`.
- Hauteur de barre fixe (79 px bureau, 73 px mobile) : `.hero` et `.nav__menu` en dépendent.
- Le lien « Réalisé par » du pied KYW (paquet partagé) fait 24 px de haut : non modifié.

## Décisions et hypothèses
- Marque du cabinet conservée (logo, gris, carmin, Lato) ; Figtree pour les titres.
- Second numéro « 0841 / 22 26 42 » retiré (préfixe erroné, non confirmé).
- Matières et titre de spécialiste (Me Versailles seul) : annuaire AVOCATS.BE. « Avocate » pour Aurélie Caruso et Manon Willems : hypothèse d'après le prénom.
- Textes par matière : information générale belge, sans engagement du cabinet.
- Honoraires : paragraphe général ; aucun montant, aucun horaire, aucun formulaire.
- Lien carte OpenStreetMap (recherche d'adresse). RGPD : texte minimal.
