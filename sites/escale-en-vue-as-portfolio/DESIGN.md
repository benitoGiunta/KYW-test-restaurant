# DESIGN : Escale en Vue ! (variante portfolio, copie R&D anti-slop)

Direction reprise de la variante d'origine (`DESIGN-production.md`, gabarit Guinguette) : on garde la direction, on retire le slop.
Ce fichier est la direction (R-37) pour les skills antislop ; `antislop.md` sert de filtre.

## Identité
- Lieu : terrasse saisonnière à Dave (Namur), toutes les tables dehors, vue sur la vallée. Familiale, joyeuse, sans chichi.
- Motif d'identité : la table de terrasse, objets dessinés au trait (parasol, transat, verre, bouteille, citron, fourchette) qu'on attrape, tirages photo à cadre blanc.
- Voix : phrases courtes, tutoiement absent, vouvoiement simple ; les mots du restaurant (« cuisine fraîcheur, respectable, variée et imparfaite ») restent tels quels.

## Palette (2 couleurs + 1 accent, neutres à part)
| Jeton | Valeur | Raison |
| --- | --- | --- |
| `--c-lin` (fond) | `#f3f3ee` | nappe blanche ; remplace le lin beige `#efe8da` (cliché « crème + serif + corail ») |
| `--c-canard` | `#3f5d2a` | vert du logo, assombri pour le texte clair (7:1) |
| `--c-corail` | `#ef5e47` | parasol rouge de la photo 01 ; accent unique (boutons au survol, slogan en `#b83a26`) |
| `--c-paille` | `#f1cf6b` | transats jaunes ; seulement pour « fermé » et soulignés du pied |
| `--c-ink` | `#1f1a17` | encre |

## Typographie
- Zodiak (titres, romain 700/400) : le nom du site actuel est en serif ; les titres ne mettent plus un mot en italique.
- Zodiak italique : réservée au slogan du client et à la marque, une voix manuscrite à un seul endroit.
- Satoshi (texte, boutons) : en casse normale, sans capitales espacées.

## Dials
Dial: ENERGY 3 / RHYTHM 3 / MOTION 2
Reading this as: site vitrine d'une guinguette saisonnière pour des familles et des promeneurs du coin, dans un langage « nappe et dessin au trait », dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Mouvement
- Un seul moment orchestré : les objets du hero tombent sur la page (rebond `bounce.out` gardé : ce sont des objets qui tombent sur une table).
- Survols : transitions sans dépassement (`cubic-bezier(0.22, 1, 0.36, 1)`).
- Retirés : bandeau défilant infini (38 s, sans pause), pastille tournante infinie, mot géant « Avis » flou au scrub.
