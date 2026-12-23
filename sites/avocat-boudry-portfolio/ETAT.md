# ETAT · avocat-boudry portfolio · phase 1 (construction) terminée

## Fait
- Choix d06 (DESIGN.md), ligne ajoutée à `data/avocats/UTILISATION-gabarits.md`.
- `src/data/site.ts` réécrit depuis le dossier ; 12 pages (accueil, avocat, matières + 4, honoraires, contact,
  mentions, ouvrir un dossier, 404) ; favicon, logo, OG.
- Build OK (`scripts/q.sh build node scripts/build-site.mjs sites/avocat-boudry-portfolio`), `dist/` écrit.
- Grep déontologie : occurrences restantes justifiées (« garantie » locative / décennale, « expertises »,
  « succès » du barème complémentaire publié). noindex et mention maquette sur toutes les pages.

## Reste
- Phase 2 : motion (`src/motion/annot.ts`, `feuille.ts` héritées, à vérifier avec le nouveau contenu), finitions CSS.
- Phase 3 : serveur, shoot, audit, clics d'en-tête, pied de page, 360/390 px (menu mobile, tableaux du barème et des
  frais, `.header__marque` « Boudry »), RAPPORT.md, `pnpm index`, push.
- Classes héritées de `base.css` devenues inutiles (`.conditions`, `.deux`) : à nettoyer si souhaité.

## Décisions et hypothèses
- Honoraire complémentaire et barème affichés (page honoraires), formulés comme dans les conditions générales ; à
  faire confirmer par la revue déontologique.
- Aide juridique non mentionnée (dossier : ne rien écrire qui la propose).
- Situations des matières reprises des listes de `donnees.json`, apostrophes typographiques.
- Lien « Barreau de Namur » en http, tel que publié.
