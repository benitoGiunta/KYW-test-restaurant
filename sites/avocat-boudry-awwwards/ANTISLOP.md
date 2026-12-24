# Anti-slop, Jean Boudry Avocats, variante awwwards (24/12/2026)

## Mesures Impeccable 4.13.20
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 4 | 0 | 4 | 1 |
| Après | 4 | 0 | 4 | 1 |

## Texte
- Accueil : « Votre dossier reste le vôtre. » (slogan) devient « Vous suivez votre dossier » (accueil.txt du cabinet).
- Le cabinet : « Une relation directe, une stratégie sur mesure. » devient « Une relation directe avec votre avocat » (accueil.txt).
- Bloc d'appel : « Parlons de votre situation. » devient « La première session de conseil » ; chute à deux-points réécrite en phrases.
- Rendez-vous et 404 : chutes à deux-points retirées.
- Mentions : « Cette maquette n'envoie ni n'enregistre rien » (étiquette hors pied) devient « Le formulaire n'enregistre rien. Il ouvre votre logiciel de messagerie. »
- Matières, familles recomposées : tautologie remplacée par les points cités dans familial-divorce-garde-d-enfants.txt.

## UI, faux contenu, qualité
Rien à changer : aucune capitale espacée, flèche, eyebrow, boucle ou fausse section trouvés.

## Gardé
- 4 `low-contrast` « :hover » (un seul défaut, bouton `.btn`) : faux positif, le fond orange est un dégradé ignoré par le détecteur ; au navigateur, blanc sur orange.
- Bornes, limites tracées, « Bouge, au 56. », « Hors des limites. » : signatures. Palette, polices et mise en page inchangées.

## À confirmer avec le cabinet (non modifié)
- Honoraires : le maximum cumulé publié (4.050 € à 30.000 €) ne concorde pas avec les pourcentages par tranche (voir REVUE-3.md).

## Contrôle
Rebuild OK ; 7 pages à 1440 et 390 : 0 erreur JS, 0 débordement ; accueil et Le cabinet vus sur planche. Grep déontologie : mêmes occurrences légitimes qu'en revue 3.
