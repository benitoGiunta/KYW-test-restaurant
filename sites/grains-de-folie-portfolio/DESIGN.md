# DESIGN, Grains de Folie (portfolio, gabarit « collage »)

## Choix du gabarit
Particularité : Grains de Folie est un traiteur événementiel, sans salle ouverte au public, sans carte ni prix, sans horaires. Les gabarits « de carte » (ardoise, comptoir, velours, forno…) n'ont rien à montrer. Il faut un gabarit qui sait organiser des **offres distinctes**.

| Gabarit | Positionnement | Contenu dispo (30 photos, 5 formules, 11 salles) | Signature utile ? | Déjà utilisé | Note /5 |
|---|---|---|---|---|---|
| collage | 5 : lieu « à plusieurs vies », chaque vie a sa couleur | 5 : aplats par formule, nom en 3 mots (Grains / de / Folie) | 4 : logo en cases + case de section | non | **4,5** |
| cahier | 4 : traiteurs cités | 2 : exige producteurs, origines, menu du jour (inconnus) | 3 | non | 3 |
| journee | 2 | 2 : exige des moments horaires | 2 | oui | 2 |
| guinguette | 3 : joyeux, mais familial | 3 | 3 | oui | 2,5 |
| ardoise / comptoir / velours / braise / forno | 1-2 : carte au centre | 1 : pas de carte | 1-2 | oui | <= 2 |
| nocturne | 2 : photos de jour dominantes | 3 | 2 | oui | 2 |
| quatre-mains | 2 : exige un duo de chefs | 2 | 2 | oui | 2 |

Décision : **collage**. Chaque « vie » du gabarit devient une manière de recevoir (à table, debout, en route) et l'aplat de couleur porte les formules. Le nom en trois mots se découpe naturellement en trois cases. Réserve : le gabarit « cahier » serait le second choix si des producteurs et une carte de saison étaient fournis.

## Sections
- Conservées : hero + logo en 3 cases, manifeste (bulle), 3 aplats d'activité (damier, vague), cartouche sur photo, stickers, infos (4 cartes), page-hero, agenda ligné (détourné en « concepts »), formulaire de démonstration, fiches équipe.
- Retirées : scène (comedy), brunch et tasse SVG (idle à reprendre en phase 2), avis (aucun avis prouvé), horaires et tableau d'horaires (sans objet), carte et menus à prix, JSON-LD Restaurant/geo/openingHours.
- Ajoutées : références clients en stickers (logos cités sur le site actuel), liste des 11 salles partenaires, page formules détaillée (5 formules, prix « sur devis »), page concepts d'hiver, formulaire de devis (démonstration).
- Pages : `/`, `/formules/`, `/salles/`, `/concepts/`, `/maison/`, `/devis/`, `404`.

## Direction artistique
- Palette : orange vif du logo (#ff7a1a, encre dessus 8:1) remplace le vert ; rose et bleu du gabarit gardés ; écru commun, post-it jaune. Le « vert » du moteur est renommé `orange` (types, classes, jetons).
- Typo : Libre Caslon (titres, italique en mot-clé) et Space Mono, inchangées. L'italique Caslon tient lieu du script orange du logo ; le gabarit n'embarque pas de police script, à reconsidérer en phase 2.
- Photos : 30 photos du dossier en WebP (1600 max, variantes 640 et 960), portraits écartés (identités à confirmer), alt = champ `sujet` de `photos/index.json`.
- Favicon : « G » italique sur orange ; OG : recadrage de la table sous guirlandes.

## Données illustratives et à confirmer
Aucun avis, prix, horaire ni réseau inventé. « À confirmer » affiché : adresse (siège Namur BCE contre Ciney sur le site actuel), second numéro de téléphone, année de création (2022 contre 2023), détail de la formule garden party (`detailAVenir`). Le formulaire de devis est une démonstration.

## Adéquation estimée : 78 %
1. Les cinq formules et trois « vies » colorées épousent l'offre réelle et la palette orange/noir de la marque.
2. Un nom en trois mots s'insère dans le logo en cases du gabarit.
3. Photos d'événements nombreuses et de qualité.
Limites : pas de prix, d'avis ni de réseaux ; adresse et téléphone contradictoires ; police script du logo absente ; les photos de salles partenaires sont rares.
