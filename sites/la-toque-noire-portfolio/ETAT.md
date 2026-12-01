# ETAT — la-toque-noire-portfolio, passe construction-1 (phase 1 sur 3)

## Fait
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
