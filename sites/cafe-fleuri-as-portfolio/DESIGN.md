# Café Fleuri, portfolio (copie R&D anti-slop) : DESIGN

Direction reprise de la variante d'origine (`sites/cafe-fleuri-portfolio/DESIGN.md`, gabarit « Journée ») : on garde la direction, on retire le slop. Ce fichier est la donnée de direction lue par `antislop`.

## Identité
- Sujet : café-brunch de Namur, rue des Fossés Fleuris 38, ouvert 9 h à 16 h (horaires illustratifs). Public : brunch du matin et de midi, étudiants du mardi, passants du centre.
- Motif d'identité : le ciel qui tourne au fil de la journée (aube, midi, ocre, corail, nuit) et le disque soleil/lune sur la frise 9 h à 17 h. Les cinq moments (9 h, 10 h 30, 12 h, 14 h, 16 h) structurent accueil et carte.
- Ton : phrases courtes, concrètes, au présent ; on nomme les plats, pas d'adjectifs d'ambiance.

## Palette (rôles)
| Rôle | Valeur | Raison |
|---|---|---|
| aube (haut du ciel du matin) | `#e9f0f6` | ciel froid du lever ; remplace le crème `#fbf6ec`, cliché « fond crème » (frontend-design, Impeccable `cream-palette`) |
| aube basse (horizon) | `#f7e3cc` | lumière chaude au ras de l'horizon, garde la chaleur du café |
| soleil (accent) | `#e79a2e` | disque, CTA principal, survols : un seul accent |
| crépuscule | `#d4607a` | rose framboise, clin d'œil à la limonade |
| nuit / nuit profonde | `#13203a` / `#0b1324` | fin de journée, 404 |
| encre / ivoire | `#1b1b1b` / `#fbf6ec` | texte sur ciel clair / sur nuit |

## Typographie
- Bricolage Grotesque 800 (display) : grotesque à empattements optiques irréguliers, chaleureux sans être un serif de magazine ; Rethink Sans (texte), lisible en petit.
- Pas de capitales espacées (retirées de `.t-xs` et `.tag`). Titres en casse de phrase.

## Composition et forme
- Rayons : pilule pour les commandes (boutons, puces de moments, badge d'état), 24 px pour les cartes du goûter, 16 px pour les photos, 4 px pour les étiquettes : la variation suit la hiérarchie.
- Un seul « badge » au-dessus du titre : l'état ouvert/fermé calculé depuis les horaires (fonctionnel, R-09).

## Dials
Dial: ENERGY 3 / RHYTHM 3 / MOTION 2
Design Read : site vitrine de café-brunch pour passants et habitués de Namur, langage « journée qui passe » (ciel, disque, heures), dial ENERGY 3 / RHYTHM 3 / MOTION 2.
