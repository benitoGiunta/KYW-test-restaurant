# Passe anti-slop : lunch-garden, awwwards (23/12/2026)

## Mesure Impeccable 4.13.20 (total / slop / distincts)
Avant : 32 / 0 / 4. Après : 30 / 0 / 3.

## Changements
- Texte : h2 et h1 à formule (« Ce qu’on vient chercher : … », « Chacun trouve sa formule », « Une table pour tout le monde »), « pas X mais Y » de l’histoire, chutes à deux-points, 404 et sa méta.
- UI : surtitre « Jambes, Namur » retiré du héros (ville reprise dans la phrase) ; trotteuse en un seul passage de 4,5 s au lieu d’une boucle sans fin (DESIGN.md mis à jour).
- Qualité : `--t-xs` 12 → 13 px ; interligne de la phrase du héros 1,25 → 1,35.

## Signalements gardés
- `gray-on-color` (#a9c2b7 sur #0a3a32) : encre secondaire de la palette, teintée vert, 6,66:1.
- `low-contrast` 1,6:1 sur #f2b632 : faux positif, le texte des bandes est #0a3a32 (mesuré au navigateur).
- `cramped-padding` `.plat` : premier élément sans filet (`border-top: 0`), faux positif.
- Capitales Big Shoulders, heures en grand au-dessus des titres de la carte : DA et concept.

## Faits corrigés
- Student Deal : « moins de 28 ans » → « jusqu’à 28 ans » (donnees.json, menus : « ≤28 ans »).

## À signaler
- « Chaque jour » : le restaurant ferme le 25/12 (horaires_feestdagen) ; la page Venir et l’état en direct le disent.
- La frise mentionne le dépôt de bilan de janvier 2025 (Wikipédia, non confirmé) : à valider avant envoi au client.
