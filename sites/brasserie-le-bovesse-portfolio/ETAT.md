# ETAT : brasserie-le-bovesse, portfolio, construction phase 3/3 faite (QA)

## Fait
- Gabarit guinguette copié et adapté (DESIGN.md : matrice, décisions, adéquation 82 %).
- Contenu : `src/data/site.ts` + `src/data/carte.json` (12 rubriques réelles) ; photos WebP (1600 px, vignettes 640 carrées dans `public/photos/s/`), OG, favicon.
- 7 pages construites : accueil, carte (+ menu de Noël), la maison (histoire), terrasse et véranda, à emporter, réservation, 404.
- Palette sapin / or ; sections équipe, privatisation, menu unique retirées.
- `scripts/build-site.mjs` passe (dist/brasserie-le-bovesse/portfolio/). Vérif statique : noindex et mention Maquette KYW présentes, aucun reste « potes / bistronomie / quatre mains ».

## Reste (phases 2 et 3)
- QA navigateur (desktop, mobile, reduced motion, clavier), clics réels sur l'en-tête, capture du bas de page.
- Motion : vérifier la scène de table avec les nouvelles photos, la chute des objets, le marquee (« Ouvert jusqu'à minuit »).
- Contrastes réels après changement de palette (calculés, non mesurés en page) ; `.section--canard` : pastille « fermé ».
- Mettre à jour `gabarits/UTILISATION.md` (guinguette | brasserie-le-bovesse), non fait (gabarits/ interdit).
- RAPPORT.md (placeholders, shoot/audit) ; `pnpm index`, commit de dist/.

## Décisions et hypothèses
- Adresse : Avenue Gouverneur Bovesse 4F, 5100 Jambes (Namur), jamais le siège BCE. Horaires du site officiel.
- Fermeture à minuit = `24:00` (comparaison des créneaux et schema.org OK).
- Avis d'exemple conservés (marqués) faute d'avis réel ; à retirer si la revue préfère.
- Photos 02, 03, 04, 07, 08 montrent des clients : usage ambiance en vignettes carrées, pas de légende nominative.
- À emporter : modalités inconnues, aucun CTA de commande.
- Données non vérifiées : GPS (milieu de rue), horaires (Schlouk Map 9h-23h30, Cirkwi 8h-24h).

## Phase 2 (motion, signature, mobile, reduced motion) : fait
- Mesures Playwright (1440, 1280, 1024, 390, 360, 320 ; 6 pages) : 0 erreur console, loader clos partout, aucun lien d'en-tête inerte (clics réels : 6 liens OK, `elementFromPoint` = `<a>`), bas de page 1440 : bande du site, mention « Maquette KYW, certaines données sont illustratives » et logo KYW visibles.
- Signature « La table » : (1) le rail mobile s'affichait aussi en desktop (`.rail` écrasait `.table__rail { display: none }`) : corrigé par `.table .table__rail` ; (2) les tirages recouvraient le titre « La table » et sa consigne : 12 positions refaites dans `site.ts` (deux rangées + deux tirages latéraux, bande centrale libre), objets verre / citron / fourchette déplacés hors du titre ; (3) anneau « attrapez-moi » qui se chevauchait (« ATTR ATTR ») : deux répétitions, `textLength=270`, main centrale qui ne tourne plus.
- Glisser d'un tirage (souris) : OK (dx 157, dy -42) ; flèche droite : +16 px ; reduced motion : 6 objets visibles, 0 animation en cours, loader absent, 0 texte caché.
- Carte / à emporter / accueil : prix longs (« 60,00 € (2 pers.) / 120,00 € (4 pers.) ») débordaient (436-449 px à 360-390) : classe `plat--long` (prix sous le nom, sans pointillés) + `min-width: 0` sur `.plat__nom` ; plus de débordement en émulation desktop 320 à 390.
- Marquee d'état testé par `page.clock` (fuseau Europe/Brussels) : ouvert, fermé avant ouverture, fermé après minuit, « jusqu'à minuit » vendredi/samedi : corrects.
- `body { overflow-x: clip }` ajouté (aucun défilement horizontal réel : `scrollX` reste 0).
- Build OK (`scripts/build-site.mjs`), `pnpm index` lancé.

## Reste (phase 3 / captures)
- Émulation mobile tactile (`isMobile`) : `documentElement.scrollWidth` = 396 (carte, terrasse) et 401 (histoire) à 390, pour 390 sur accueil, à emporter, réservation : le `#gl` fixe prend 401 de large, cause non trouvée (pas l'objet de hero, pas le rail ; tout `display: none` ou retrait de nœud remet 390 : mesure instable). Aucun défilement réel (`scrollX` 0). À contrôler par la capture mobile ; piste : un enfant de `.hero--page` (h1 `nowrap` + SplitText) en mobile.
- Contrastes réels non mesurés (axe) ; `.section--canard` pastille « fermé » ; RAPPORT.md ; `gabarits/UTILISATION.md` (interdit ici : guinguette | brasserie-le-bovesse).
- Hero desktop : 4 objets sur 6 chevauchent la boîte du texte (voulu : ils flottent autour du titre, aucun ne couvre un bouton ; vu sur capture 1440).

## Phase 3 (QA) : faite
- scrollWidth mobile 396/401 corrigé (html overflow-x hidden ≤ 767 px, nav fixe sans translate) : 390 sur 7 pages.
- 404 réelle : 0 violation axe (QA-build visait la 404 brute de serve.mjs). RAPPORT.md écrit. Build final OK, pnpm index OK.
- Reste (hors périmètre) : gabarits/UTILISATION.md, revue.
