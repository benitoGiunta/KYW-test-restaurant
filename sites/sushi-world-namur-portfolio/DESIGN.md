# DESIGN : Sushi World Namur, variante portfolio

## Choix du gabarit

Notes sur 5 (positionnement / ambiance / richesse du contenu / type de carte / réservation / signature), lecture des FICHE.md :

| Gabarit | Note | Raison |
| --- | --- | --- |
| collage | 4,5 | Aplats de couleur par activité = rolls, plateaux, livraison ; stickers et étiquettes sur fond rose ; logo en trois cases qui colle avec « Sushi World Namur » (3 mots) ; carte longue en damiers |
| affiche | 4 | Joyeux et criard, mais déjà donné à Makimono (autre sushi) |
| guinguette | 3 | Familial et terrasse, objets dessinés sans rapport avec les sushis |
| comptoir | 2,5 | Omakase, silence : contraire de l'enseigne rose et bavarde |
| nocturne, velours | 2 | Fine dining, ton incompatible |
| journee | 2 | Cadran matin-soir inutile (ouvert 11:30-21:30) |

Décision : **collage** (non encore utilisé, `gabarits/UTILISATION.md` à mettre à jour par la session mère, `gabarits/` protégé).

## Concept

Le mur de flyers de l'enseigne : fuchsia Sushi World, aplats francs cernés d'un filet noir, étiquettes, stickers. Trois « vies » du lieu : **Rolls** (fuchsia), **Plateaux** (wasabi), **Livraison** (saumon). La case du logo qui suit le scroll porte le nom de l'activité.

## Art direction

- Palette (valeurs changées dans `tokens.css`, noms de jetons hérités du gabarit) : fond blanc rosé `#fff3f9`, `--c-rose` fuchsia `#ff5fae`, `--c-vert` wasabi `#b4e04e`, `--c-bleu` saumon `#ffa98a`, post-it jaune conservé en accent d'information, encre `#0b0b0b`. Texte toujours encre sur aplat.
- Typographie du gabarit conservée (Libre Caslon, Space Mono) : contraste fort avec l'enseigne, assumé en phase 1 ; à rediscuter en phase 2 si le temps le permet.
- Photos du dossier (19 retenues, WebP ≤ 1100 px, hero 1400 px en 3 largeurs). Écartée : 07 (nom « pexels », licence à confirmer). Le hero 03 porte lui aussi un nom pexels : à confirmer.
- Favicon : monogramme SW sur fuchsia ; OG image : recadrage du hero.

## Motion, signature et interactions (phase 2)

- Signature : le logo-étiquette absorbe le nom de la section (Rolls, Plateaux, Livraison, Réserver) et, sur la carte, de la rubrique courante (Burgers, Desserts...). Verbe : « se colle » (scale 1,15 → 1, rotation qui se redresse, sans rebond).
- Hero : cases du h1 qui se collent, photo qui se pose (zoom 1,22 → 1,1) puis dérive de 4 % au défilement ; badge rond « Rolls + Plateaux + Livraison + Namur » dont le texte tourne avec le défilement (aucune boucle).
- Stickers et post-it : se collent au défilement (`data-colle`). Chiffres de la maison : compteurs 0 → valeur (286, 9, 8 ; l'année 2007 reste fixe).
- Carte : rail collant des rubriques avec rubrique courante surlignée, recherche instantanée (286 plats, état « n plats », état vide avec bouton Effacer) ; sans JS la liste reste complète.
- États : boutons qui se décollent au survol (`translate`) et se recollent au clic, lignes de carte en post-it au survol, zoom des photos, formulaire (focus, survol, invalide après saisie), rideau de transition fuchsia.
- Mobile : barre Appeler / Réserver fixe, visible après le haut de page, retirée quand le pied de page apparaît ; rail de rubriques défilant ; cibles 44 px en pointeur grossier.
- Reduced motion : aucun état caché, badge et stickers statiques, compteurs et photo sans animation (vérifié : opacités à 1, valeurs finales).

## Pages

Accueil (hero, manifeste + bulle « à la carte », Rolls, Plateaux, Livraison, Réserver sur photo néon, la maison en chiffres, infos) · Carte (9 catégories, 286 articles, menus) · Livraison et à emporter · La maison · Réservation et contact · 404.

## Sections retirées / ajoutées

- Retirées : agenda, scène, brunch (tasse SVG non utilisée), privatisation, équipe, avis (aucun avis exploitable : `null`).
- Ajoutées : page Livraison, bloc « La maison en chiffres » (chiffres tous sourcés dans le dossier), spécialités.
- Composants : Agenda supprimé ; aucun composant créé.

## Taux d'adéquation estimé : 72 %

1. Aplats fuchsia + stickers + 3 cases : fidèle à l'énergie de l'enseigne.
2. Carte réelle complète (286 articles, prix, allergènes quand fournis).
3. Livraison, à emporter, sur place traités comme trois activités.

Limites : police Caslon peu « sushi » ; pas d'avis, de GPS ni d'histoire locale ; photos de qualité 3 à 4 ; statut franchise et prix Namur inconnus.
