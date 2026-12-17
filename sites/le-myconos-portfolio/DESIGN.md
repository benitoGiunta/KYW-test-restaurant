# DESIGN : Le Myconos, variante portfolio (gabarit « Guinguette » adapté)

## Choix du gabarit
Notes sur 5 (positionnement / ambiance / contenu dispo / type de carte / réservation / signature). Restaurant : grec, familial, terrasse piétonne à nappes bleues, salle en brique, carte longue (11 catégories, ~80 plats), réservation par téléphone, 8 photos exploitables sans plat.

| Gabarit | Note | Raison |
|---|---|---|
| guinguette | 27/30 | terrasse + famille + grill ; carte longue en « carte blanche » ; objets au trait (parasol, verre, bouteille) ; les photos de terrasse sont le point faible annoncé de la fiche, ici c'est notre matière ; non encore attribué |
| maree | 21/30 | bleu méditerranéen, mais fruits de mer, houle sans sens ici ; déjà attribué (huile-sur-le-feu) |
| journee | 17/30 | cadran 7h-23h : le restaurant n'a pas de matin ni d'apéro |
| cahier | 14/30 | produits locaux et origines : non documentés |
| braise, ardoise, comptoir | 18 à 20/30 | déjà attribués, ambiance plus sombre |

Décision : **guinguette** (non utilisé jusqu'ici). Le gabarit n'est pas modifié (gabarits/ protégé) ; `gabarits/UTILISATION.md` n'est pas mis à jour (protégé) : à ajouter par la session mère, ligne « guinguette | le-myconos ».

## Concept
Le site est une table de terrasse rue de la Halle. On attrape et déplace des objets au trait (brochette, parasol, verre, bouteille, citron, fourchette) et 8 tirages à cadre blanc. Émotion : le soleil de Grèce dans une ruelle namuroise. Verbe : rebondit (hero et boutons). Signature : « La table du Myconos » (mur de 8 tirages saisissables), conservée du gabarit.

## Système (écarts avec le gabarit)
- Palette tirée des nappes bleues : fond blanc de chaux `#f6f2e9`, ciel d'Égée `#7fb4e8` (surfaces, encre dessus 7,9:1), bleu `#1d4f91` (texte accent, 7,2:1), marine `#123a6b` (bandes, texte clair 10:1), paille `#f1cf6b`, encre `#14202e`. Les noms de variables (corail, canard) sont gardés : contrat du moteur.
- Typo inchangée : Zodiak + Satoshi.
- Objet `frites` redessiné en `brochette` (même trait, même viewBox) ; `Objet.astro`, loader et pictos de carte mis à jour.

## Sections
- Conservées : accueil (marquee, hero, la maison, la table, le menu, avis, manifeste, horaires, footer finale « Kalí órexi ! »), carte, la maison, terrasse, réservation, 404.
- Adaptées : menu d'accueil = sélection de 4 catégories (5 plats), carte complète sur /carte/ ; avis = 5 extraits réels (Sluurpy, Trouve Ton Resto), sans note ni nom ni date ; terrasse devient « Terrasse et groupes » (menus 40 € et 55 €, dès 15 personnes) ; réservation = téléphone seul, formulaire retiré ; la maison = famille (Takis, Vangelis, Alexandra) + extrait de presse.
- Retirées : page « À emporter » (seule mention : écriteau sur la vitrine, pas de matière), carte d'exemple, avis d'exemple, privatisation du samedi, formulaire.
- Ajoutées : bandeau « fermetures de fin d'année » (annonce du site actuel au 17/12/2026), extrait de presse.

## Taux d'adéquation estimé : 80 %
1. Terrasse, nappes bleues, famille et grill : le gabarit est fait pour cela. 2. La carte longue passe en carte blanche à pointillés. 3. Palette reprise des nappes. Limites : aucune photo de plat (tirages = salle et terrasse), objets au trait génériques, photos 800 px (tirages 640 px, pas de plein cadre).
