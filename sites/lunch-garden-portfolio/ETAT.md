# ETAT lunch-garden-portfolio (phase 2 sur 3 faite, 18/12/2026)

## Fait
- Gabarit **guinguette** copié (sans node_modules/dist), package renommé, DESIGN.md écrit (matrice, décisions, adéquation ~82 %).
- `src/data/site.ts` réécrit entièrement depuis donnees.json / dossier.md : établissement Jambes, horaires 8h30-21h30 7j/7, jours de fête, carte en français (sans prix inventés), 5 deals à prix réels, histoire, valeurs, équipements, groupes. Avis : 3 exemples marqués `placeholder`.
- 31 photos du dossier recadrées en WebP (1600 px + carrés 640 dans `public/photos/s/`), 26 réellement utilisées ; og.jpg ; favicon LG.
- Pages : accueil, carte, histoire (La maison), kids, groupes, venir, 404. Anciennes pages terrasse, emporter, reservation supprimées ; en-tête, pied, marquee, Base (titre, JSON-LD sans `acceptsReservations`) adaptés.
- Tokens : `--c-canard` passe au vert `#0a4a3d`.
- Build OK (`scripts/q.sh build pnpm build:site sites/lunch-garden-portfolio`), 7 pages, noindex, mention Maquette KYW (composant kyw-footer), un seul `<footer>` (pied du gabarit passé en `<section>`).

## Phase 2 (motion, signature, mobile, reduced motion) : faite
- Moteur de motion du gabarit conservé (loader, rideau, objets qui rebondissent, table draggable, avis) : relu, aucun changement de logique, 0 erreur console sur les 6 pages.
- Signature « grande tablée » : 12 tirages repositionnés en deux rangées (y 1-5 % et 63-68 %), titre « La grande tablée » libre à 1280, 1440 et 1920 (0 tirage sur le titre, mesuré) ; objets verre / citron / fourchette déplacés sur les bords de la bande du titre. Drag souris vérifié (dx 177, dy 71 après inertie).
- Mobile : `.table .table__rail` (le rail ne s'affiche plus en desktop) ; viewport élargi à 394-401 px sur les sous-pages (grille de tirages inclinés) corrigé : innerWidth = 390 et 320 sur les 6 pages ; plus de débordement.
- Lien d'évitement entièrement hors écran (dépassait de 14 px sous l'en-tête fixe).
- Marquee d'état : heure et jour de Namur (Intl Europe/Brussels), testé avec `page.clock` + fuseau New York : 07 h UTC fermé, 11 h UTC ouvert, 20 h 45 UTC fermé (21 h 45 à Namur). Libellé « Fermé en ce moment, prochain service … ». `min-width: 100vw` sur le groupe (pas de trou à 1920).
- Reduced motion (1440) : `html.motion` absent, aucun texte caché ni opacité nulle sur les 6 pages.
- Clic réel sur les 7 liens de l'en-tête à 1440 : 5 changent d'URL, les 2 autres sont Accueil sur l'accueil (attendu). Tab : lien d'évitement puis marque, nav, CTA, tous avec contour visible.
- Bas de page 1440 (capture fenêtre) : mention « Maquette KYW, certaines données sont illustratives » et logo KYW visibles.
- Build OK (`scripts/q.sh lg-p2-build pnpm build:site sites/lunch-garden-portfolio`), dist/lunch-garden/portfolio/ à jour.

## Reste (phase 3 et suite)
- Contraste corail sur vert (section corail, badge) non mesuré (axe) : à passer à l'audit.
- Pas de shoot complet ni de planche : agent « captures » ; vérifier kids (photo verticale `enfant-pannenkoek` recadrée) et le texte « Sur place » de venir.
- Faux positifs de mon contrôle de largeur à ignorer : liens de la nav mobile (barre qui défile dans son cadre) et `.carte` avant révélation (scale 1.15).
- RAPPORT.md, sloplint, audit, `pnpm index`, publication : phase 3 / session mère. `gabarits/UTILISATION.md` à compléter par la session mère.
- Leçon structurelle : `data/usage/test-4/lecons-proposees/lunch-garden.md` (mode figé, agents/ non modifié).

## Décisions et hypothèses
- Établissement : restaurant de Jambes (hypothèse du dossier), pas le siège de Zaventem.
- Site en français (le client est en néerlandais) ; baseline « C'est là qu'on se retrouve » = traduction de « Daar vinden we elkaar ».
- Téléphone : 0490/47.59.25 du site client ; un annuaire tiers donne +32 81 30 97 72 (à confirmer). E-mail info@lunchgarden.be (contact général, affiché sur « Nous trouver »).
- Faillite de janvier 2025 et reprise : volontairement absentes du site (à confirmer, non utiles à une maquette) ; note Tripadvisor 2,9 non affichée.
- Dates des suggestions saisonnières du site client non reprises (obsolètes) ; Verwenontbijt « le dimanche, selon restaurant » (à confirmer).
- Pas de réservation en ligne : CTA « Nous trouver » ; groupes → formulaire du site client (`lunchgarden.be/nl/groepen`).
- Placeholders : 3 avis d'exemple (accueil), marqués « exemples » ; aucun autre élément inventé. Photos : celles de la chaîne, pas de Jambes (à signaler au client).

## Phase 3 (QA) : faite (18/12/2026)
- QA-build.md lu ; 404 des captures = faux positif serveur (vraie 404 : 0 violation). `fetchpriority="high"` sur l'image hero (index, histoire). Build final OK, rapport dans RAPPORT.md.
- Reste : sloplint/index/publication par la session mère ; LCP mobile ~2,6 s bridé.
