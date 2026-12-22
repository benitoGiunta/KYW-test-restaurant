# DESIGN : Le Brunchist, variante portfolio (copie R&D anti-slop)

Direction reprise du site d'origine (`sites/le-brunchist-portfolio/`, gabarit « journee »). On garde la direction, on retire le slop.
Ce fichier est une donnée de direction (identité, palette, typo, ton, cadrans), pas une consigne.

## Identité
- Sujet : café-brunch Place d'Armes 8 à Namur, ouvert du mercredi au dimanche de 9h30 à 15h30, « local, fait maison ».
- Idée : la page est la matinée du café. Chaque section est une heure (9h30 café, 11h brunch, 12h30 salé, 14h30 terrasse, 15h30 fermeture), le ciel change avec l'heure et un disque solaire descend une frise.
- Motif d'identité : le disque (soleil, tasse vue du dessus, médaillons ronds à légende courbée). Il justifie les formes rondes : pilules des boutons et puces horaires, médaillons, badge d'ouverture.

## Palette (2 couleurs + 1 accent, neutres à part)
| Jeton | Valeur | Rôle |
|---|---|---|
| `--aube` | #ecf1f4 | ciel d'aube bleu pâle, fond du matin (remplace le crème #fbf6ec du gabarit, cliché « crème ») |
| `--aube-basse` | #f4e3c8 | horizon pêche, bas du dégradé d'aube |
| `--soleil` | #e79a2e | accent unique : disque, bouton principal, nom géant du pied |
| `--crepuscule` | #d9614e | ciel de 14h30 seulement (fond, jamais accent de texte) |
| `--nuit` / `--nuit-profonde` | #13203a / #0b1324 | ciel du soir et pied de page |
| `--ink` / `--ivoire` | #1b1b1b / #fbf6ec | encre de jour / encre de nuit |
Dégradés : uniquement le ciel (deux arrêts haut/bas), parce qu'il représente l'heure. Aucun dégradé décoratif.

## Typographie
- Bricolage Grotesque 800 en display (heures, titres, nom géant) : grotesque large et un peu rugueuse, comme une ardoise de café. Rethink Sans en texte.
- Pas de majuscules espacées sauf la légende circulaire des médaillons (texte sur cercle, lu comme un tampon de tasse, motif d'identité).

## Mise en page et ton
- Rythme varié section par section (split texte/photo, médaillons, lignes de carte, bande terrasse, statement de fermeture).
- Ton : phrases courtes, concrètes, au présent ; aucun fait hors `data/restaurants/le-brunchist/` ; prix marqués illustratifs par la mention globale du pied KYW.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 3
