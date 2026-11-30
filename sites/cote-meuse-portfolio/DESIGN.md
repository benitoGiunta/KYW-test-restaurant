# DESIGN — Côté Meuse, variante portfolio (gabarit « Marée »)

## Choix du gabarit
Notes sur 5 (positionnement, ambiance, richesse du contenu, type de carte, réservation, signature). Seuls les gabarits plausibles sont chiffrés ; les autres (comptoir, velours, encre, nocturne, braise, forno, affiche, collage, quatre-mains, verger, cahier) sont écartés : table d'auteur, feu, four, nuit ou agenda n'ont aucun appui dans le dossier.

| Gabarit | Positionnement | Ambiance | Contenu | Carte | Résa | Signature | Total /30 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| maree | 5 | 5 | 4 | 4 | 4 | 5 | 27 |
| guinguette | 3 | 3 | 3 | 3 | 3 | 3 | 18 |
| journee | 3 | 3 | 3 | 3 | 4 | 2 | 18 |
| ardoise | 3 | 2 | 3 | 4 | 4 | 2 | 18 |

**Décision : Marée.** Un restaurant sur un bateau, terrasse sur la Meuse, photos lumineuses de jour : la houle, l'horizon et la « marée des services » ont un sens littéral. Marée n'a servi qu'une fois (huile-sur-le-feu) ; `gabarits/UTILISATION.md` n'est pas mis à jour ici (gabarits/ protégé, voir ETAT.md).

## Direction artistique
- Palette tirée du logo (brun profond, taupe, crème) : ground #FAF8F2, ink #2B1B10, muted #6A5A48 (6,2:1), écume #DFE6E5 (l'eau pâle des sections « eau »), sable #D9CDB8, accent cuivre #9A4A2A (5,8:1, rare). Contrastes calculés.
- Typographie du gabarit conservée : Gambetta (serif, cousine du Didone du logo), General Sans, Martian Mono.
- Hero : photo du quai et des bateaux (client), nom « Côté Meuse » bord à bord en 2 mots, trois mots-univers réels (terrasse, trois ponts, traiteur).
- Toutes les photos viennent du client (17 WebP, bandeau d'URL du bas rogné de 5 %), aucune photo libre ; le logo reste dans le dossier de données (non réutilisé en phase 1).

## Sections
- Conservées : hero horizon, houle, marée des services, plan au trait, listes index, citation terrasse, badges, footer finale, loader.
- Adaptées : écailler devenu « Le bateau » (trois ponts, page `/bateau/`) ; règles maison devenues « Bon à savoir » (faits du dossier) ; plan schématique (quai, Enjambée, Citadelle, Interparking) ; équipe réduite au chef avec son mot du site actuel ; avis remplacés par deux extraits de Paris Match (31/07/2024).
- Ajoutées : page `/groupes/` (privatisation, traiteur, Sclayn) ; carte avec menu 3 services 48 € et menu de réveillon 68 € (31/12/2026).
- Retirées : arrivages, formulaire d'exemple de prix à l'unité, avis nominatifs, photos libres et leurs crédits.

## Placeholders
- Heures d'ouverture (jours réels du site actuel, heures illustratives : `horairesPlaceholder`), signalé dans la marée des services et le footer ; pas d'`openingHoursSpecification` publié.
- Coordonnées GPS approximatives (`geoPlaceholder`) ; position des pastilles du plan schématique.
- Prix à l'unité : non affichés (colonne vide, le menu est à 48 €).

## Adéquation estimée : 80 %
1. Le concept (horizon, eau, houle) correspond au lieu et aux photos. 2. Le contenu est entièrement tiré du dossier, sans invention. 3. Les trois ponts structurent la privatisation, cœur du modèle d'affaires.
Limites : pas de photo de plat (cuisine montrée seulement par la carte), heures et GPS illustratifs, photos à logo ou URL incrustés, plan schématique.
