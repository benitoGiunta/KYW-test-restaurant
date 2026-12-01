# ETAT — la-toque-noire-portfolio, passe construction-2 (phase 2 sur 3 faite ; phase 1 ci-dessous)

## Phase 2 (construction-2) : fait
- Mesures navigateur (Playwright maison, serveur port 4471, arrêté) sur 7 pages x 1440/1024/390/360/320 : aucun débordement horizontal (scrollWidth = clientWidth), aucune erreur console ni requête échouée, `is-loaded` posé partout.
- Clics réels de l'en-tête (1440, 4 pages de départ x 5 liens) : `elementFromPoint` renvoie un `<a>`, l'URL change. Bas de page 1440 : bande du site, mention « Maquette KYW, certaines données sont illustratives » et logo KYW visibles.
- Levée (signature) vérifiée à p = 0, 0,4, 0,75, 1 en 1440 et 390 : la photo paysage 1600x1067 recadre bien, le titre « NOIRE » rétrécit en coin, le marquee à 7 rubriques traverse sans trou. Hero : CTA en flottaison (y 491 en 1440x900, ~530 en 390).
- Compte à rebours testé avec `page.clock` à 7 instants (mer. 10:00, 13:00, 15:00, sam. 12:00, 23:00, dim. 12:00, 20:00) : « C'est ouvert jusqu'à 14:30 », prochain service mer. 12:00 / 18:30 / lun. 12:00, jours affichés seulement si > 0. Ajout : libellés singulier/pluriel (« 1 jour », « 1 heure ») dans `setup.ts`.
- Reduced motion : `html.motion` absent, aucun élément caché, secondes masquées, levée ramenée à 100svh (`html:not(.motion) .levee`, avant : 350svh de photo plein écran statique), recap de réservation sans animation.
- Mobile : liens de l'en-tête, marque, puces, `.link`, `.fleche` portés à 44 px (règles `(pointer: coarse), (max-width: 767px)`), `--hdr` relevé à 7rem sous 768 px (en-tête mesuré 112 px). Plus aucune cible < 40 px hors liens en ligne.
- Interactions et états : formulaire de réservation testé (envoi vide bloqué par la validation native, états `:user-invalid` tomate, récap focus + animation, « Modifier » rend la saisie), `:active` des boutons, 404 chargée.
- Build : `scripts/q.sh portfolio2-build node scripts/build-site.mjs sites/la-toque-noire-portfolio` passe (7 pages).

## Phase 2 : reste pour l'agent captures et la phase 3
- Shoot complet, audit axe, contraste des textes sur photo (marquee sur la photo plein écran, légende de la levée), planches 1440/390/reduced.
- Nombre de la ligne « 01 JOURS » : le libellé suit désormais le pluriel ; vérifier visuellement la largeur du compte en 320.
- `pnpm index`, commit de `dist/`, publication par la session de correction (non faits ici).
- Faux positifs connus : `skipLinkFirst`, 404 de serveur sans h1.
- `gabarits/UTILISATION.md` toujours à mettre à jour par un agent autorisé (forno : dolce-vita-wepion, la-toque-noire).

## Phase 1 : fait
- Gabarit forno copié, adapté : DESIGN.md (matrice, sections, art direction), site.ts + carte.json (carte réelle générée depuis donnees.json), 7 pages (accueil, carte, pates, histoire = La maison, a-emporter, reservation, 404), Header, Footer (crédits photos), Base (JSON-LD sans geo, reservation sans url), tokens (noir de toque), favicon, OG.
- Photos : 8 Unsplash en WebP (1600, 960, carré 520), toutes placeholder, crédits dans le footer et la page La maison.
- Build : `node scripts/build-site.mjs sites/la-toque-noire-portfolio` passe (7 pages) ; noindex, mention Maquette KYW et pied KYW vérifiés sur les 7 pages dans dist ; aucun tiret cadratin ni reste « Potes/Forno/Zenchef ».

## Reste (phases 2 et 3)
- QA navigateur (shoot, audit, clics réels de l'en-tête, bas de page en 1440), mesures de débordement, 320/360/390.
- Motion : vérifier la levée avec la photo 1600x1067 (ratio paysage au lieu de carré), `.hero__photo` en 960x640, marquee à 7 rubriques (largeur de piste).
- `.puces` et `.fin__credit` ajoutés sans test visuel ; `max-width: 10ch` du h1 de page-hero (« Cuisine italienne », « L’amour du produit ») à vérifier.
- Compte à rebours : horaires midi + soir, lun-ven ; vérifier le libellé et `page.clock` à plusieurs instants.
- `pnpm index`, commit de dist/ (dist/la-toque-noire/portfolio/ construit, non commité à ce stade), publication par la session de correction.

## Décisions et hypothèses
- Gabarit forno malgré son usage par dolce-vita-wepion (seul gabarit à carte longue sans photo de plat).
- Horaires : midi lun-ven 12:00-14:30 (annuaires, marqué « à confirmer »), soir lun-sam 18:30-22:00.
- Réservation = téléphone (eatbu) ; pas de lien eatbu ; lien de commande = site actuel (Takeaway).
- Aucun fondateur, chef, équipe ni date : inconnus. Avis : 3 extraits réels sourcés, note Google non affichée (écart 280/297 entre sources) ; Takeaway 5/5 sur 54.
- Pas de GPS : itinéraire par recherche OpenStreetMap sur l'adresse.
- `gabarits/UTILISATION.md` non modifié (gabarits protégé) : ajouter « forno : dolce-vita-wepion, la-toque-noire ».
