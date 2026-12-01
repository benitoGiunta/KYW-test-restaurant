# DESIGN, O'Poké (variante portfolio, gabarit Guinguette adapté)

## Choix du gabarit
Notes sur 5 (positionnement, ambiance, contenu disponible, carte, outil, signature). Le contenu disponible est très pauvre :
aucune photo propre (un logo, un bandeau générique Takeaway), pas d'histoire, pas d'équipe, pas de réservation de table.

| Gabarit | Note | Raison |
| --- | --- | --- |
| guinguette | 4,3 | Objets dessinés au trait : aucune photo exigée, ton joyeux de vente à emporter, signature « attraper » = composer son plateau ; 2 à 3 objets à redessiner (limite connue de la fiche) |
| affiche | 3,5 | Typo forte, mais utilisé pour Makimono ; pauvre sans photos |
| comptoir | 2,5 | Exige des assiettes photographiées, ton gastronomique sans rapport |
| cahier, collage, journee | 2 à 3 | Exigent histoire, agenda ou plusieurs moments de la journée |
| braise, encre, ardoise, nocturne, maree, forno, verger, quatre-mains, velours | 1 à 2,5 | Photos de plats ou ambiance feu / soir / marée sans rapport ; déjà utilisés pour la plupart |

Décision : **guinguette** (non utilisé jusqu'ici d'après `gabarits/UTILISATION.md`).

## Concept
La table d'un comptoir de poké : on attrape les plats dessinés au trait (bol, bento, gyoza, takoyaki, tempura, sauces) et on les
pose. Rouge du logo O-Poké (#e8392e), lin, canard, paille ; Zodiak (titres) et Satoshi (texte). Le verbe reste « rebondit ».

## Sections
- Conservées : hero poster (objets qui tombent), marquee d'état, table signature, carte blanche, avis (mot géant), manifeste, horaires, 404.
- Adaptées : « la maison » devient « Le poké bowl » (tailles et prix réels, composition marquée à confirmer) ; la table de 12 photos devient 8 pièces de la carte réelle (objet dessiné, légende, prix) ; rail mobile identique.
- Retirées (aucune matière) : histoire et équipe, galerie photos, terrasse et privatisation, réservation et formulaire, avis d'exemple, carte longue d'exemple, formules.
- Ajoutées : page Commander (trois étapes, Takeaway.com, sans réservation), page Contact, sauces en pastilles, 8 objets au trait (`Objet.astro` : bol, baguettes, gyoza, crevette, flacon, citron, bento, takoyaki).

## Données
`src/data/carte.json` tiré de donnees.json (carte complète, prix du site). `site.ts` : coordonnées GPS, e-mail et réseaux absents (rien affiché).
Placeholders : slogan du hero (« exemple »), composition des bowls, mode de retrait ou de livraison (« à confirmer »), bandeau de bowls (« illustratif », image générique de plateforme).
Avis : « Incroyable » (Héloïse, 7 août 2026) et « 5 étoiles sur 276 avis » du site actuel ; l'avis négatif n'est pas repris.

## Adéquation estimée : 70 %
1. Objets dessinés : aucune dépendance à des photos de plats inexistantes, ton adapté à la vente à emporter.
2. Carte complète et prix réels, horaires réels, commande en ligne comme appel à l'action principal.
3. Hero et table lisibles et jouables dès l'arrivée.
Limites : aucune photo propre ni composition de bowl (le cœur d'un site de poké) ; pas d'histoire ; sur place ou à emporter non confirmé.
