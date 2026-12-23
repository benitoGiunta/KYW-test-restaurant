# Anti-slop : grill-des-amis, legacy

DA protégée, inchangée : Darkroom colourway rouge, Sofia Sans Extra Condensed 200 et Barlow, mise en page, filet rouge du jour courant.

## Mesure Impeccable 4.13.20 (total / slop / distincts)
- Avant : 7 / 1 / 5
- Après : 3 / 1 / 2

## Changements
- Texte (18 reprises) : triade « passion et amitié », « pas X mais Y », « sublimer », « sans souci », « Pas que la viande »,
  h2 « Ce que nous croyons », « Venez partager notre passion », « De la conception… », « Nous sommes ici ».
- Carte (`src/data/carte.json`) : parenthèses et listes longues passées en description (Dgin, cocktails sans alcool,
  bières spéciales) ; prix et produits inchangés.
- Qualité : interligne des noms de plats 1,2 → 1,3.

## Signalements gardés
- `side-tab` sur `.sched__row.is-now` : filet rouge du jour courant, état réel déclaré dans DESIGN.md.
- `cramped-padding` ×2 (accueil, viandes) : section `sec--tight` collée à la précédente, l'espace vient de celle du dessus (faux positif).

## Faits corrigés
- Méta de `reserver` : « du lundi au samedi » → « les lundi, jeudi, vendredi et samedi »
  (`data/restaurants/grill-des-amis/donnees.json`, `horaires` : mardi et mercredi « fermé (à confirmer) »).
- « voir fiche explicative » (Menu Viandard, fiche absente du site) → « cinq viandes choisies par le chef, dès deux personnes »
  (même menu, `viandard` dans `src/data/site.ts`).

Contrôle : 8 pages construites ; accueil, carte, à propos et traiteur captés à 1440 et 390, aucun débordement horizontal.
