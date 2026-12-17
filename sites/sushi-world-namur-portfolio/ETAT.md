# ETAT : sushi-world-namur-portfolio (phase 3 sur 3, QA terminée)

## Fait (phase 2)
- Titre par défaut corrigé (restait « Bistronomie à quatre mains » du gabarit) : « Sushi, rolls et livraison à Namur ».
- Motion : intro hero (cases + photo qui se pose + dérive au défilement), badge rond tournant (`[data-derive]`, seul idle), stickers/post-it qui se collent (`data-colle`), compteurs (`data-compte`), rideau fuchsia. Tasse du brunch et son CSS supprimés.
- Signature : logo-étiquette par section ; sur la carte il suit la rubrique (data-activite sur chaque `carte-cat`), pages maison et réservation ont aussi leur étiquette.
- Carte : rail collant des rubriques (scrollspy `aria-current`), recherche instantanée, état vide ; liens du hero remplacés par le rail.
- États : boutons (survol, actif, désactivé), lignes de carte, photos, formulaire (`:user-invalid`), focus.
- Mobile : barre Appeler/Réserver (`[data-barre]` dans Base.astro), rail défilant, cibles 44 px en pointeur grossier.
- Reduced motion vérifié (opacités 1, compteurs finaux, badge sans transform).
- Mesures (Playwright maison, 1440 et 375) : aucun débordement horizontal sur 6 pages, 0 erreur console (hors 404 volontaire), clics réels en-tête OK (attendre ~2,5 s après chargement, le loader couvre avant), filtre « saumon » = 50 plats / 7 rubriques, clic rubrique Burgers aligné sous le rail.
- Build OK (`scripts/q.sh build node scripts/build-site.mjs sites/sushi-world-namur-portfolio`).

## Reste (phase 3 / captures)
- Shoot complet et audit axe par l'agent captures (non fait ici) ; vérifier contraste de `.carte-recherche__etat` et du rouge `#b3002d` des états invalides.
- Rail de la carte sur mobile : deux rangées collantes (~100 px) ; envisager de ne garder que les rubriques collantes.
- Police Caslon toujours à reconsidérer ; `gabarits/UTILISATION.md` (ligne `collage | sushi-world-namur`) à faire par la session mère.
- Placeholders inchangés (histoire locale, statut franchise, prix Namur, zone de livraison, lien Zenchef, dimanche).

## Pièges
- `data-compte` : regex dans une expression d'attribut Astro fait échouer le build (« Syntax error p ») : calculer en frontmatter.
- `.lignes li[hidden]` : `display:flex` écrase l'attribut hidden, règle explicite ajoutée.

## Phase 3 (QA)
- Corrections : contraste pied, contentinfo dupliqué, aria-label SplitText, note pied KYW. Détail dans RAPPORT.md. Build OK, axe propre. Reste : voir RAPPORT.md « Non traité ».
