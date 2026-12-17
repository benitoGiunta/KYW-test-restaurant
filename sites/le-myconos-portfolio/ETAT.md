# ETAT : le-myconos, portfolio, phase 1 sur 3 (17/12/2026)

## Fait
- Gabarit guinguette copié et adapté ; DESIGN.md (matrice, décisions) ; `src/data/site.ts` + `carte.json` (carte réelle de mai 2026, 11 catégories, tirée de donnees.json par jq).
- 6 pages : accueil, carte, histoire (la maison), terrasse (terrasse et groupes), reservation, 404 ; page emporter supprimée (menu et sitemap suivent).
- 8 photos du dossier en WebP (`public/photos/` et `s/` 640 carré), horodatages 2005 recadrés (bas 14 %), og.jpg depuis la façade.
- Build OK : `dist/le-myconos/portfolio/` (6 pages), noindex, mention Maquette KYW, KywFooter.

## Reste (phases 2 et 3)
- Motion/QA navigateur non faits : vérifier hero 1440/390 (objets, titre « Le soleil de Grèce »), table (8 tirages en 2 rangées), carte accueil, loader brochette, contraste du texte sur ciel `#7fb4e8`, `scrollWidth` 320/360/390, états ouvert/fermé (mercredi fermé, jeudi soir seul).
- Favicon encore celui du gabarit (public/favicon.svg) : à refaire en bleu (M).
- Photos de plats libres illustratives (aucune au dossier) : à décider.
- Sloplint, audit, RAPPORT.md.

## Décisions et hypothèses
- Adresse : 8 rue de la Halle (site et menus), pas 12-14 (siège BCE).
- Téléphone seul : pas de bouton de réservation en ligne, pas d'e-mail (inconnu, jamais affiché).
- Slogan « mézès, grillades et nappes bleues, rue de la Halle » = copy proposée, `placeholder: true` (pastille « exemple »). Titre du hero tiré de l'extrait de presse.
- Photos 04 (serveur) et 07 (convives identifiables) non utilisées.
- Takis, Vangelis, Alexandra : source L'Avenir (janvier 2016), « à confirmer » au dossier (1986 : mois incertain). Aucune date relative ni nombre d'années affichés.
- Avis : sources limitées à la plateforme, pas de pseudonymes, pas de note.
- Annonce de fermeture (23-25, 30-31/12 et 1/01/2027) en dur dans `site.annonce` : à retirer après le 1er janvier 2027.
- Horaires du pied de page du site actuel (« 18h à 23h » sans jour) ignorés, comme au dossier.
- Titre d'objets : le gabarit garde les classes `corail`/`canard` (couleurs bleu ciel / marine).
- `gabarits/UTILISATION.md` non mis à jour (gabarits/ protégé) : ajouter « guinguette | le-myconos ».
- Sections « terrasse : places, saison, horaires » volontairement absentes (inconnues).
