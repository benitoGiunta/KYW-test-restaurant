# Anti-slop : avocat-buy awwwards (24/12/2026)

## Mesures Impeccable 4.13.20 (dist/avocat-buy/awwwards/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 4 | 0 | 4 | 3 |
| Après | 3 | 0 | 3 | 2 |

## Changements
- Texte : h1 de /cabinet/ « Un avocat, un dossier traité personnellement » (formule en balancier) remplacé par « Julien Buy traite personnellement votre dossier » (mots de la présentation du cabinet, donnees.json).
- Texte : /honoraires/, « Une heure maximum : examiner » remplacé par « Une heure au maximum pour examiner ».
- Qualité : interligne de la citation de l'accueil porté de 1,2 à 1,3.
- Mouvement : le trait d'encre de la règle de lecture bouclait sans fin ; il s'arrête désormais 5 s après chaque changement de ligne (src/motion/regle.ts, WCAG 2.2.2). La règle liée au défilement, au pointeur et au focus est inchangée.
- Faux contenu : aucun trouvé. Faits corrigés : aucun.

## Signalements gardés
- low-contrast « :hover 1.0:1 » (accueil, rendez-vous) : faux positif. Le remplissage jaune (background-image) couvre le fond sombre ; vérifié au navigateur, texte encre sur jaune.
- tiny-text « 4.8px » (accueil) : faux positif. Mesure au navigateur : aucun texte du site sous 13 px (seul le pied KYW partagé est à 12 px, paquet non modifié).

## Gardé volontairement
- « Les matières, ligne par ligne » et « Aucune ligne à cette adresse » (404) : concept déclaré « La ligne lue » (DESIGN.md).
- Citation « à l'écoute de vos besoins… » : voix du client, citée verbatim.
- Surlignage jaune des titres, talon à pointillés, palette, polices, mise en page : DA protégée.

## Contrôles
Build OK ; captures 1440 et 390 (accueil, cabinet) reconnaissables ; scrollWidth 390 sur accueil, cabinet, honoraires, rendez-vous ; doigt immobile après 7 s.
