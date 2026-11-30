# DESIGN — Les Coulisses (Floreffe) · variante portfolio · gabarit « Ardoise »

## Choix du gabarit
Notes sur 5 (positionnement / ambiance / matière disponible / type de carte / réservation / signature). Seuls les gabarits plausibles sont notés.

| Gabarit | Pos. | Amb. | Matière | Carte | Résa | Signature | Total /30 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ardoise | 5 | 4 | 5 | 5 | 4 | 5 | **28** |
| nocturne | 3 | 4 | 2 | 3 | 3 | 3 | 18 |
| velours | 2 | 4 | 2 | 1 | 4 | 3 | 16 |
| comptoir | 2 | 3 | 3 | 2 | 4 | 2 | 16 |
| cahier | 3 | 2 | 3 | 3 | 3 | 2 | 16 |

Décision : **Ardoise**. Carte bistro-brasserie de saison (15 plats prix publiés), midi et soir du mardi au samedi, très peu de photos (11 miniatures de 226 à 760 px) : le gabarit ne demande pas de hero photo, la carte est la première chose lue, les photos n'arrivent que dans la salle. Déjà utilisé trois fois (le-royal, partage, le-felicien) mais l'écart d'adéquation avec les gabarits non utilisés est de dix points ou plus : adéquation prime sur la répartition. `gabarits/UTILISATION.md` non modifié (consigne : ne pas toucher à gabarits/) : à mettre à jour par la session mère.

## Art direction
- Fond bordeaux noir `#231416` (palette sombre/bordeaux du site actuel), craie `#f5efe8`, accent rose craie `#e8b9a3` (le rouge du logo `#990000` est illisible en texte sur fond sombre : il sert en jeton `--c-brand`, pour les aplats sur sections claires). Sections claires `#efe9e3`.
- Typographie du gabarit conservée (Cabinet Grotesk, Schibsted Grotesk). Le logo calligraphique est utilisé en image (page Réserver, favicon, OG) ; script manuscrit pour le titrage non retenu (pas de fonte libre équivalente au logo, risque de pastiche).
- Hero sans photo : « Les / Coulisses » en deux lignes, suggestion du jour, onglets midi / soir.

## Sections et pages
- Conservées : ardoise d'accueil (suggestion du jour, onglets), formules, salle, la maison, horaires/accès, réservation, 404.
- Retirées : équipe (inconnue), avis cités (inconnus), bon cadeau, privatisation, aperçus d'assiettes (aucune photo de plat), barre « Bon cadeau » remplacée par « Itinéraire ».
- Ajoutées : carte du midi (lunch, plat du jour, sans prix : détail sur Facebook), menus de Noël à emporter (49 / 64 / 25 €, dates et année à confirmer), notes publiques marquées « à confirmer ».
- Pages : `/`, `/carte/`, `/formules/` (menus), `/salle/`, `/histoire/` (la maison), `/reservation/` (Resto.be), `/404`.

## Adéquation estimée (phase 1) : ~72 %
1. Carte réelle complète et prix publiés, au centre de l'ardoise.
2. Horaires, adresse, téléphone, parking/terrasse/wifi réels ; réservation Resto.be.
3. Palette bordeaux fidèle à l'identité du site actuel.
Limites : photos minuscules (agrandies dans le cadre de la salle : flou), aucune photo de plat ni du nouveau local, pas d'équipe ni d'avis, boissons et desserts absents, suggestions du jour illustratives.
