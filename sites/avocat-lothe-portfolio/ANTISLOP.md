# Anti-slop · avocat-lothe portfolio (24/12/2026)

## Mesures Impeccable 4.13.20 (`detect --json --no-config dist/avocat-lothe/portfolio/`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 0 | 0 | 0 | 0 |
| Après | 0 | 0 | 0 | 0 |

## Changements (passe manuelle, texte seul)
- Rendez-vous : question rhétorique « À la recherche d'un avocat à Namur ? » (baseline du site client) remplacée par « Écrivez au cabinet pour demander un rendez-vous à Namur. »
- Pénal : phrase creuse « Le droit pénal est une matière éminemment sensible… » retirée.
- Famille : « avec passion » retiré. Civil : « à vos côtés » retiré.
- Circulation : énumération interrogative mise en affirmation (mêmes trois faits).
- Accueil : bouton « Comment ça fonctionne » devenu « Conditions et documents » (contenu réel de la page).
- UI : rien à changer (pas de capitales espacées, flèches, ombres, halos, rebonds ni boucles dans les pages).
- Faux contenu : aucun trouvé. Faits : aucun modifié.

## Gardé et pourquoi
- Chiffres 01 à 06 et marques « Me », « RDV », « BAJ », « € » : signature du panneau (DESIGN.md).
- Lignes au-dessus des titres (identité, adresse, « Pro deo ») : faits, composition de l'affiche, sans style de kicker.
- « au côté des personnes », « Je mets l'écoute au centre de ma pratique » : voix de l'avocat, liée à un fait ou à une explication.

## Contrôle
- Build OK, 14 pages ; aucune erreur JS ni débordement à 1440 et 390 (accueil, rendez-vous, droit pénal, aide juridique) ; palette, polices et mise en page inchangées.
- Grep déontologie : « expertises » (liste des prestations), « 21 % » (TVA publiée) et encodages d'URL seulement.
