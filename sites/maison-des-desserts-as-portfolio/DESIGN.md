# DESIGN : La Maison des Desserts, variante portfolio (copie R&D anti-slop)

Direction reprise du site d'origine (`sites/maison-des-desserts-portfolio/DESIGN.md`, gabarit Collage). On garde la direction, on retire le slop.

## Identité
- **Concept** : le mur de flyers d'une vitrine. Chaque savoir-faire est un aplat pleine largeur (pâtisserie rose, boulangerie jaune post-it, chocolaterie cacao, salon de thé bleu), bord droit comme une affiche collée.
- **Personnalité** : franche, artisanale, un peu potache (étiquettes, stickers, post-it), jamais luxueuse.
- **Motif** : le logo en cases qui « colle » le nom de la section courante (case italique colorée). C'est le seul italique du site.

## Palette (2 neutres + 4 aplats + 1 accent)
| Jeton | Valeur | Rôle |
| --- | --- | --- |
| `--c-bg` | `#f3f3f0` | papier d'affiche gris froid (remplace l'écru `#f2eee6`, trop « crème ») |
| `--c-fg` | `#000` | encre d'imprimerie, filets 2 px (remplace le noir teinté `#0b0b0b`) |
| `--c-rose` `--c-postit` `--c-cacao` `--c-bleu` | `#f6a1c8` `#f7e25a` `#c98a5e` `#8ed0ea` | une couleur par savoir-faire, jamais mélangées dans une section |
| `--c-vert` | `#259b52` | accent unique : l'enseigne verte, case 2 du titre et pastille « ouvert » |

## Typographie
- **Libre Caslon Display / Text** : titres, proche du didone de l'enseigne. Titres en romain ; plus de mot isolé en italique.
- **Space Mono** : corps, boutons, nav, en casse normale (plus de capitales espacées). Raison : la machine à écrire des étiquettes de vitrine.
- Échelle `--t-xs` relevée à 13 px minimum.

## Formes
Angles vifs (`--radius: 0`), stickers à 4 px, filets 2 px. Ombre portée dure (3-5 px, sans flou) réservée au post-it et aux photos d'activité : c'est le papier collé qui décolle du mur.

## Dials
`Dial: ENERGY 3 / RHYTHM 3 / MOTION 2` : aplats contrastés, sections qui alternent texte/photo et changent de couleur, mouvement limité aux révélations au défilement et au logo qui colle.

## Ton du texte
Phrases courtes, factuelles, sans superlatif. Tout fait vient de `src/data/site.ts` (données du client) ; rien d'inventé.
