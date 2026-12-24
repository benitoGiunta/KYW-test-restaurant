# Plan de sections : Les Terrasses de Crupet (site D3)

Méthode : skill `section-layout-systems` (@4fb22bb), arbre de décision « forme du contenu → forme de section », + contrat `scoped-web-contract.md`.
Règles : aucun motif trois fois de suite, pas de rangée de cartes sauf collection répétée qui la justifie, chaque section a une raison.

Motifs employés (vocabulaire de la skill, adapté à l'objet directeur) :
- **Couverture** : *editorial spread* asymétrique, panneau noir (5 col.) + *artifact plate* 3:2 (7 col., ≤ 1 000 px). Héros de chaque page.
- **Ledger** : lignes nom · points de conduite · valeur (la mise en page de la carte imprimée).
- **Ledger + planche** : ledger dominant avec une planche 4:5 décalée (asymétrie).
- **Media strip** : bande de planches 4:5 égales, légendées (collection répétée de lieux).
- **Prose + planche** (*editorial spread*) : texte long à mesure 64 ch et planche 4:5.
- **Media slab** : planche large 3:2 légendée, seule sur la page.
- **Comparison matrix** : tableau HTML.
- **Médaillon** : substitut graphique (disque cuivré) + énoncé court.
- **Dos de couverture** : bande noire pleine largeur, appel à l'action.

## Accueil `/`

| # | Section | Forme du contenu | Branche de l'arbre | Motif |
|---|---|---|---|---|
| 1 | Couverture : nom, baseline, réserver, téléphone | identité + action, émotionnel | contenu émotionnel → média + prose | Couverture (`07`) |
| 2 | Quelques classiques de la carte (spécialités + prix) | liste de valeurs (nom → prix) | specs/features → ledger | Ledger + planche (`14`) |
| 3 | La salle, le bar, la terrasse, le chalet d'hiver | 4 lieux, collection répétée de même forme | œuvres/lieux → media strip | Media strip (`06`, `10`, `04`, `20`) |
| 4 | Ouvert tous les jours + réserver | statement court + action | CTA | Dos de couverture avec médaillon des horaires |

Suite des motifs : Couverture → Ledger+planche → Media strip → Dos. Aucune répétition.

## Carte `/carte/`

| # | Section | Forme du contenu | Branche | Motif |
|---|---|---|---|---|
| 1 | Couverture : « La carte », sommaire des rubriques | titre + index d'ancres | émotionnel + navigation | Couverture (`13`) |
| 2 | Cuisine : à partager, entrées, plats, enfants, desserts | catalogue dense nom → prix | specs → ledger | Ledger en deux colonnes (pages ouvertes) |
| 3 | Le bar : cocktails, bières, vins, boissons chaudes | catalogue nom → prix, avec deux images de geste | specs + work → ledger + planche | Ledger + planches (`17`, `21`) |
| 4 | Menus de fêtes à emporter | 3 options à comparer (services, prix, retrait) | comparaison → tableau | Comparison matrix |
| 5 | Réserver | CTA | CTA | Dos de couverture |

Suite : Couverture → Ledger → Ledger+planche → Matrix → Dos. Ledger deux fois de suite (2 et 3) seulement, justifié par le contenu (la carte) et différencié par la planche.

## Esprit `/esprit/`

| # | Section | Forme du contenu | Branche | Motif |
|---|---|---|---|---|
| 1 | Couverture : « L'esprit de la maison » | titre + phrase | émotionnel | Couverture (`05`) |
| 2 | Une brasserie au cœur du village (positionnement, valeurs) | prose | émotionnel → prose + média | Prose + planche (`12`) |
| 3 | Des noms sur la carte (Petite Ferme, Delahaut, Warnant, Rouquet's…) | paires label → valeur | specs → ledger | Ledger + planche (`22`) |
| 4 | À partager | une image forte + légende | work → artifact plate | Media slab (`15`) |
| 5 | Voir la carte / réserver | CTA | CTA | Dos de couverture |

Suite : Couverture → Prose+planche → Ledger+planche → Slab → Dos.

## Infos pratiques `/infos/`

| # | Section | Forme du contenu | Branche | Motif |
|---|---|---|---|---|
| 1 | Couverture : adresse, réserver, téléphone | identité + action | émotionnel + CTA | Couverture (`02`) |
| 2 | Horaires (identiques 7 jours) | un seul énoncé répété 7 fois : à condenser | statement | Médaillon + énoncé (les 7 lignes identiques sont condensées en une phrase) |
| 3 | Réserver et nous joindre (téléphone, Zenchef, e-mail, réseaux) | paires label → valeur | specs → ledger | Ledger |
| 4 | Venir (adresse, lien carte) | adresse + deux images | work → editorial spread | Prose + planches (`01`, `03`) |

Suite : Couverture → Médaillon → Ledger → Prose+planches. Pas de dos noir ici : la couverture porte déjà l'action et la page se termine sur l'adresse.

## Pied de page

`KywFooter` en toute fin de `<body>` sur chaque page (mention unique « Maquette KYW… »). Au-dessus, une ligne de pied du restaurant en Courier Prime (adresse · téléphone · navigation), pas de pied en 4 colonnes.
