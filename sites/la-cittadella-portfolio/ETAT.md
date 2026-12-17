# ETAT, la-cittadella-portfolio, phase 1 sur 3 (construction-1)

## Fait
- Gabarit guinguette choisi (matrice dans DESIGN.md), copié dans `sites/la-cittadella-portfolio/`, `package.json` renommé.
- Contenu : `src/data/site.ts` (coordonnées, horaires du /contact, zones, code ECO-10, histoire du site, reseaux) + `src/data/carte.json` (87 lignes réelles).
- Pages : accueil, carte, la maison (`/histoire/`), livraison (`/livraison/`, remplace terrasse et emporter supprimées), réservation, 404. Mise en page statique ; mention KYW + noindex présents.
- Photos WebP (1600 px max, carrés 640 dans `photos/s/`), og.jpg, 4 objets SVG redessinés, tokens recolorés.
- Build OK : `scripts/q.sh cit-build node scripts/build-site.mjs sites/la-cittadella-portfolio` → `dist/la-cittadella/portfolio/` (6 pages).

## Reste (phases 2 et 3)
- Aucune QA navigateur faite : mesurer hero 1440/1280/1024/390, débordements, saisie des objets et des tirages (6 tirages au lieu de 12 : positions `x/y` à revoir), rail mobile, loader.
- Texte du loader et animations (setup.ts) non touchés : vérifier badge d'ouverture (marquee) avec les horaires midi + soir, samedi soir seulement.
- Favicon (`public/favicon.svg`) encore le gabarit : dessiner un favicon pizza ; `logo-pictogramme` supprimé.
- Tester le clic réel sur les liens d'en-tête et la capture du bas de page (leçon intégrée du prompt).
- Photos libres (`photos.mjs`) non tentées : 1 vraie photo seulement ; à ajouter en placeholder avec crédit si la table paraît vide.
- RAPPORT.md (placeholders, audit) à écrire en phase 3 ; `pnpm index` et commit faits en fin de phase 1.

## Décisions et hypothèses
- Horaires : page /contact du site (10h30-14h15 / 17h-22h45, samedi soir, mercredi fermé) ; mention « à confirmer, sources divergentes » affichée.
- « Crée ta Pizza / Client » devient « Composez votre pizza / Votre pizza » ; autres noms de plats gardés tels quels (ex. « Proscuito », « Arabiata » : fautes du site client, à signaler).
- Prix « à partir de » rendus « dès X € ». Aucun avis, aucun nom de pizzaïolo, e-mail non affiché.
- Liste de quartiers (page livraison) tirée des 10 pages SEO du site actuel ; leur rattachement aux zones n'est pas prouvé (texte neutre).
- `gabarits/UTILISATION.md` non modifié (gabarits protégés) : à y ajouter « guinguette : la-cittadella ».
- Défauts de gabarit éventuels non corrigés dans `gabarits/guinguette/`.
