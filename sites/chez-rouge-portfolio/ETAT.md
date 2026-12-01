# ETAT, chez-rouge-portfolio, phase 1 sur 3 (construction)

## Fait
- Gabarit cahier copié, adapté ; build OK (`pnpm build:site sites/chez-rouge-portfolio`, 6 pages : /, /carte/, /histoire/, /presse/, /reservation/, 404).
- site.ts : données réelles uniquement (14 plats, horaires mar-sam midi/soir, bar 7 j, presse, Instagram, e-mail du site). Aucun placeholder.
- DESIGN.md (matrice, sections, art direction). Images : façade, logo, scan Le Vif en WebP ; og.jpg et favicon.svg refaits.
- Pages : index (couverture, menu du moment, sommaire plats, bar, carte postale, presse, pratique), carte, la maison, presse, réservation.

## Reste (phases 2 et 3)
- Aucune QA navigateur faite : mesurer débordements 320-390 px, en-tête à 4 cellules, `polaroid--dessin` (dessin portrait 1100x1556), tampon `Le Vif : 4 sur 5`, signature menu du moment (tracés Caveat, `cahier.ts` calcule le tampon mar-sam).
- Clics réels sur l'en-tête, capture du bas de page (KywFooter), `scripts/q.sh` shoot et audit.
- `.polaroid--presse` n'a pas de CSS (classe sans effet) ; `.cell--commander` et styles « formules » du CSS sont morts, à nettoyer.
- RAPPORT.md à écrire.

## Décisions
- Pas de photo libre : le lieu n'est pas identifiable, mieux vaut des dessins et du texte.
- Adresse : rue Saint-Jean 7 (site, presse), pas le siège BCE de restaurants.json. Pas de GPS : plan remplacé par un bloc d'adresse et une recherche OSM ; JSON-LD sans `geo`.
- Réservation : lien Zenchef = chezrouge.be (widget flottant, pas d'URL directe) ; formulaire de démonstration conservé.
- `gabarits/UTILISATION.md` (protégé) : ajouter « cahier | chez-rouge ».
