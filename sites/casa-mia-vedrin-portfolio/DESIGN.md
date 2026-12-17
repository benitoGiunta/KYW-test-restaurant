# DESIGN — Casa Mia (Vedrin), variante portfolio

## Choix du gabarit
Notes sur 5 (adéquation positionnement / ambiance / contenu disponible / type de carte / réservation / signature). Les gabarits déjà utilisés pour une pizzeria (forno : dolce-vita-wepion, affiche : incorrect) sont écartés par la règle « gabarit pas encore utilisé en cas d'égalité ».

| Gabarit | Position. | Ambiance | Contenu | Carte | Réserv. | Signature | Total /30 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| guinguette | 5 | 5 | 4 | 4 | 4 | 4 | 26 |
| forno | 5 | 4 | 3 | 4 | 4 | 4 | 24 (déjà utilisé : dolce-vita-wepion) |
| affiche | 4 | 3 | 3 | 3 | 3 | 4 | 20 (déjà utilisé : incorrect) |
| cahier | 2 | 3 | 2 | 2 | 3 | 4 | 16 |
| journee | 3 | 3 | 2 | 3 | 3 | 3 | 17 |
| comptoir, velours, quatre-mains, verger | 1 à 2 | 1 à 2 | 2 | 1 | 3 | 2 | 11 à 13 (gastronomique, hors sujet) |

**Décision : Guinguette.** La fiche cite « pizzeria de quartier » et « on vient en famille ». Le dossier donne une maison familiale (« simplicité, convivialité, générosité »), une salle à nappes vichy rouges, une terrasse, des plats enfants. La signature (la table de tirages à attraper) vaut pour 12 petites photos : leur cadre blanc de 24 px absorbe des vignettes de 290 à 640 px sans paraître basses. Limite connue de la fiche : objets du hero à redessiner (fait : pizza).

## Sections
- **Conservées** : marquee d'état, hero poster, la maison (photo de salle), la table (12 tirages + 3 objets), le menu, avis, manifeste, horaires, pied de page « À table ! », 404.
- **Retirées** : équipe (aucun nom au dossier : remplacée par « Ce qui compte », valeurs réelles), formules (aucune au dossier), privatisation du samedi (propre au gabarit), formulaire de réservation (aucun outil en ligne), page « À emporter » (inconnu).
- **Ajoutées** : `CarteBloc.astro` (carte de 12 catégories et 150 lignes, notes de catégorie, groupe Boissons), page `Sur place` (faits du dossier : terrasse, wifi, parking public, plats enfants et végétariens, paiements), page `Traiteur` (service signalé, modalités à confirmer).

## Direction artistique
- Tokens : corail → rouge tomate `#e4452f` (nappes vichy, murs briques), corail-ink `#b8321e`, canard → anthracite `#2c3a40` (murs et site actuel). Lin, paille, Zodiak et Satoshi inchangés. Le contraste du texte sur rouge et anthracite reste à mesurer (phase 2).
- Objets au trait : `frites` remplacé par `pizza` (disque, croûte pointillée, 4 parts, garnitures). Parasol, verre, fourchette, bouteille, citron conservés.
- Titre : « La pizza, en famille » ; slogan réel « simplicité, convivialité et générosité » (la-carte.be).
- Favicon : pastille tomate à pizza stylisée ; OG : recadrage 1200x630 de la photo de salle.
- Photos : 14 du dossier en WebP (`public/photos/`), tirages carrés recadrés par PIL (`public/photos/s/`), côté réel en `width`/`height` (jamais agrandi).

## Adéquation estimée : 78 %
1. Ton, cible et signature collent au restaurant (familial, de quartier, convivial).
2. Carte complète et réelle (150 lignes), horaires et téléphone réels.
3. Palette tirée de la salle.
Limites : photos de 280 à 940 px (aucune haute définition), pas d'histoire détaillée ni de noms, pas de réservation en ligne, avis tous marqués exemple, carte d'octobre 2023.
