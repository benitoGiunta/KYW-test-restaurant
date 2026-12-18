# ETAT, les-grignoux · portfolio · phase 1 sur 3 (construction-1, 18/12/2026)

## Fait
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
