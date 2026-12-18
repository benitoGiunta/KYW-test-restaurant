# ETAT sabai-sabai-portfolio (phase 1 sur 3, construction-1)

## Fait
- Gabarit Ardoise (copié de le-felicien-portfolio, corrigé), contenu remplacé : site.ts + carte.json (≈ 100 lignes réelles), 18 photos WebP + 16 aperçus 4:5, favicon, OG.
- 7 pages : accueil, carte, formules, plats, histoire (la maison), réservation, 404. Pied KYW, noindex, mention maquette, lang fr vérifiés dans dist.
- Build OK : `scripts/q.sh sabai-build node scripts/build-site.mjs sites/sabai-sabai-portfolio` -> dist/sabai-sabai/portfolio/ (3,4 Mo).
- DESIGN.md (matrice, décisions).

## Reste (phases 2 et 3)
- Aucune QA navigateur ni animations avancées faites : shoot/audit, mobile 320 à 390, contrastes de l'accent orange, clics réels d'en-tête, bas de page 1440.
- Vérifier le défilement des onglets avec 13 catégories par onglet (longueur) et les aperçus au survol ; `.footer__logo` (ancien `<img>`) est maintenant un `<p>` : contrôler le style.
- RAPPORT.md, `pnpm index`, commit de dist (non fait), `gabarits/UTILISATION.md` non mis à jour (gabarits/ protégé) : ajouter « sabai-sabai » à la ligne ardoise.
- OG image : Pad Thai recadré, à valider. Pas de mise en page spéciale pour l'état « ouvert » : la barre d'état lit les horaires 12:00-22:30.

## Placeholders / données non prouvées
- Photos : toutes de l'enseigne (pas de salle). Aucun élément inventé ; téléphone = numéro central (note affichée en réservation) ; geo null (lien carte par recherche d'adresse) ; aucun avis.
- Presse : La Libre 22/05/2025, date de fondation Ixelles 2003 reprise avec « selon la presse ».

## Décisions
Ardoise malgré 3 usages (seul gabarit à carte de 100 lignes) ; onglets Entrées/Plats/Desserts ; page salle remplacée par Les plats ; nom « Sabai Sabai ».
