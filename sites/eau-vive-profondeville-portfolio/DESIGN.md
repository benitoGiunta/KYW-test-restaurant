# DESIGN : L'Eau Vive (Profondeville), variante portfolio, gabarit « Velours »

## Choix du gabarit

Matrice sur 5 (positionnement, ambiance, richesse du contenu, carte, réservation, signature) ; seuls les gabarits plausibles pour une table deux étoiles sont détaillés, les autres (affiche, forno, guinguette, braise, nocturne, journee, maree, collage, cahier, verger, quatre-mains, ardoise, encre) sont écartés par leur FICHE (genre populaire, duo de chefs, asiatique, bar, brasserie à carte longue : 1 à 2 sur le positionnement).

| Gabarit | Positionnement | Ambiance | Contenu | Carte | Réservation | Signature | Total |
| --- | --- | --- | --- | --- | --- | --- | --- |
| velours | 5 | 5 | 4 | 4 | 4 | 5 | 27 |
| comptoir | 5 | 3 | 3 | 3 | 3 | 3 | 20 |
| ardoise | 2 | 3 | 3 | 5 | 4 | 3 | 20 |

Décision : **velours**. Fait pour une table gastronomique à nombres vrais, feutrée, à peu de pages ; jamais attribué (gabarits/UTILISATION.md : comptoir est pris par l'essentiel) ; la signature (le rideau qui se lève sur un chiffre) a un sens pour une maison où les nombres sont des preuves : 2 étoiles, 150 euros, XVIIe siècle, plus de 35 ans. Limite : le gabarit suppose des portraits individuels et un menu unique ; adaptés (voir ci-dessous).

## Sections

- **Conservées** : hero, bande des guides, trois chapitres à chiffre, citation à mots qui s'allument, onglets (relus : « La maison au-delà du dîner »), galerie N&B (5 photos), carte de clôture (35 ans), pages carte, menus, maison, réservation, 404.
- **Retirées** : chapitre « 2 chefs » (aucun portrait individuel prouvé), « le samedi » (le restaurant ne privatise pas le samedi).
- **Ajoutées / transformées** : `/menu/` devient la carte à la carte (entrées, plats, fromages, desserts, prix à droite, 15 lignes) ; `/carte/` porte les trois menus (100, 150, 200 euros) ; `/histoire/` montre deux portraits de groupe N&B et trois noms (Pierre, Anne, Anouck) ; `/privatisation/` : salon (12 personnes), table d'hôtes (8), Medissey et Le Cube.
- **Composants** : aucun nouveau ; classes ajoutées en fin de `base.css` (`menu__ligne--carte`, `menu__prix`, `portraits--groupes`).

## Direction artistique

- Palette : anthracite `#232323` (le fond du site actuel) à la place du vert sapin, brique `#dc6a54` en aplat à la place du cuivre (logo aux fleurs rouges, boutons rouge brique du site client), brique clair `#e8a595` pour le texte doux, ivoire `#efe9e0`. Contrastes : ivoire 13:1, brique clair 7,7:1, accent 4,7:1 sur le fond (texte >= 1,25 rem ou surfaces).
- Typographie inchangée : Boska (capitales, chiffres) et Source Serif 4 ; proche du couple serif d'affichage / sans du site actuel sans le copier.
- Photos : 19 WebP produites depuis les 40 photos du client (hero 1600 et 960, chapitres carrés, onglets 16/9, galerie et équipe en N&B, triptyque de plats) ; la photo 08 (nommée « salle véranda » mais montrant une chambre) est écartée. OG image et favicon (EV cerclé brique) refaits.

## Adéquation estimée : 80 %

1. Gabarit calme, nombres vrais, rideau : ton d'une table deux étoiles, sans effet gratuit.
2. Contenu 100 % issu du dossier ; aucun avis ni chiffre inventé.
3. Palette reprise de l'identité existante.

Ce qui limite : pas de portraits individuels (chefs en groupe), outil de réservation inconnu (lien vers le site client), carte des vins inconnue, Black Angus à confirmer, QA navigateur complète (shoot, audit) à faire en phase 3.
