# ETAT — brasserie-126 · portfolio · phase 1 (construction-1)

## Fait
- Gabarit guinguette copié (sans node_modules, dist, ETAT/RAPPORT/REVUE du gabarit) ; package renommé.
- DESIGN.md (matrice, sections, art direction, adéquation 70 %).
- `src/data/site.ts` réécrit depuis dossier.md / donnees.json : adresse, téléphone, e-mail du site actuel, horaires
  (mar-sam 12:00-14:30 et 18:00-20:30, dim midi, lun fermé), Facebook, histoire (4 paragraphes du site actuel), chalet.
- Pages : accueil, carte, la maison (histoire), terrasse et chalet, réservation (téléphone/e-mail, sans formulaire), 404.
  Page « À emporter » supprimée (+ lien d'en-tête).
- Photos : 1 photo client (charcuterie-vin, 851x315, non agrandie) + 10 photos libres Picsum/Unsplash (placeholder, crédits
  dans `site.ts` `credits` et affichés sur la page la maison), versions carrées dans `public/photos/s/`.
- Favicon « 126 », og.jpg générés. JSON-LD sans geo ni acceptsReservations (inconnus).
- Build OK : `scripts/q.sh portfolio-build node scripts/build-site.mjs sites/brasserie-126-portfolio` → dist/brasserie-126/portfolio/.
  Contrôles statiques : aucun reste du gabarit (potes, chefs, Zenchef), mention « Maquette KYW » et noindex sur chaque page.

## Reste (phases 2 et 3)
- Aucun rendu navigateur vérifié : mesurer hero (h1 « Chez Del et Geo » en 2 lignes), tirage client 851x315 sur la
  page la maison et l'accueil, table à 10 tirages (positions x/y recalculées à la main, risque de trous/chevauchements),
  rail mobile (8 premiers tirages), marquee, 390 px.
- Animations/signature (saisie des objets, table) : héritées du gabarit, non testées.
- Tests réels de clics en-tête et capture du bas de page (leçon commune), audit axe, sloplint.
- RAPPORT.md (placeholders, shoot/audit) en phase 3.

## Décisions et hypothèses
- Malgré l'alerte faillite du dossier, développement demandé par l'orchestrateur : contenu neutre au présent, à valider.
- Nom des hôtes « Del » et « Geo » : tels qu'écrits par le site actuel (pas de noms de famille affichés).
- Aucune note d'avis (Restaurant Guru 4,5/79, resto.be 8,8) affichée : non vérifiée en direct.
- STUDIO126 / KARAOKE126 : cités sans description au-delà du dossier (« cocktails, tapas » au chalet).
- Carte réelle = « repères » sans prix ; carte longue d'exemple conservée, bandeau « exemple » et astérisques.

## Pièges / à signaler
- `gabarits/UTILISATION.md` non modifié (dossier protégé) : ajouter « guinguette | brasserie-126 ».
- Le gabarit guinguette embarquait les photos et textes de Les Potes au Feu : tout a été retiré (grep propre).
- Pas de `playwright install`, aucun serveur lancé dans cette phase (aucun PID à arrêter).
