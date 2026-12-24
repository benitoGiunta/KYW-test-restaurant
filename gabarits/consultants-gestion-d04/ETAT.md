# ETAT d04 « La main passe »

## Fait (phase 1, structure et contenu)
- DESIGN.md ; copie du socle consultants-gestion ; motion M2 ; polices locales.
- Pages : accueil, /expertises, 8 fiches, /etudes-de-cas, /cabinet, /contact, /proposition, 404 (15 pages).
- Fichiers propres : src/data/contenu.ts (voix, passations), src/styles/passage.css, src/components/{Passation,Suite}.astro.
- Build OK ; controle-gabarit : voir la ligne « Contrôle » ci-dessous.

## Reste
- Phase 2 (opus) : signature. Passation.astro expose `[data-passation]` et `[data-temoin]` (.passation__filet, .passation__verbe) ; section `[data-passations]`.
  Aujourd'hui : cinq sections statiques, état de repos (témoin sur la ligne). À faire : filet + verbe de gauche à droite (scrub ou view()), noms fixes,
  repreneur en gris puis pleine encre, épinglage 150 vh au plus (30 vh par passation) ou aucun ; 390 : filet vertical qui descend, sans épinglage.
  Aussi : états de survol/focus, mouvement au repos.
- Phase 2b : pages intérieures (6 fiches sous 300 mots, /expertises sous 300 : WARN ; ne pas remplir sans matière).
- Phase 3 : QA complète, apercu.png, FICHE.md, RAPPORT.md.

## Pièges
- La grille de Passation réserve un padding-bottom de 10u dans les DEUX colonnes pour le témoin (sinon chevauchement-texte).
- Verbe en framboise : bloc framboise à texte ivoire, pour rester lisible à cheval sur les deux fonds.
- En-tête 1024-1279 px : « Accueil » masqué et téléphone remplacé par « Appeler » (passage.css), sinon le nom est tronqué.
- /contact passe action={null} à Base (pas de bouton d'en-tête qui pointe vers la page courante).
- WARN phrases-copiees-accueil : secteurs des références répétés sur l'accueil et les pages intérieures (données).
- Contrôle (24/12) : consultants-gestion-d04 : 15 pages, 0 FAIL, 9 WARN, 108 s 
