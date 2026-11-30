# ETAT — coulisses-de-namur-portfolio (phase 3 sur 3 faite, QA)

## Fait
- Gabarit Ardoise copié, renommé, contenu entièrement remplacé (`src/data/site.ts`) depuis dossier.md / donnees.json.
- Tokens bordeaux, favicon (C sur rouge marque), OG 1200x630 (logo sur fond clair), logo WebP, 11 photos en WebP à leur taille native.
- 7 pages : accueil, carte, menus (/formules/), salle, la maison (/histoire/), réservation, 404. Équipe, avis cités, bon cadeau, privatisation supprimés.
- Build OK (`pnpm build:site`) ; noindex, mention « Maquette KYW », pied KYW présents sur les 7 pages ; aucun tiret cadratin.
- DESIGN.md écrit (matrice et décision).

## Phase 2 (construction-2) : fait
- Motion du gabarit conservé (loader, rideau, lignes écrites, suggestion effacée/réécrite, onglets, aperçu photo au pointeur, prix écrits, mots géants, barre d'état). Vérifié en navigateur : aucun `data-intro` seul, aucun élément `visibility: hidden` après défilement, 0 erreur console sur 6 pages x 3 modes (1440, 375 tactile, reduced motion).
- Onglets midi / soir : panneau masqué sans déclencheur ScrollTrigger à 0 px ; à chaque changement d'onglet (clic ou flèches) les lignes se réécrivent. Défaut selon l'heure du visiteur. ARIA et clavier (flèches) vérifiés.
- Suggestion du jour : ouvre sur le jour réel (lundi/dimanche « Fermé… » sans marque illustrative), flèches OK, marque « suggestion illustrative » sinon.
- Reduced motion : pas de marquee, pas de clip, suggestion sans animation, loader absent, tout le texte visible.
- Mobile 375 : nom du hero ne déborde plus (`min(--t-mega, 16.5vw)`), barre basse en `minmax(0,1fr)` (ITINÉRAIRE n'était plus coupé), étiquettes `.ex` à la ligne, grille salle `minmax(0,1fr)` (débordement horizontal 393/375 corrigé), cibles tactiles >= 44 px.
- Finitions : « mar. au sam. » à la place de « mar. et mer. et… » (Ardoise.astro) ; texte statique de la barre d'état « Midi et soir, du mardi au samedi » (`servicesTexte`) ; mention sans prix (« 2 ou 3 services ») en `--t-l` (collision « serviceservices » corrigée) ; en-têtes du tableau d'horaires alignés sur les cellules.
- Photos minuscules : plus jamais agrandies (salle accueil max 27rem, maison 19rem, bandeau page salle 47,5rem à sa taille native, galerie figures max 15rem). Contrepartie : pages plus aérées.
- Clics réels en-tête 1440 sur 6 pages : 5/5 liens, `elementFromPoint` = `<a>`. Bas de page 1440 : mention « Maquette KYW » et logo KYW visibles au-dessus de la barre basse.
- Build OK (`scripts/q.sh`, 7 pages), noindex / mention / pied KYW sur chaque page, aucun tiret cadratin.

## Reste (phase 3 et session mère)
- Shoot complet + audit (agent captures) ; lire `QA-<étape>.md`. Points à regarder : hero 1440x900 (l'ardoise commence à y ~740, les onglets sont à peine visibles au premier écran), galerie de la page salle (6 figures alignées à gauche avec vide à droite), cohérence du centrage du bandeau salle (centré) avec le titre (à gauche).
- Photos : toujours aucune photo de plat ni du nouveau local ; envisager `photos.mjs` (placeholder) si la revue l'exige.
- RAPPORT.md, `pnpm index`, mise à jour `gabarits/UTILISATION.md` (session mère). `dist/` du site reconstruit mais `dist/index.html` non régénéré.

## Décisions / hypothèses
- Slug « coulisses-de-namur » mais restaurant à Floreffe (adresse Rue Emile Lessire 1). Photos probablement de l'ancien local : marquées « à confirmer » dans le texte.
- Suggestions du jour : plats réels de la carte, planning illustratif (`placeholder: true`, marque visible) ; lundi et dimanche fermés sont réels.
- Menu de Noël : prix du visuel, année et dates « à confirmer ». Lunch / Artistes : sans prix (Facebook non consulté).
- Notes publiques (Resto.be 9,1 etc.) affichées avec « à confirmer » ; aucune citation d'avis.
- Descriptions des plats nulles du dossier laissées vides ; « cuisson longue » conservé pour l'os à moelle.
- Placeholders : suggestions du jour (5 lignes), notes publiques, texte « photos d'avant le déménagement ».

## Phase 3 (QA) : fait
- Pages sans captures lues en ciblé ; mots géants coupés à 375 px corrigés (base.css l.181) ; build final OK ; RAPPORT.md écrit.
- Reste : `pnpm index`, publication par la session mère.

## Revue 2 (relecteur-site, 30/11) : faite
- REVUE-2.md écrite : A_CORRIGER (0 F0, 0 F1, 2 F2, 6 F3). Corrections de la passe 1 vérifiées une à une (tableau dans REVUE-2.md).
- Reste : F2-1 lead `/histoire/` (« ouverte depuis 2010 » à Floreffe), F2-2 logo absent de l'accueil et page salle mince, finitions F3 (panneaux, axe moderate, carte sous le pli, nbsp des guillemets).
- Serveur 4741 arrêté (PID 3964). Fichiers non commités.

## Publication (agent publication, test-3)
- Build de contrôle OK ; noindex, pied KYW et mention « Maquette KYW » présents sur toutes les pages ; `pnpm index` relancé.
- Aucun F0/F1 restant dans REVUE-2 : variante prête pour la mise en ligne par la session de correction (non faite ici : publication = `scripts/publier.sh`, pas dans ce rôle).
- Reste : F2/F3 de REVUE-2 (portfolio et awwwards), rien pour legacy.
