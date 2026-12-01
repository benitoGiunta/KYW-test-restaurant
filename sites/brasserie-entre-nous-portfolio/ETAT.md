# ETAT : brasserie-entre-nous · portfolio · phase 3 sur 3 faite (QA terminée)

## Fait
- Gabarit guinguette copié, renommé ; DESIGN.md (matrice, décisions) ; contenu `src/data/site.ts` + `src/data/carte.ts` (carte réelle, 46 lignes).
- 7 pages construites : accueil, carte, la maison (`/histoire/`), terrasse, à emporter, réservation (téléphone, e-mail), 404.
- 12 photos WebP (`public/photos/`, `s/` en 640 carrés), crédits dans `credits.json`.
- Build OK : `dist/brasserie-entre-nous/portfolio/`.

## Phase 2 faite (01/12/2026)
- Motion du gabarit conservé et vérifié : hero (objets qui tombent, saisissables à la souris et aux flèches, retour hors du texte par design), table de 12 tirages draggables, avis, marquee d'état. Corrigé : les boîtes du hero (`h1`, `.actions`) interceptaient le glisser des objets (`width: fit-content`) ; les tirages couvraient le titre de la table (deux rangées de 6, bande centrale libre) ; le rail de photos s'affichait aussi en desktop (`.table .table__rail`) ; badge « attrapez-moi » déplacé à droite au milieu.
- Signature : objet `chope` (bière) ajouté (hero et table), OG image refaite (vert bouteille, chope, nom), colophon des crédits photos dans le pied de page.
- États : marquee « Fermé en ce moment, prochain service demain à 9 h » (heures en français aussi dans les horaires, `heureFr`).
- Mobile 320/360/390 : plus de fenêtre élargie (`overflow-x: clip` sur `.grille-photos` et `.section--canard`), cibles tactiles 44 px (`pointer: coarse`), marque d'en-tête réduite. Reduced-motion : objets visibles, aucun élément caché après défilement.
- Contrôles passés : clics réels sur les 6 liens d'en-tête de 6 pages (1440), bas de page (mention Maquette, logo KYW visibles), 0 erreur console, 0 débordement, `width`/`height`/`alt` sur toutes les images. Build OK.

## Reste
- Phase 3 : shoot/audit par l'agent captures, QA, RAPPORT.md, sloplint.
- Image du bloc « La maison » : un seul fichier 1600 px, sans `srcset` (à passer en 800 w si le LCP le demande).
- Mobile : le rail de la table et les captures complètes (planche) n'ont pas été relus visuellement.

## Décisions et hypothèses
- Horaires du site actuel retenus (contradiction avec Rankeat signalée à l'écran) ; réservation par téléphone uniquement ; entrecôte 23,00 €.
- Photos : une seule photo cliente, d'illustration (hero-stock), recadrée ; 10 photos libres Picsum, toutes `placeholder: true`, légendes neutres.
- `gabarits/` non modifié ; `gabarits/UTILISATION.md` à compléter par la session mère (guinguette : brasserie-entre-nous).
- Non lancé : shoot, audit, sloplint (hors phase 1).

## Phase 3 faite (01/12/2026)
- QA : nav mobile ne déborde plus, parasol du CTA hors du titre ; RAPPORT.md écrit ; build OK.
- Reste : contraste du pied KYW sur la 404 (paquet), pages secondaires non capturées.

## Revue 1 faite (01/12/2026, relecteur-site)
- REVUE-1.md écrite : verdict A_CORRIGER, 0 F0, 1 F1 (notes de suivi visibles au visiteur), 5 F2, 6 F3.
- Reste : révision des F1/F2 (voir REVUE-1.md), puis revue passe 2. Le « contraste du pied KYW sur la 404 » vu par le QA vient de la 404 brute de serve.mjs : la vraie `404.html` n'a aucune violation serious.

## Revue 2 faite (01/12/2026, relecteur-site)
- REVUE-2.md : verdict A_CORRIGER, 0 F0, 0 F1, 1 F2 (« Pour en parler, appelez le… » sur /terrasse/, procédure déduite), F3 repris (acceptsReservations, eyebrows, remplissage, fichiers photos inutilisés dans dist).
- Les 6 corrections de REVISION-1 (F1-1, F2-1 à F2-5) sont confirmées ; axe 0 sur 35 cas, 0 erreur, LCP 2,26 s, CLS 0,010.

## Publication (agent publication, 01/12/2026)
- Build de contrôle OK (exit 0), dist/brasserie-entre-nous/portfolio/ régénéré ; noindex et pied KYW présents.
- Gate : aucune F0/F1 restante dans la dernière revue (portfolio REVUE-2 A_CORRIGER 0 F0/0 F1 ; awwwards REVUE-1 A_CORRIGER 0 F0/0 F1 ; legacy REVUE-2 PUBLIABLE).
- Non fait : pas de publication (publier.sh réservé à la session de correction) ; pas de critique jury indépendante (awwwards).
- Piège : awwwards n a qu une revue (REVUE-1) ; F2 restants à traiter en correction.
