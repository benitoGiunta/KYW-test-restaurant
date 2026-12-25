# Helius Avocats, variante portfolio : la ligne d'encre (gabarit avocats-d08)

## Choix du gabarit
Cabinet de deux avocats, droit public et immobilier, six matières rédigées, clientèle entreprises, administrations et particuliers. Pas de corpus de questions, pas de barème, pas d'horaires.

| Gabarit | Note /5 | Raison |
|---|---|---|
| d01, d15 | 1 | demandent des dizaines de questions publiées |
| d02, d09, d11, d13 | 2 | phrases de situation à la première personne ou deux publics : textes à inventer (d13 déjà très utilisé) |
| d03, d05 | 1 | barème ou carte des juridictions non publiés |
| d04, d06 | 2 | accroche à inventer, ou honoraires chiffrés |
| d07, d12 | 2 | ton particuliers, situations et pièces à fournir |
| d10 | 3 | six matières conviennent, mais les dessins sont à refaire |
| d14 | 2 | réponses à deux voies absentes |
| **d08** | **4** | six chapitres = six matières, texte du cabinet en réponse, portraits réels ; jamais encore utilisé |

Adéquation estimée : 80 %. Pour : six matières rédigées, deux portraits homogènes, registre sobre adapté au droit public. Limite : le gabarit part de questions ; les titres sont ici les noms des matières.

## Sections
- Accueil : nom du cabinet (h1) avec adresse, six chapitres matières, modes d'intervention, avocats, honoraires (méthode), contact.
- Matières (index + 6), Avocats, Honoraires, Rendez-vous, Contact (photo de la salle de réunion), Mentions, 404. 14 pages.
- Retirés du gabarit : questions et réponses, mémos, situations en accordéon, secrétariat, publications, juridictions, horaires, documents et étapes du premier rendez-vous.
- Ajoutés : index des matières, aide juridique (Me Ramaekers seule), formulaire préparant un e-mail avec mise en garde.

## Direction
Palette tirée du logo : ardoise #456782 (encre sur papier #335069, accent sur noir #9DBDD6), papier froid #F3F4F4, encre #1A1E23. Spectral 300 et Manrope (gabarit). Marque en deux mots comme le logo ; favicon : le « H » du logo. Photos en niveaux de gris.

## Mouvement
Signature du gabarit conservée (`src/motion/setup.ts`) : titre à cheval sur la ligne d'encre, ligne montant à chaque chapitre. Repos sans fin retiré (404).
Phase 2 : plus d'épinglage (révision 1 : une réponse liée au défilement restait coupée en plein mot à l'arrêt) : seule la montée de l'encre suit le défilement, la réponse s'écrit au temps à son entrée ; ouverture écrite en moins de 1,5 s sans masquer la devise ni « Prendre rendez-vous » ; chapitres de l'accueil à 70svh ; le sommaire arrive au début du chapitre, qui s'écrit en entier (focus sur son titre) ; position juste après navigation, retour arrière et `/avocats/#…` ; menu mobile fermé par Échap, clic à côté ou sortie du focus ; états du formulaire (survol, focus, invalide, message après préparation) ; volets qui s'ouvrent en hauteur et portraits qui reprennent leur couleur au survol du nom (coupés en mouvement réduit). Toute page s'ouvre sur le nom complet et l'adresse ; la ligne d'encre ne monte jamais plus haut que le titre sur écran bas.
