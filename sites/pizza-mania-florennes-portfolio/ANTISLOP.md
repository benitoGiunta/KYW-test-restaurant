# Anti-slop : Pizza Mania Florennes (portfolio), 23/12/2026

## Mesures (Impeccable 4.13.20)
| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 155 | 5 | 24 |
| après | 126 | 5 | 7 |

## Changements
- Texte (6) : « Deux façons, trois gestes » → « Livraison ou à emporter » ; « On en parle » → « Ce qu’écrivent les clients » ;
  « On commande ? » et « À votre tour » → « Passer commande » ; disque « → » → « Ici » ; pied de page sans renvoi à des
  étiquettes « exemple » absentes.
- Boucles : bandeau et disque suivent le défilement (immobiles au repos) ; lévitation du plat limitée à un aller-retour.
- Capitales : descriptions des cartes, texte du tour du monde et note d'horaires en casse de phrase.
- Contraste : rouge éclairci (#e9483d, encre 4,9:1), rouge foncé #c1281f sous texte crème, vert #19743f (crème 5:1).
- Qualité : interlignage 1,3 ; texte du plan à 24 (≥ 13 px à 390) ; « → » des horaires remplacé par « – ».

## Signalements gardés
- hard-offset-shadow (113) : ombre dure 8 px déclarée dans DESIGN.md.
- cream-palette (5) : palette protégée.
- low-contrast « :hover » 1:1 (6) : fond en `::before` masqué au repos, faux positif.
- cramped-padding (2) : bandeau pleine largeur et plan dessiné.
- Hors détecteur : rebond back.out (verbe « claque » déclaré), capitales des boutons/navigation/titres (typo déclarée),
  numéros 01-05 et 01-09 (scène « Ça s'empile » et maquette), bande « Le tour du monde », définition du nom.

## Faits
Aucun corrigé. Horaires 7 j/7 conservés d'après donnees.json (Facebook indique lundi-samedi : à vérifier côté agence,
rien n'est affiché au visiteur).
