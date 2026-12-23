# Anti-slop (23/12/2026)

Impeccable 4.13.20 : avant 23 signalements (9 slop, 9 distincts) ; après 11 (0 slop, 4 distincts).

- Texte : flèches « → » retirées, « En savoir plus » et « Toute l'histoire » précisés, titre « Un décor parisien à Namur »,
  premier paragraphe de la maison sans « au cœur de » ni « ville-lumière », 404 et libellés d'avis simplifiés.
- UI : bandeau défilant rendu fixe (état seul sur mobile), surtitres « Horaires » / « Notes relevées » retirés, libellés,
  boutons et navigation en casse de phrase (titres en capitales conservés), texte minimal 13 px.
- Faux contenu : formulaire étiqueté (il ne transmet aucun champ à Zenchef).
- Qualité : h2 masqués sur la carte (niveau de titre sauté), img d'aperçu avec src, « Réserver » retiré de l'en-tête
  mobile (présent dans la barre basse ; la navigation débordait).
- Faits corrigés (source : data/restaurants/brasserie-francois/donnees.json) :
  - `horaires` : ouvert dès 10 h ; la barre disait « Fermé » entre 10 h et 12 h et entre 15 h et 18 h.
  - `type_cuisine`, `positionnement` : le titre d'accueil disait « Restaurant bistronomique » ; corrigé en « Brasserie ».

## Gardé
- `cramped-padding` (11, bandeau et sections pleine largeur avec `.wrap` interne) : faux positifs.
- Capitales des titres, onglets, nom ; mots géants « Salle, Terrasse, Cabanons » ; 404 « Effacé » ; loader : DA.
- Accroche « L'âme et le décor… » : baseline du client (donnees.json).
- Notes Petit Futé / Google via Sluurpy : sourcées par le dossier mais à vérifier avant mise en ligne réelle.
- Badges « maison », « local », « végé » : information.
