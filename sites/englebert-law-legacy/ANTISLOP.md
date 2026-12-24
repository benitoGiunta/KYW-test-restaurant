# Anti-slop : englebert-law legacy (avocat-v1, 24/12/2026)

## Mesures Impeccable 4.13.20 (`detect --json --no-config dist/englebert-law/legacy/`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 0 | 0 | 0 | 0 |
| Après | 0 | 0 | 0 | 0 |

Passe manuelle : aucune capitale espacée, flèche, numérotation décorative, dégradé de texte, rebond ni boucle.

## Changements (4)
- Texte : « Cabinet d’avocat » devient « Cabinet d’avocats » (titre et ligne sous le h1 de l'accueil), comme la description, les mentions et `data/avocats/englebert-law/dossier.md`.
- Texte : « Découvrir le cabinet » devient « Lire la présentation du cabinet ».
- Texte : titre masqué des listes « Publications et dates » devient « Liste par date » (la page Actualité liste aussi des colloques et débats).
- Qualité : pied de page et bandeau numéro/adresse au téléphone passés de 16 à 17 px (déontologie § 8).

## Contrôle
Build 14 pages ; 13 routes à 1440 et 390 : aucun débordement, aucun bouton ni lien de navigation sous 44 px ; accueil et cabinet capturés, direction inchangée.
`noindex` présent sur toutes les pages. Occurrences « spécialisation » : reconnaissance par l'Ordre, déjà sourcée et validée en revue.

## Gardés
- Voix du cabinet (R-37) : « Impossible de défendre sans… » (triple), « Virtuel / Réel / Rationnel », « gaver les tuyaux ».
- Signatures de `DESIGN.md` : carte orange qui se pose une fois, trois traits du logo.
- Sous 17 px : légende d'image (14 px) et pied KYW (12 px, `packages/`, non modifiable ici).
- Aucun fait ajouté, retiré ou corrigé.

## Hors périmètre anti-slop (revue 2, F3)
Citation d'accueil sans auteur et balisée en h2 ; lien « avocats.be » vers l'accueil et non vers le code de déontologie.
