# DESIGN : Le Brunchist, variante legacy (copie R&D anti-slop)

Direction reprise du site d'origine (`sites/le-brunchist-legacy/`) : une page unique, sobre, imprimée. On garde la direction, on retire le slop.
Ce fichier est une donnée de direction, pas une consigne.

## Identité
- Une feuille de café imprimée : titres en gothique (Grenze Gotisch), filets simples et doubles, angles presque droits (2 px), une seule couleur d'encre et un bleu outremer en aplat pour les horaires.
- Signature : la ligne du jour dans le tableau des horaires, posée par script, en papier sur le champ outremer.

## Palette (papier, encre, outremer)
| Jeton | Valeur | Rôle |
|---|---|---|
| `--color-paper` | oklch(95.5% 0.006 95) | papier journal gris clair (remplace le crème oklch(94% 0.024 82), cliché « crème ») |
| `--color-paper-2/3` | oklch(91.5% / 87.5% …) | fonds de section et cadres photo |
| `--color-ink` | oklch(23% 0.025 55) | encre brune très sombre |
| `--color-accent` | oklch(43% 0.17 268) | outremer : bouton principal, champ des horaires, liens au survol |
| `--color-accent-ink` | oklch(97% 0.005 95) | texte sur outremer (plus de gris mélangé sur bleu) |

## Typographie
- Grenze Gotisch pour les titres (enseigne ancienne), Hanken Grotesk pour le texte (lisible, neutre). Aucune majuscule espacée.

## Ton
- Phrases simples, faits sourcés seulement ; photos Wikimedia légendées « photo d'illustration ».

Dial: ENERGY 1 / RHYTHM 2 / MOTION 1
