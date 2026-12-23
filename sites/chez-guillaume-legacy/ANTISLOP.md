# Anti-slop : chez-guillaume legacy (23/12/2026)

## Mesure (impeccable 4.13.20, `--no-config`)
| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 30 | 14 | 7 |
| après | 27 | 14 | 4 |

## Changements
- Texte (16 réécritures) : « au cœur de Namur » remplacé par la place Saint-Aubain (FAQ) ; « Facile à trouver, difficile à oublier » retiré ; question rhétorique, deux-points de chute et « ambiance chaleureuse » réécrits ; « En savoir plus » devient « Voir la privatisation » ; « communiquez-la-nous » corrigé.
- UI : flèche décorative de `.link--arrow` remplacée par un soulignement.
- Qualité : interlignage des prix (`.moment .big`, précision passée à la ligne), texte sur fond rose foncé en `ink-2`, titres du bon cadeau en h2 (h1 → h3 sautait un niveau).
- DA : palette, polices, grille et concept inchangés. Aucun faux contenu trouvé.

## Signalements gardés
- `cream-palette` (7) : papier crème, palette protégée du DESIGN.md.
- `hard-offset-shadow` (8) : bouton « carton à presser », composant déclaré dans DESIGN.md.
- `nested-cards` (7) : présent sur chaque page, vraisemblablement le menu popover (top layer) dans la pilule de nav ; faux positif.
- `low-contrast` au survol (5) : survol réel des liens et boutons mesuré à 1440 (accueil, bon cadeau, agenda), aucun sous 4,5:1.
- Voix du client gardée : « On y rit, on y mange, on y vit. », « On va voir qui ? », « Le top du top des cadeaux », « On y retourne quand ? ».

## Faits
- Aucun corrigé.
- Hors rôle, à traiter : toutes les dates de `agenda` sont passées (dernière le 06/12/2026). La liste de l'accueil s'affiche vide et le billet « Prochains spectacles » montre des dates de novembre.
