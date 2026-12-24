# Anti-slop (avocat v1) : avocats-svs, awwwards (24/12/2026)

## Mesures (Impeccable 4.13.20, dist/avocats-svs/awwwards/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 7 | 0 | 7 | 1 |
| Après | 7 | 0 | 7 | 1 |

## Texte (6 réécritures)
- Accueil : « Partez de votre question : le trait mène… » devient « Suivez le trait d’une matière jusqu’à l’avocat qui la pratique. »
- Accueil et Matières : question rhétorique « Une autre question ? » devient « Pour une autre question… ».
- Cabinet, H1 : « Trois avocats, une adresse. » (formule) devient « Trois avocats à Namur. »
- Rendez-vous, Honoraires : chute « Demandez-le. » retirée ; « Vérifiez aussi » devient « Vérifiez ».

## UI et qualité
- Boucle infinie (reflet du grand trait, encre du fil actif) : un seul passage (environ 4,5 s sans geste), puis immobile ;
  il reprend après un geste suivi de 1,8 s de calme, et au tracé du plan (`motion/trait.ts`, WCAG 2.2.2).
  Remplace le « parcourt lentement » continu de DESIGN.md § Mouvement ; le concept et le dessin sont inchangés.
- Contrôle : bureau 1440 et mobile 390 (accueil, plan, cabinet, rendez-vous) sans débordement ni erreur JS.
- Faux contenu : aucun trouvé. Grep déontologique : seul « Spécialiste » (titre de l’annuaire AVOCATS.BE) est à retenir.

## Gardés
- `cramped-padding` `.relier__m` (7 fois, un seul défaut) : filet de séparation de 1 px d’une liste, faux positif connu.
- H1 « Quel avocat pour votre question ? » : question qui porte le concept.
- « pas un avis sur votre situation » (Matières) : mise en garde utile, pas une formule « pas X mais Y ».
- « Pour tout renseignement ou suivi de dossier… » : texte du cabinet.
- Palette, polices, mise en page, traits et soulignements framboise : DA protégée. Aucun fait modifié.
