# DESIGN — La Toque Noire Ristorante, variante portfolio (gabarit Forno)

## Choix du gabarit (matrice /5)
Critères : positionnement, ambiance, richesse du contenu, type de carte, réservation, signature. Contenu réel : cuisine italienne, 66 lignes de carte, aucune photo du lieu, pas d'histoire, réservation par téléphone, commande Takeaway.

| Gabarit | Total /30 | Remarque |
|---|---|---|
| forno | 26 | trattoria à pâtes fraîches ; carte longue en « catalogue » sans photo de plat (disques numérotés) ; compte à rebours calculé sur horaires réels |
| velours | 14 | menu unique gastronomique, chiffres vrais exigés : carte longue incompatible |
| nocturne / braise | 15 / 14 | ambiance soir, mais photos de salle indispensables |
| guinguette | 16 | ton familial et terrasse non attestés |
| cahier | 12 | exige fournisseurs et origines (inconnus) |
| journee | 11 | exige plusieurs moments de la journée |
| collage | 10 | multi-activités, absent ici |
| comptoir, encre, ardoise, maree, affiche, quatre-mains, verger | ≤ 15 | positionnement ou contenu éloigné |

Décision : **forno** (déjà donné à dolce-vita-wepion : pizzeria ; la Toque Noire est une table à carte longue, le choix des gabarits non utilisés n'offre aucun équivalent, l'écart de score est de 10 points). La différenciation passe par l'art direction (noir de toque, liseré tricolore de l'OG, contenu).

## Sections
- Conservées : hero poster, manifeste à deux mots-liens, levée (signature) + marquee des rubriques de la carte, catalogue (accueil : 6 plats ; page Carte ; page Pâtes), mur de photos, bande de service, avis, footer en couches, compte à rebours, réservation, 404.
- Retirées : « les gens » (aucune équipe connue : le titulaire BCE n'a pas de rôle prouvé), histoire à portraits, compteur « services » du menu, formules/menus (aucune connue), horaires de fournées illustratifs.
- Adaptées : « Pâtes fraîches » devient un catalogue réel (11 pâtes de la carte regroupées par forme) ; « À emporter » devient « Livraison et emporter » (seul fait attesté : Takeaway.com) ; « Histoire » devient « La maison » (3 paragraphes tirés des seules phrases du dossier) ; ajout d'une section « Vins d'Italie » et de puces d'ancres sur la carte (10 rubriques).
- Composants créés : puces d'ancres (`.puce`), `platDe()`/`ancre()`/`credits()` dans site.ts.

## Art direction
Noir de toque `#16120f` à la place du brun du four, farine `#f3ede2`, tomate `#c6362a` (seule couleur chaude), croûte pour les marques. Big Shoulders Display 800 + Erode (inchangés). Favicon : toque + liseré tomate. OG : fond noir, nom, liseré vert/blanc/rouge. Photos d'illustration Unsplash (8, `placeholder: true`, crédits en pied de page et page La maison) : ambiance sombre pour le hero, produits sur planche pour la levée.

## Taux d'adéquation estimé : 62 %
1. Carte réelle complète (66 lignes, prix, descriptions) mise en catalogue lisible.
2. Signature du gabarit (levée + marquee des rubriques, compte à rebours) cohérente avec une table à pâtes.
3. Réservation par téléphone et commande Takeaway fidèles au dossier.
Limites : aucune photo du restaurant ni des plats (62 % plutôt que 80 %), pas d'histoire ni d'équipe, horaires du midi à confirmer, pas de GPS ni d'e-mail.
