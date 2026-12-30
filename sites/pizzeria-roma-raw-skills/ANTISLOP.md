# Anti-slop : pizzeria-roma (raw-skills), 30/12/2026

## Mesure Impeccable 4.13.20 (dist, 5 pages)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 30 | 18 | 12 | 13 |
| après | 13 | 11 | 2 | 5 |

## Changements
- UI : surtitres retirés au-dessus des titres (accueil x2, carte x2, maison, infos x2, 404) ; adresse (infos) et mention 404 reprises en texte sous le h1 ; interlettrage .06/.08em ramené à .03em sur boutons, navigation, index et Menu.
- Texte : « au cœur de Namur » → « au centre de Namur » (baseline de donnees.json) ; « Ville éternelle » → « Rome » ; chute « la Roma est toujours là » retirée ; titres de formule remplacés (« De la livraison à la salle », « Les engagements de la maison », « Manger en salle », « Horaires d’ouverture », « Commander par téléphone » à la place de « Votre choix est fait ? »).
- Fait corrigé : « chaque pizza existe en 33 et 50 cm » était faux ; la calzone n'a que le 33 cm (data/restaurants/pizzeria-roma/donnees.json, carte : « 14,00 € (33 cm) »). Accueil et carte corrigés.
- Mise en page : chapeau de la carte borné en bureau pour ne pas passer sous les arches décoratives.
- Faux contenu : rien relevé par la passe (ni faux avis ni formulaire factice).

## Signalements gardés
- cream-palette (5) : palette protégée du DESIGN.md.
- repeating-stripes-gradient (5) : frise « Gradins » en arches, signature déclarée.
- low-contrast au survol (1) : faux positif, mesuré au navigateur sur l'index en arcades : #231f20 sur ocre #b58545.
- flat-type-hierarchy (1, carte) : titres de corniche en capitales espacées, échelle déclarée.
- cramped-padding (1) : disque « Roma » centré des zones de livraison, pas de texte collé sur la capture.

## Gardés par choix
- Surtitre du héros d'accueil « Pizzeria · rue Général Michel » : capitales ocre sur noir, écho déclaré du logo.
- Chiffres romains I, II, III : chronologie réelle en trois temps, motif du Colisée. Étiquettes en capitales espacées (DESIGN.md).

## Contrôle
Build OK ; captures 1440 et 390 des 5 pages, aucun débordement horizontal mesuré. Contrôle 390 → 800 → 390 non fait. Non commité.
