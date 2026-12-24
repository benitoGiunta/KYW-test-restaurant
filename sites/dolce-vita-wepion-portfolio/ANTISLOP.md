# Anti-slop : dolce-vita-wepion, portfolio (23/12/2026)

## Mesures Impeccable 4.13.20 (dist/dolce-vita-wepion/portfolio/)
| | total | slop | quality | défauts distincts |
| --- | --- | --- | --- | --- |
| avant | 21 | 12 | 9 | 13 |
| après | 15 | 7 | 8 | 7 |

## Changements
- Texte (15) : histoire (4 paragraphes, méta, h2), 404 (texte, méta), réservation (chapô, bouton, lien plan, méta), carte, à emporter, légende de la levée.
- UI : surtitres retirés des 5 héros intérieurs ; libellés en casse de phrase (nav, boutons, surtitres, compte, étiquettes) ; flèche svg du héros retirée ; ombre dure au survol des fiches retirée.
- Marquee (signature) : gardé, mais piloté par le défilement, sans boucle autonome.
- Qualité : petits textes portés à 13 px (--t-xs, compte à rebours) ; interligne du manifeste 1,15 → 1,3.
- Faux contenu : aucun trouvé. Faits : aucun modifié (horaires et téléphone concordent avec donnees.json).

## Signalements gardés
- cream-palette (7) : palette protégée (DESIGN.md).
- cramped-padding (8 signalements, 6 distincts) : faux positif, sections pleine largeur dont le contenu est dans `.wrap` (marge --gutter) ; vérifié aux captures 1440 et 390.
- Gardés aussi : devise et phrases de la carte du client (voix), lettrine, curseur, rotation de 6° au survol, compteurs de rubrique à deux chiffres.

## Contrôles
Accueil et histoire à 1440 et 390 : aucun débordement horizontal ni erreur JS ; marquee immobile au repos.
À voir en révision (non traité) : sur histoire à 390 px, la légende de la photo « geste » est en partie masquée par l'image en parallaxe.
