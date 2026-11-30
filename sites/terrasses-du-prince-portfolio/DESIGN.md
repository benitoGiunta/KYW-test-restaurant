# DESIGN : Les Terrasses du Prince, variante portfolio

## Choix du gabarit

Matrice (sur 5) des gabarits plausibles : positionnement / ambiance / contenu / type de carte / réservation / signature.

| Gabarit | Pos. | Amb. | Contenu | Carte | Résa | Signature | Total /30 | Remarque |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ardoise | 5 | 4 | 4 | 5 | 4 | 3 | 25 | brasserie à carte longue, fond sombre qui répond au papier peint |
| guinguette | 4 | 3 | 3 | 4 | 3 | 3 | 20 | déjà donné à Terrasses de Crupet (même propriétaires) : à éviter |
| velours | 3 | 4 | 3 | 2 | 3 | 4 | 19 | menu unique, chiffres vrais manquants |
| journee | 3 | 3 | 3 | 3 | 3 | 4 | 19 | horaires trop réguliers pour un cadran |
| maree | 3 | 2 | 3 | 3 | 3 | 3 | 17 | ambiance saline sans objet |

Décision : **ardoise**. La carte est la première chose à lire (60 lignes), le décor est sombre et riche, la
photo n'arrive qu'au survol et sur la page salle. Terrasses de Crupet (même maison mère) a reçu guinguette : on
évite la ressemblance. `gabarits/UTILISATION.md` n'est pas modifié (gabarits protégés) : à ajouter par la session mère.

## Adaptation

- Onglets MIDI | SOIR remplacés par **LUNCH | LA CARTE** (ids internes `midi` / `soir` conservés pour le moteur) ; ouverture sur la carte.
- Suggestion du jour (invention possible) remplacée par un fil de **7 spécialités réelles** de la carte (`Spécialité n sur 7`, `setup.ts` modifié).
- Retirés : bon cadeau (non prouvé), portraits des chefs (aucune photo), formulaire à jours par service. Ajoutés : menus de fêtes à emporter (`#fetes`), fêtes patronales.
- Carte réelle (carte.json tiré de donnees.json, ` €` insécable), aucune ligne d'exemple ; 2 aperçus 4:5 (pâtes, cocktail).
- Tokens : fond bleu nuit `#1a1f24`, accent ambre `#e8a74e` (banquettes velours), clair crème chaud `#f1e9dc`. Polices du gabarit conservées.
- Sections : accueil (ardoise, lunch, salle, maison, horaires), carte, formules, salle, maison, réservation, 404.

## Adéquation estimée : 80 %

1. Carte longue lisible d'un coup d'œil, comme la clientèle de brasserie la lit.
2. Fond sombre et accent ambre cohérents avec le décor floral et le velours.
3. Données réelles (adresse Gembloux, horaires, Tablebooker, avis resto.be sourcés).
Limites : pas de photo de terrasse ni d'extérieur ; chefs 2026 inconnus ; un site ardoise n'exprime pas la couleur florale du lieu au-delà des photos.
