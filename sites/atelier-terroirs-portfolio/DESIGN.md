# DESIGN : L'Atelier Terroirs, variante portfolio (gabarit « Cahier »)

## Choix du gabarit
Notes sur 5 (positionnement, ambiance, richesse du contenu, carte, réservation, signature). Lecture des FICHE.md pertinentes ; les 15 gabarits n'ont pas tous été ouverts (sobriété), les huit autres écartés d'office : gastronomique, asiatique, italien, grill, scène.

| Gabarit | Note | Raison |
|---|---|---|
| cahier | 4,5 | Terroir, produits nommés, carte annotée d'origines, signature « menu du moment tracé à la main » : le menu daté du 7 au 20 décembre est une donnée réelle. Pas encore utilisé pour un autre restaurant que Les Potes au Feu (référence). |
| journee | 3,5 | Multi-moments (café, midi, soir) mais horaires peu lisibles (lundi à mercredi midi seulement) et aucune photo de plat. |
| verger | 3 | Locavore mais exige un calendrier de produits de saison que le dossier ne fournit pas. |
| guinguette | 3 | Ton familial et terrasse, mais objets dessinés sans lien avec la mascotte. |
| velours / comptoir | 1,5 | Gastronomie à menu unique : contresens. |
| collage | 2,5 | Multi-activités mais agenda vide au dossier. |

Décision : **cahier**. Raisons : (1) la carte nomme ses produits (Annevoie, Warnant, Upigny, Bister, Delahaut), ce que la colonne d'annotations en marge met en valeur sans inventer de producteur ; (2) la mascotte dessinée et l'esprit « atelier » vont avec le papier et la bille ; (3) le menu du moment à durée limitée est exactement le geste signature.
`gabarits/UTILISATION.md` non mis à jour (dossier protégé pour cette passe) : ajouter « cahier : les-potes-au-feu (référence), atelier-terroirs ».

## Direction artistique
- Palette du gabarit conservée, accent de bille passé du bleu au **vert profond** `#1f5a45` et rouge de tampon en **terracotta** `#a8472f` : ce sont les deux couleurs du site actuel (vert profond, terracotta, crème). Papier crème, kraft, mine inchangés.
- Typo du gabarit : Bespoke Slab (titres), Sometype Mono (texte), Caveat (annotations et menu tracé).
- Hero : polaroid de la terrasse (la meilleure photo, 1800 px). Aucune photo de plat n'existe : l'assiette est portée par le texte, le tracé manuscrit et la carte.
- Mascotte moulin à poivre (3 poses sur 4 ; la version Noël est écartée, photo stock) posée comme une vignette collée, jamais animée.

## Sections
- Conservées : couverture, menu du moment tracé, sommaire de carte annoté, carte postale (devenue « Au bar »), pratique (horaires, plan, réservation), page Réserver, 404.
- Retirées : équipe (inconnue), avis (aucun, `null`), histoire (inconnue), producteurs avec prénoms (inventés).
- Ajoutées : « D'où ça vient » (produits nommés réels, sans producteur ni photo inventés), « La cave » (4 vignerons réels, contact vin), « À emporter » (plats de la semaine du 11/12, prix réels), « Salles de réunion » (3 salles, tarifs HTVA réels), « La maison » (mascotte, valeurs réelles).
- Pages : `/`, `/carte/`, `/origines/`, `/emporter/`, `/salles/`, `/maison/`, `/reservation/`, `/404.html`. Navigation : Carte, Origines, Salles, La maison ; cellules Réserver et À emporter.

## Composants modifiés
`MenuDuJour` (période réelle en tampon, plus de calcul du prochain midi), `Plan` (rue et repère seulement, sans géographie inventée), `Header`, `Footer`. Aucun composant créé ; deux classes CSS ajoutées (`.mascotte`, `.liste-points`) en fin de `base.css`.

## Données
`src/data/carte.json` tiré de `donnees.json` (apostrophes typographiques, U+00A0 avant « € »), lu par `site.ts`. Annotations d'origine : seulement ce que le nom ou la description du plat dit.

## Adéquation estimée : 72 %
Raisons : (1) la carte réelle et complète (31 lignes) et le menu daté s'intègrent tels quels ; (2) palette et mascotte du client respectées ; (3) offre élargie (emporter, salles, vins) couverte par des pages propres.
Limites : aucune photo de plat ; pas d'histoire ni d'équipe ; photos de vins à confirmer ; adresse (Floreffe, BCE) contredit le titre du site actuel (« Namur, Suarlée ») ; réservation via le module Odoo du client (lien externe).
