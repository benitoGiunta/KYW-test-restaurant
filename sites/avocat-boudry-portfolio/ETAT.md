# ETAT · avocat-boudry portfolio · phase 2 (motion, mobile, finitions) terminée

## Fait
- Phase 1 : choix d06 (DESIGN.md), contenu réécrit, 12 pages, favicon, logo, OG, grep déontologie justifié.
- Motion vérifiée avec le nouveau contenu : traits « annoter » et notes tracés après défilement, feuille tournée,
  folio d'en-tête ; rien de caché en reduced motion.
- Retiré les `data-reveal` des blocs à liens (accueil § 2 et § 4).
- Mobile : bande téléphone + adresse au-dessus de l'en-tête (< 1100 px), folio de page remis en tête de section
  (sommaire de l'accueil toujours après le hero), cibles 44 px (`.link.seul`).
- Sommaire mobile : Échap, toucher dehors, animation ; volets du rendez-vous (+ / −) ; fiche : `aria-describedby`,
  erreur effacée à la saisie, message d'état factuel (`role="status"`).
- Build OK ; contrôle Playwright 360 / 390 / 390 reduced / 1440 sur toutes les pages : ni débordement, ni console,
  liens d'en-tête cliquables, mention maquette présente.

## Reste (phase 3)
- Captures complètes et audit (agent « captures »), RAPPORT.md, `pnpm index`, push.
- Le lien « ou appeler » du hero répète le numéro de la bande mobile (voulu, à juger en revue).

## Pièges
- Le numéro contient des U+00A0 : chercher `\+32\s81`.
- Des notes à demi écrites sur une capture = animation en cours (0,7 s), pas une coupe.

## Décisions et hypothèses
- Honoraire complémentaire et barème affichés (page honoraires), formulés comme dans les conditions générales ; à
  faire confirmer par la revue déontologique.
- Aide juridique non mentionnée (dossier : ne rien écrire qui la propose).
- Situations des matières reprises des listes de `donnees.json`, apostrophes typographiques.
- Lien « Barreau de Namur » en http, tel que publié.
