# Plan de sections (section-layout-systems)

Motifs codés : SC scène, LI liste, PA palette, CI citation, GR grille, IX index+familles, CO colonnes, PL plan, AP appel.
Aucun motif 3 fois de suite ; chaque page a une forme exclusive (★).

## Accueil (fond : chaux → marine → eau → chaux)
1. SC ★ **Badigeon** : scène pleine page, lavis géant en débord, h1 « El Greco » blanc dessus, ligne « cuisine grecque familiale, rue de Sardanson à Bouge », CTA Réserver. Contenu : nom + lieu + action.
2. PA ★ **La palette** (R13, O7) : 5 plats réels avec prix posés chacun sur une Touche, en quinconce comme des dépôts de pinceau. Lien vers la carte. Fond chaux.
3. CI **Ce qu'en disent les tables** (O5) : fond marine, grande citation (avis Ced), note Tripadvisor 4,0 / 121 avis et Trustindex 4,2 / 700 avis avec sources, deux avis courts.
4. LI **Depuis 1986** : fond eau, une phrase et un lien vers la maison (le fait est développé sur la maison seulement, R15 : ici seulement l'année en appel).
5. AP **Une table ce soir** : appel propre à l'accueil (réserver + adresse en une ligne).

## Carte (R11 : 63 lignes → familles repliables, filtre, index collant)
1. Ouverture : h1 « La carte » sur Fond de lavis + chapeau ; h1 < 500 px.
2. SC ★ **Vedette** : Mezze signature en 6rem, description, 31,90 € ; puis ligne des signatures (spécialités) en touches.
3. IX ★ **Filtre + index collant + familles** : radios « Tout / Cuisine / Boissons » (CSS `:has`, sans JS), index collant (Touches), familles en `details` (cuisine ouvertes, boissons fermées en mobile), rubriques insécables, prix sur la ligne.
4. AP « Réserver pour goûter la carte ».

## Maison (histoire)
1. Ouverture : h1 « Une table de famille grecque à Bouge » sur Fond de lavis ; « 1986 » en affiche extrême (seul effet > 100 px de la page).
2. CI **La phrase du site** : citation du site (about-us) en grand.
3. GR ★ **Trois produits venus de Grèce** : feta AOP, huile d'olive de Crète, fèves de Santorin ; sous chacun, les plats de la carte qui les portent (calculé depuis les descriptions).
4. CO **Ce que les tables retiennent** : accueil de la patronne, mise en bouche offerte, terrasse au calme (extraits d'avis cités, attribués).
5. AP « Venir voir » → infos.

## Infos
1. Ouverture : h1 « Venir rue de Sardanson » sur Fond de lavis.
2. SC ★ **Le numéro** : 081 20 07 47 en très grand (seule occurrence géante du site, R16), lien tel.
3. PL ★ **Plan stylisé** : bloc d'accès dessiné (Trait = rue de Sardanson, Touche = le restaurant), adresse, lien OpenStreetMap ↗.
4. CO **Quand et comment** : horaires en phrase (R14), e-mail, Facebook ↗, Instagram ↗.
5. AP « Réserver ».

## 404
Badigeon réduit, « Cette page s'est diluée », liens vers les 4 pages.
