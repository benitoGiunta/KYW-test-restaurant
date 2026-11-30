# ETAT — coulisses-de-namur-portfolio (phase 1 sur 3, construction-1)

## Fait
- Gabarit Ardoise copié, renommé, contenu entièrement remplacé (`src/data/site.ts`) depuis dossier.md / donnees.json.
- Tokens bordeaux, favicon (C sur rouge marque), OG 1200x630 (logo sur fond clair), logo WebP, 11 photos en WebP à leur taille native.
- 7 pages : accueil, carte, menus (/formules/), salle, la maison (/histoire/), réservation, 404. Équipe, avis cités, bon cadeau, privatisation supprimés.
- Build OK (`pnpm build:site`) ; noindex, mention « Maquette KYW », pied KYW présents sur les 7 pages ; aucun tiret cadratin.
- DESIGN.md écrit (matrice et décision).

## Reste (phases 2 et 3)
- Animations/engine : vérifier qu'aucun `data-intro` ne reste seul, contrôler la suggestion du jour, la barre d'état, les onglets midi/soir (le midi n'a que la catégorie « Le midi » + les 3 catégories communes).
- QA navigateur (shoot, audit, clics réels en-tête 1440, capture du bas de page), mobile 375.
- Photos : miniatures 226 à 760 px agrandies (salle `bar-salle` 760 px en 16/9 : flou) ; envisager photos libres placeholder (`photos.mjs`) ou recadrage plus petit. `.galerie` impose 4/5 sur des images 226 px.
- Vérifier le rendu de `.formule__prix` sans prix (mentions « 2 ou 3 services »), la grille à 3 colonnes et la section Noël sur fond clair.
- RAPPORT.md, `pnpm index`, mise à jour `gabarits/UTILISATION.md` (par la session mère).

## Décisions / hypothèses
- Slug « coulisses-de-namur » mais restaurant à Floreffe (adresse Rue Emile Lessire 1). Photos probablement de l'ancien local : marquées « à confirmer » dans le texte.
- Suggestions du jour : plats réels de la carte, planning illustratif (`placeholder: true`, marque visible) ; lundi et dimanche fermés sont réels.
- Menu de Noël : prix du visuel, année et dates « à confirmer ». Lunch / Artistes : sans prix (Facebook non consulté).
- Notes publiques (Resto.be 9,1 etc.) affichées avec « à confirmer » ; aucune citation d'avis.
- Descriptions des plats nulles du dossier laissées vides ; « cuisson longue » conservé pour l'os à moelle.
- Placeholders : suggestions du jour (5 lignes), notes publiques, texte « photos d'avant le déménagement ».
