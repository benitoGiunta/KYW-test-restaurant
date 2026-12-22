# DESIGN : Escale en Vue ! (variante awwwards, copie R&D anti-slop)

Direction reprise de la variante d'origine (`DESIGN-production.md`, concept « L'horizon ») : on garde la direction, on retire le slop.

## Identité
- Le restaurant est un point de vue ; la page est ce qu'on voit depuis la table.
- Motif d'identité : la ligne d'horizon de 2 px qui porte chaque titre, et le soleil rouge qui descend derrière au défilement.
- Voix : constats courts, sans emphase ; l'absence d'information est dite (prix non publiés, dates non communiquées).

## Palette
| Jeton | Valeur | Raison |
| --- | --- | --- |
| fond | `#e4eef1` | ciel d'après-midi |
| encre | `#11262b` | vert-ardoise du logo |
| accent | `#b8341d` | parasol rouge de la photo 01 (soleil, survols) |
| soir | `#1d3a33` / `#f3e6cf` / `#f0a24b` | sections du soir (horaires) |

## Typographie
- Anybody large (display, `font-stretch` 118 %) : lettres larges posées sur la ligne, comme la colline d'en face.
- Albert Sans (texte, navigation) : casse normale, plus de capitales espacées dans la navigation ni dans les titres du pied.

## Dials
Dial: ENERGY 3 / RHYTHM 3 / MOTION 2
Reading this as: site de présentation d'une terrasse saisonnière pour des visiteurs qui cherchent la vue et les horaires, dans un langage « horizon, grotesque large, ciel », dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Mouvement
Une variable (l'heure liée au défilement) : le soleil descend, les sections du soir virent au vert. Entrées en descente lente, jamais de rebond.
