# DESIGN : La Maison des Desserts, variante legacy (copie R&D anti-slop)

Direction reprise du site d'origine (`sites/maison-des-desserts-legacy/DESIGN.md`, Hallmark Split Studio, thème Atelier). Le legacy doit rester reconnaissable comme le site du client remis au propre.

## Identité
- **Concept** : la façade tirée comme une épreuve sur passe-partout ; papier de chaux, encre brune, serif léger.
- **Personnalité** : sobre, institutionnelle, lisible ; c'est la refonte fidèle du site actuel (mêmes routes, même FAQ de commande, mêmes métiers).
- **Motif** : le tirage encadré avec sa légende au crayon (« vitrine de Noël »).

## Palette
| Jeton | Valeur | Rôle |
| --- | --- | --- |
| `--color-paper` (+ `-2`, `-3`) | `oklch(95% 0.003 240)` | papier de chaux froid (remplace le beige `oklch(94.5% 0.010 76)`) |
| `--color-ink` | `oklch(19% 0.024 52)` | encre brune |
| `--color-accent` | `oklch(41% 0.075 248)` | bleu ardoise : action principale, lien courant |
La chaleur vient des photos de vitrine, pas du fond.

## Typographie
Sentient (serif, graisse 300) pour les titres, Hanken Grotesk pour le texte. Énoncé du pied à interlignage 1.2.

## Formes
Angles vifs, ombre de tirage réservée aux épreuves photo (élévation d'un tirage posé). Plus aucune barre colorée à gauche : l'état courant (onglet, rubrique de carte, jour du tableau d'horaires) passe par graisse, soulignement ou fond.

## Dials
`Dial: ENERGY 1 / RHYTHM 2 / MOTION 1` : site vitrine calme, sections empilées avec quelques ruptures (tirage, bande d'histoire), mouvement limité aux survols et à une révélation douce.
