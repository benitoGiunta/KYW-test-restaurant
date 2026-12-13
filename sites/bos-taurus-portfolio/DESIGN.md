# DESIGN, Bos Taurus, variante portfolio (gabarit « Braise »)

## Choix du gabarit

Notes sur 5 (positionnement / ambiance / contenu disponible / type de carte / réservation / signature). Fiches lues : les 15 gabarits (FICHE.md, résumé).

| Gabarit | Note | Raison |
|---|---|---|
| **braise** | **4,8** | Viandes maturées et feu : le sujet du restaurant. Ambiance sombre et cuivrée = boiseries orange, mosaïque cuivrée. Carte en liste index, Zenchef, scène « cuisson » transposable à un plat photographié. Peu utilisé (1 restaurant : grill-des-amis). |
| nocturne | 3,6 | Sombre et ambré, mais pensé pour bar à cocktails ; aucune photo de jour, or Bos Taurus a des salles claires. |
| velours | 3,2 | Exige des nombres vrais (services, prix unique, chefs, année) : le dossier n'en a aucun. |
| ardoise | 3,4 | Carte longue lisible, mais signature absente et déjà utilisé 3 fois. |
| quatre-mains | 2,5 | Deux chefs et menu unique : contraire d'une carte courte à la pièce ; déjà utilisé. |
| comptoir, encre, forno, affiche, maree, journee, guinguette, collage, cahier, verger | 1,5 à 3 | Tons, cuisines ou structures (asiatique, pizza, brunch, marée, calendrier de saison) sans rapport. |

Décision : **braise**. La signature (température qui descend du noir fumée à l'ivoire) raconte une soirée devant le feu ; la scène « cuisson » devient un dressage en 4 couches du filet de la photo 27. Deux gabarits proches (braise, nocturne) : braise est le moins utilisé ET le plus juste.
(`gabarits/UTILISATION.md` n'est pas mis à jour : consigne « ne touche jamais à gabarits/ » ; ligne à ajouter par la session mère : `braise | grill-des-amis, bos-taurus`.)

## Sections conservées, retirées, ajoutées

- Conservées : hero (nom en deux lignes « Bos / Taurus », pastille ouvert/fermé), manifeste, cuisson (scène sticky 4 couches), carte (liste index, vignette au survol), salle (mur de 5 photos en parallaxe), pratique (horaires, plan schématique, adresse), carte complète avec filtre, réservation, 404.
- Retirées : « Les mains » (portraits des chefs : aucune équipe nommée au dossier), page « histoire » (aucune histoire documentée), page « privatisation » (aucune offre documentée), avis cités (aucun extrait), formules et menus (aucun), midi (restaurant ouvert le soir seulement).
- Ajoutées : « D'où vient le boeuf » (8 origines tirées de la carte), bandeau défilant des origines (remplace le bandeau d'avis), page « La maison » (salle, décor, règles, photos), « Les règles de la maison » (4 règles affichées au restaurant), note Google 4,7 sur 160 avis avec source et mois dans « Pratique ».

## Composants créés ou modifiés

- `.origines` (liste à filets, pièce + origine), `.regles` (règles numérotées, variante `--compact`), bandeau `marquee` d'origines.
- `scripts/couches.mjs` réécrit pour la photo 27 (masques en ellipses : assiette, filet, tomates, bol de frites). `scripts/photos.mjs` (WebP 1800 px), `scripts/og.mjs`.
- Filtre de carte : Tout / La carte / Suggestions (pilote existant, services `carte` et `suggestions`).

## Art direction

Tokens et arrêts de température du gabarit conservés : l'accent orange braise rejoint les boiseries orange et le cuivre de la mosaïque ; Melodrama (titres) et Literata (texte), contrastes AA déjà réglés par le gabarit. Hero : photo 14 (salle, vache highland, bar). Favicon : taureau stylisé simplifié, accent braise. OG : photo 14 recadrée 1200 x 630. Pas de logo téléchargeable : le nom reste en texte serif, comme sur le site actuel.

## Adéquation estimée : 82 %

1. Le gabarit parle de viande, de feu et de soirée : cœur de cible exact, ambiance sombre et chaude cohérente avec la salle.
2. La carte réelle (28 lignes, suggestions au kilo) est reprise intégralement et lisible en liste index.
3. 28 photos de très bonne qualité (plats, pièces crues, salle, détails) nourrissent hero, cuisson, mur de salle.

Limites : aucune histoire, équipe, avis cité, dessert ni boisson dans le dossier (sections absentes plutôt qu'inventées) ; scène « cuisson » à découpe par ellipses (frites hors assiette) ; prix non datés ; pas de logo vectoriel.
