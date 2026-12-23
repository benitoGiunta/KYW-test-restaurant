# Anti-slop : grains-de-folie, variante awwwards (23/12/2026)

## Mesures (Impeccable 4.13.20)
| | total | slop | distincts |
|---|---|---|---|
| avant | 12 | 5 | 4 |
| après | 11 | 5 | 3 |

## Changements
- Texte (13 passages) : chutes à deux-points, tournures creuses et redites (accueil, formules, histoire, devis, 404, atouts).
- UI : rails, menu, titres de pied et libellés du devis passés en casse de phrase.
- Mouvement : l'aiguille de la feuille de route ne boucle plus (48 s sans fin) ; une passe de 4,5 s jusqu'au cocktail, puis le pointeur seul.
- Qualité : en-tête ramené à 3rem (le filet de l'horloge barrait la marque et les liens) ; --t-xs de 12 à 13 px ; interligne des contacts 1,3.
- Faux contenu : aucun trouvé.

## Signalements gardés
- cream-palette (5) : fond lin « Nappe », palette protégée.
- low-contrast 1,2:1 (5) : faux positif, en-tête blanc en mix-blend-mode: difference (rendu foncé, vu en capture).
- cramped-padding (1) : section enchaînée avec padding-top 0 voulu, le rail horaire la sépare.
- Mention KYW du pied sous 13 px : packages/, hors périmètre.

## Faits
- Aucun fait modifié.
- Adresse (Namur / Ciney) et téléphone : contradiction connue, inchangée (donnees.json).
- À vérifier : les portraits d'identité non confirmée (`identiteConfirmee: false`) sont affichés au-dessus des noms sur /histoire/.

## À noter
- DESIGN.md (« la soirée recommence », 48 s) n'est plus à jour sur l'aiguille.
