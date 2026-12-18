# ETAT lunch-garden-portfolio (phase 1 sur 3, 18/12/2026)

## Fait
- Gabarit **guinguette** copié (sans node_modules/dist), package renommé, DESIGN.md écrit (matrice, décisions, adéquation ~82 %).
- `src/data/site.ts` réécrit entièrement depuis donnees.json / dossier.md : établissement Jambes, horaires 8h30-21h30 7j/7, jours de fête, carte en français (sans prix inventés), 5 deals à prix réels, histoire, valeurs, équipements, groupes. Avis : 3 exemples marqués `placeholder`.
- 31 photos du dossier recadrées en WebP (1600 px + carrés 640 dans `public/photos/s/`), 26 réellement utilisées ; og.jpg ; favicon LG.
- Pages : accueil, carte, histoire (La maison), kids, groupes, venir, 404. Anciennes pages terrasse, emporter, reservation supprimées ; en-tête, pied, marquee, Base (titre, JSON-LD sans `acceptsReservations`) adaptés.
- Tokens : `--c-canard` passe au vert `#0a4a3d`.
- Build OK (`scripts/q.sh build pnpm build:site sites/lunch-garden-portfolio`), 7 pages, noindex, mention Maquette KYW (composant kyw-footer), un seul `<footer>` (pied du gabarit passé en `<section>`).

## Reste (phases 2 et 3)
- Aucun contrôle navigateur fait : contraste du corail sur le vert (note de base.css ligne 183, calibrée sur l'ancien canard), débordements mobile 320/360/390, hero à 4 tailles, pastilles `illu` / `vege`, badge « attrapez-moi ».
- Vérifier la page kids (photo verticale `enfant-pannenkoek` recadrée en carré par `attention`) et le texte « Sur place » de venir.
- Animations / signature : le moteur du gabarit est inchangé ; relire `setup.ts` (rideau, loader) avec le nouveau contenu ; tester le marquee d'état (`page.clock`, Europe/Brussels).
- RAPPORT.md, sloplint, audit, publication : phases suivantes. `pnpm index` non lancé (à faire en fin de construction).
- `gabarits/UTILISATION.md` à compléter par la session mère (guinguette : lunch-garden), gabarits/ protégé.

## Décisions et hypothèses
- Établissement : restaurant de Jambes (hypothèse du dossier), pas le siège de Zaventem.
- Site en français (le client est en néerlandais) ; baseline « C'est là qu'on se retrouve » = traduction de « Daar vinden we elkaar ».
- Téléphone : 0490/47.59.25 du site client ; un annuaire tiers donne +32 81 30 97 72 (à confirmer). E-mail info@lunchgarden.be (contact général, affiché sur « Nous trouver »).
- Faillite de janvier 2025 et reprise : volontairement absentes du site (à confirmer, non utiles à une maquette) ; note Tripadvisor 2,9 non affichée.
- Dates des suggestions saisonnières du site client non reprises (obsolètes) ; Verwenontbijt « le dimanche, selon restaurant » (à confirmer).
- Pas de réservation en ligne : CTA « Nous trouver » ; groupes → formulaire du site client (`lunchgarden.be/nl/groepen`).
- Placeholders : 3 avis d'exemple (accueil), marqués « exemples » ; aucun autre élément inventé. Photos : celles de la chaîne, pas de Jambes (à signaler au client).
