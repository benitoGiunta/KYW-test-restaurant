# DESIGN — Le D'Arville, variante portfolio (gabarit « Velours »)

## Choix du gabarit
Notes sur 5 (positionnement, ambiance, contenu disponible, carte, réservation, signature). Lecture des FICHE.md des gabarits ; aperçus non rouverts (sobriété).

| Gabarit | Note | Raison |
|---|---|---|
| **velours** | **4,5** | table gastronomique Michelin, salle intime ; nombres vrais disponibles (73 €, 5 ha, 200 m, 20 ans) ; signature « rideau + chiffre » cohérente ; pas encore utilisé pour un restaurant de la collection (UTILISATION.md) |
| ardoise | 3 | bistrot à carte longue, déjà utilisé 3 fois |
| quatre-mains | 2,5 | menu unique de deux chefs, ne convient pas à une carte longue |
| verger | 3 | produits locaux, mais l'ambiance campagnarde chic n'est pas rustique |
| cahier | 2,5 | néo-bistrot, trop familier pour du €€€ |
| collage, guinguette, journee, affiche, braise, comptoir, encre, forno, maree, nocturne | 1 à 2,5 | registres (scène, friterie, asiatique, pizza, grill, bar) sans rapport |

Décision : velours. Le ton feutré et la sobriété servent la clientèle gastronomique ; la carte complète tient sur une page « La carte ».

## Concept
Le D'Arville se raconte par ses nombres vrais, un chapitre par rideau : **73** euros (menu « Tendance de saison »),
**5** hectares (prairie, jardin, point d'eau), **200** mètres (Villa Barabas), **20** ans en carte de clôture (affiche de la maison, février 2025).
Chaque nombre a sa preuve dans `site.chiffres[*].preuve`. Les chapitres « 4 services » (menu unique) et « 2 chefs » du gabarit sont retirés (la carte est longue, un seul chef) ; aucun nombre inventé.

## Sections
- **Conservées** : hero (façade en vigne vierge), bande des guides (Michelin), chapitres à rideau, citation (L'Avenir 2020, titre d'article), onglets, galerie N&B, carte de clôture, en-tête, pied de page, loader, transition.
- **Retirées** : chapitre « chefs » du gabarit, formule 3 services / lunch, avis (aucun extrait accessible : `avis: []`).
- **Ajoutées / adaptées** : page « La carte » à trois rubriques avec prix (`/menu/`), page « Les menus » avec 3 prix monumentaux (`/carte/`), page « La maison » (Olivier, Estelle et Olivier, Julien Bouillé), page « Villa Barabas » (`/barabas/`, ex-privatisation : séminaires, chambres, traiteur de fêtes), horaires par service calculés, congés 2027.
- Aucun nouveau composant ; classes CSS `.menu__colonnes`, `.menu__prix` ajoutées à base.css.

## Direction artistique
- Vert sapin conservé (vigne vierge de la façade). Accent cuivre déplacé vers l'orange du monogramme : `--c-accent #DD8D52` (4,9:1 sur sapin), `--c-muted #EEC29A`.
- Typographie du gabarit (Boska, Source Serif 4). Favicon : « D » ivoire cerclé d'orange.
- Photos : 22 WebP (façade 1800 px, chapitres carrés 1200 px, galerie et portraits convertis en noir et blanc), OG 1200x630 depuis la façade.

## Adéquation estimée : 82 %
1. Ton gastronomique et ferme chic : vert sapin, cuivre orangé, sobriété.
2. Nombres vrais dans chaque chapitre, photos de qualité (façade, plats, terrasse).
3. Carte complète lisible, Michelin visible, réservation Zenchef.
Limites : photos de 2018, selfie en portrait, horaires exacts et avis inconnus, aucune photo de salle sombre et feutrée (salle colorée).
