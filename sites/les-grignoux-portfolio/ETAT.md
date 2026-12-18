# ETAT, les-grignoux · portfolio · PHASE 3 FAITE (QA, 18/12/2026, voir RAPPORT.md ; nav mobile corrigée, build OK) ; phase 2 sur 3 faite (construction-2, 18/12/2026) ; phase 1 en dessous

## Phase 2 (construction-2) : fait
- Table (signature) : `.table .table__rail` (le rail s'affichait en desktop, section 1571 px) ; `.table { padding-block: 0 }` donc section = 100svh ; titre sur une ligne en desktop ; 2 rangées de 4 tirages (y 2-4 % et 62-64 %) avec bande libre au centre ; 3 objets (verre, citron, fourchette) repositionnés hors du titre.
- Interactions : glisser (souris testée : le tirage suit), flèches (Maj = 48 px, testé), bouton « Tout remettre en place » (apparaît au premier tirage attrapé, testé), badge « Attrapez-moi » qui s'efface, pose (`is-pose`, rebond de 0,45 s) au relâchement, ombre au survol.
- Mobile : rail sans décalage (marge négative annulée), texte « Faites glisser les photos », badge masqué, hero : parasol hors du titre ; objets du hero flottent de 7 px (3 px avant, invisible).
- Marquee d'état : heure et jour de Bruxelles par `Intl` (plus l'heure locale du visiteur).
- Formules : mot « Ciné » replacé à 78 % (visible sous les cartes), étiquette « Les formules » dégagée.
- Reduced motion : grille statique propre (cartes pleine colonne, gouttière), aucun texte caché (0 élément opacity 0 ou hidden), bouton de remise masqué, pas de débordement.
- Mesures (sondes Playwright ciblées, pas de shoot complet) : aucun débordement horizontal à 320, 390, 768, 1024, 1440 sur les 6 pages ; clics réels sur chaque lien d'en-tête (6 pages x 6 liens, 1440) : URL change, `elementFromPoint` = le bon `<a>` ; bas de page 1440 : mention Maquette KYW et logo KYW visibles ; 0 erreur console.
- Build OK (`scripts/q.sh`), `dist/les-grignoux/portfolio/` régénéré. `pnpm index` non lancé (session mère).

## Reste (phase 3 + captures)
- Shoot/audit complets par l'agent captures ; contrastes (vert pomme, vert foncé, `.obj--corail` sur anthracite) non mesurés par axe ici.
- Mot « Ciné » en mobile : masqué derrière les cartes (acceptable, décoratif).
- Photos de plats et de terrasse toujours absentes ; tirages « Caféo » = autre établissement (légendés).
- RAPPORT.md à écrire ; `gabarits/guinguette` et `UTILISATION.md` à corriger par la session mère (mode figé).
- Piège : `scripts/planche.py` doit passer par `q.sh` ; un build pendant un probe vide `dist/` (ne pas rebuilder pendant une sonde).

## Phase 1 : fait
- Gabarit guinguette copié (hors `gabarits/`, non modifié), DESIGN.md (matrice, décisions), contenu complet dans `src/data/site.ts` + `src/data/carte.json` (tiré de donnees.json).
- 7 pages : accueil, carte, la maison (`/histoire/`), terrasse, cinéma (`/cinema/`), venir (`/venir/`), 404. Mise en page statique, tokens adaptés (vert pomme / anthracite).
- 8 recadrages carrés dans `public/photos/s/`, photos de salle, logos des autres maisons, og.jpg, favicon.
- Build OK : `dist/les-grignoux/portfolio/` (1,4 Mo), noindex, mention Maquette KYW, pied KYW.

## Reste (phases 2 et 3)
- QA navigateur : shoot, audit, clics réels d'en-tête, capture du bas de page (leçon intégrée du prompt), mesures de débordement 320 à 1440.
- Motion : vérifier hero (objets), table (8 tirages positionnés pour 12 : contrôler chevauchements y 48-52 %, zone vide à droite en bas), avis→formules (`data-avis`, mot « Ciné »), marquee d'état (24:00 affiché 00:00).
- Contrastes du vert pomme (surface) et du vert foncé (texte) à mesurer ; `.obj--corail` sur anthracite.
- Photos libres placeholder (plats, terrasse) non téléchargées : photos.mjs (picsum) ne donne pas de plats ; à décider.
- RAPPORT.md non écrit (phase 3).

## Décisions / hypothèses
- Restaurant retenu : Brasserie Sauvenière, 12 place Xavier Neujean (pas le siège ASBL).
- Aucun avis, équipe, histoire, privatisation inventés ; slogan et titre dérivés de CinéMiam, faits maison, bière locale.
- Horaires = bar ; cuisine en sous-ligne ; fermeture « 24:00 » (affichée 00:00, JSON-LD 23:59).
- Chemins renommés : `/reservation/` → `/venir/`, `/emporter/` → `/cinema/`.
- Pièges : `gabarits/UTILISATION.md` à compléter par la session mère (mode figé : « les-grignoux » pour guinguette) ; les 3 tirages Caféo sont d'un autre établissement (légendés).
