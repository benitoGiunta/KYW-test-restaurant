# Plan de sections (section-layout-systems)

Forme du contenu → motif. Aucun motif trois fois de suite ; une forme exclusive par page (★).

## Accueil `/`
1. **Scène du médaillon** ★ (pleine page, noir) — contenu : nom, phrase « quoi + où », CTA. Motif : recomposition du logo ; médaillon photo (pizza) entre les rinceaux réels, h1 didone géant qui passe derrière / devant le médaillon, CTA or. Mobile : médaillon au-dessus, h1 en trois lignes, CTA dans le premier écran.
2. **Trois parts de la maison** (farine, bord festonné) — contenu : 3 plats réels avec prix (R13). Motif : trois parts de disque en éventail, chacune nom + composition + prix (O7).
3. **Le four, en une phrase** (noir) — contenu : baseline + valeurs (four à bois, ingrédients frais, recettes authentiques). Motif : cartouche entre rinceaux, texte centré court, lien vers la maison.
4. **Bandeau braise : sur place, à emporter, en livraison** (braise) — contenu : 3 façons de manger + conditions réelles. Motif : trois colonnes typographiques séparées par des rinceaux verticaux.
5. **Appel de fin** (noir) — horaires en une phrase, CTA « Réserver ». Pied restaurant puis pied KYW.

## Carte `/carte/` (R11 : 86 lignes → carte longue)
1. **Ouverture : roue des familles** ★ (noir) — h1 « La carte, part par part » dans les 500 px, médaillon dont les huit parts nomment les familles (liens d'ancre).
2. **Sélection illustrée** (farine) — vedette (La Dolce Vita, pizza de la maison, avec la photo en médaillon), deux signatures (Tartufata, Pâtes pistache). 3 niveaux : vedette / signatures / reste.
3. **Index collant + filtre** — barre collante (mobile : défilement horizontal avec indice), champ de filtre (JS ; sans JS tout reste visible).
4. **Familles repliables** — `<details>` par famille, la première ouverte ; grille régulière de lignes nom / composition / prix. Rubriques insécables.
5. **Grille « Crée ta pizza »** (O6, braise) — bases et suppléments en grille.
6. **Appel de fin** : « À emporter : une canette offerte », CTA appeler.

## Maison `/maison/`
1. **Ouverture typographique** ★ (noir) — h1 « Une pizzeria de famille sur la route d'Hannut », cartouche, rinceau-haut.
2. **Huit parts du savoir-faire** (farine) — médaillon central de texte, valeurs et spécialités réelles disposées en parts numérotées I à VIII autour (forme exclusive).
3. **Citation de la maison** (braise) — la baseline réelle en grande citation.
4. **Appel de fin** : voir la carte.

## Infos `/infos/`
1. **Ouverture** (farine) — h1 « Venir à Boninne », adresse.
2. **Le numéro en très grand** ★ (noir) — seul usage du numéro géant (R16), CTA réserver, lien formulaire existant.
3. **Horaires en phrase** (farine) — R15 : jours ouverts identiques → une phrase ; jours fériés.
4. **Plan stylisé** (noir) — médaillon-boussole : Boninne au centre, Route d'Hannut, direction Namur / Hannut (R16) ; lien Google Maps (coordonnées réelles).
5. **Emporter et livraison** (braise) — canette offerte, emballage 1,50 €, livraison 3,00 €, Bancontact ou cash.
6. **Appel de fin** : réseaux réels (Facebook, Instagram).

## 404
Médaillon vide « Il manque une part », lien accueil et carte.

## Vérification R2
Ouvertures : scène médaillon / roue des familles / cartouche typographique / adresse sur farine : toutes distinctes. Photo/texte : 1 (accueil n° 1) au plus par page. Fonds accueil : noir → farine → noir → braise → noir (4 changements).
