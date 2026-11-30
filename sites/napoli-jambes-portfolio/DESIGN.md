# DESIGN : Pizzeria Napoli (Jambes), variante portfolio

Gabarit : **Affiche** (`gabarits/affiche`), adapté. Palette du gabarit conservée : rouge, jaune, vert, crème, ink (le tricolore
du logo Napoli, vert/blanc/rouge, s'y retrouve sans repeindre quoi que ce soit). Typo : Archivo, un seul fichier variable.

## Choix du gabarit (matrice, /5)
| Gabarit | Positionnement | Ambiance | Contenu dispo | Type de carte | Outil de commande | Signature | Total |
|---|---|---|---|---|---|---|---|
| affiche | 5 (pizzeria populaire, directe) | 5 | 4 (peu de photos, pas d'équipe, mais une carte énorme) | 4 (bento + liste) | 4 (page à emporter native) | 5 (la pizza qui s'empile) | **27** |
| forno | 5 | 3 (four, brun, salle) | 2 (exige photos de four et histoire) | 3 | 2 (réservation) | 3 | 18 |
| braise | 2 | 2 | 2 | 3 | 2 | 3 | 14 |
| comptoir | 1 | 1 | 2 | 2 | 2 | 2 | 10 |
Forno est déjà pris par dolce-vita-wepion ; Affiche ne l'est que par makimono. Décision : **affiche**.
Raisons : restaurant de livraison et d'emporter (pas de salle connue) : les horaires lus en une seconde et la page « à emporter »
du gabarit deviennent le cœur ; la signature « ça s'empile » se transpose en pizza couche par couche ; le gabarit ne
réclame ni équipe ni photos d'ambiance, qui manquent au dossier.

## Sections (accueil)
Conservées : hero rouge + marquee, « ça s'empile » (vert), bento (crème), horaires (jaune), comment ça marche (rouge), galerie inclinée, venir (vert).
Remplacée : « définition » (humoristique, inventée) par **« 30 ou 50 »** (deux tailles, prix « dès » calculés depuis la carte, note Takeaway 4,5 / 952).
Retirées : équipe, formules / menu du jour (inexistants), réservation de table (n'existe pas), réseaux (aucun trouvé).

## Pages
- `/` accueil ; `/carte/` : 144 articles, 9 catégories, chips d'ancre ; pizzas spéciales en bento, le reste en liste compacte nom + prix (`.carteliste`).
- `/commander/` (ex-réservation) : bouton Takeaway.com + téléphone, 3 gestes, horaires, venir ; plus de formulaire.
- `/la-maison/` (ex-histoire) : texte factuel sans récit inventé (marqué « à compléter »), 3 avis réels Takeaway, valeurs.
- `/404.html`.

## Composants créés / modifiés
- `Plat.astro` redessiné : pizza tartiflette vue du dessus, 5 couches (pâte, pommes de terre et crème, mozzarella, lardons et oignons, reblochon), couches tirées de la description de la carte.
- `.carteliste` (base.css) : liste compacte pour la carte longue.
- Header : La carte / La maison / Commander ; Footer : e-mail et réseaux absents ne rendent rien.
- JSON-LD : `OrderAction` (livraison, retrait) à la place de `acceptsReservations`.

## Art direction
Ton direct, tutoiement exclu (vouvoiement), capitales géantes du gabarit. Favicon : pizza (rouge/jaune). OG : image générique recadrée.
Données : `src/data/carte.json` (issue de donnees.json, noms nettoyés : « Moeleux », libellés Coca-Cola/Fanta, ligne « Votre commande » retirée).

## Adéquation estimée : 72 %
1. Ton et palette collent à une pizzeria de quartier de livraison, la carte réelle est entière et lisible.
2. La signature pizza couche par couche est vraie (ingrédients de la carte).
3. Prix, horaires, téléphone, adresse, note Takeaway réels.
Limites : aucune photo propre au client (galerie = 4 recadrages de l'image générique Takeaway, marquée illustrative) ; pas d'histoire ni de fondateurs ; horaires contradictoires selon les annuaires ; zone et frais de livraison inconnus.
