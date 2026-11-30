# DESIGN — La Dolce Vita (Boninne), variante portfolio, gabarit « Guinguette »

## Choix du gabarit
Notes sur 5 (positionnement / ambiance / contenu disponible / carte / réservation / signature) ; lecture des fiches, pas des 15 aperçus (sobriété).

| Gabarit | Note | Raison |
| --- | --- | --- |
| forno | 4,5 | Pizzeria au four à bois, mais déjà attribué à dolce-vita-wepion (même enseigne) : deux sites jumeaux. |
| guinguette | 4,2 | Pizzeria de quartier, familiale, terrasse ; objets au trait et tirages tolèrent un dossier pauvre en photos ; inutilisé. |
| affiche | 3,5 | Aplats francs, bon pour la pizza mais déjà pris (makimono) et titres géants peu adaptés au nom long. |
| braise | 3,5 | Le feu comme sujet, mais ambiance nuit solennelle ; peu familial. |
| comptoir, velours, encre, nocturne | 1 à 2 | Gastronomique, omakase ou bar : contre-sens avec une carte de 86 plats à 11,50 €. |
| ardoise | 3 | Carte longue lisible, mais froid et sans réservation. |
| autres (quatre-mains, verger, cahier, collage, journee, maree) | 1 à 3 | Duo de chefs, saison, agenda, 7 jours sur 7, fruits de mer : pas de sens ici. |

Décision : **guinguette**. Deux gabarits proches (forno, guinguette) : on prend celui qui n'a pas servi. Le moment signature (« la table » où l'on attrape des objets) a un sens pour une pizzeria familiale à terrasse, et il ne dépend pas de 12 photos : 5 tirages recadrés et 3 objets au trait suffisent.

## Concept
La table de la Dolce Vita : on attrape une pizza, une tomate, un verre dessinés au trait, on pose des tirages. Verbe : rebondit (hero et boutons seulement). Métaphore : la nappe d'un soir de famille.

## Direction artistique (adaptation)
- Palette tirée du logo noir et or : `--c-canard` devient le **noir du logo** `#1c1814` (bandes sombres, texte lin 14,5:1), `--c-paille` l'**or** `#d9ab45` (badges, pastille « fermé »), `--c-corail` une **tomate** `#e8533a` (4,7:1 avec l'encre), texte tomate `#b8351f` (4,8:1 sur lin). Fond lin conservé.
- Typo du gabarit conservée (Zodiak, Satoshi), pas de script : le logo reste une image.
- Objets au trait redessinés : `pizza` (remplace frites), `tomate` (remplace citron) ; parasol, verre, fourchette, bouteille (huile) conservés.
- Favicon : pizza au trait or sur noir. OG : recadrage de l'unique photo.

## Sections
- Conservées : accueil (hero, la maison, la table, le menu en aperçu, avis, manifeste, horaires), carte, la maison, terrasse, à emporter, réserver, 404.
- Retirées : équipe (inconnue), menu unique, formules, carte longue d'exemple, avis réels (aucun affiché par le site client).
- Modifiées : « La carte » = 86 plats réels (src/data/carte.json tiré de donnees.json), badge « nouveau » sur 4 plats ; « La maison » remplace l'équipe par trois promesses (four à bois, ingrédients frais, recettes authentiques) ; « À emporter » porte les faits du dossier (canette offerte, emballage 1,50 €) sans inventer de zone ni de frais de livraison ; « Terrasse et événements » reste une page d'exemple (terrasse non confirmée) avec l'événement privé réel (sujet du formulaire actuel).
- Composants créés : aucun (réemploi de `.formule`, `.carte`, `.equipe`).

## Taux d'adéquation estimé : 72 %
1. Ton familial, chaleureux et convivial, terrasse et carte lisible : exactement le gabarit.
2. Carte complète en HTML (le site actuel n'a que des PDF), horaires et téléphone réels.
3. Palette noir et or du logo respectée.
Limites : une seule photo (illustrative, probablement de stock) recadrée six fois ; pas d'avis, pas de GPS, pas d'e-mail ; carte emporter et livraison non transcrite ; réservation par formulaire ou téléphone seulement.
