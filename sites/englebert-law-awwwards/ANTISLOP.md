# Anti-slop (avocat v1), 24/12/2026

## Mesure Impeccable 4.13.20 (`detect --no-config dist/englebert-law/awwwards/`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 11 | 0 | 11 | 4 |
| Après | 10 | 0 | 10 | 3 |

## Changements
- Texte : « Parlons-en. » devient « Contacter le cabinet. » ; « Des compétences de niche, choisies et peu nombreuses. » devient « Quelques compétences de niche. » (mots du site du cabinet) ; titre Honoraires « Le temps passé, détaillé. » devient « Au temps consacré. » (donnees.json, honoraires).
- Qualité : interligne de la citation 1,12 -> 1,3. Au survol des boutons, la couleur du texte change après 0,2 s, le temps que la bande orange le couvre (évite le texte encre sur fond encre pendant la montée).
- Faux contenu, faits : rien à retirer ni à corriger.

## Signalements gardés (faux positifs)
- `low-contrast` « :hover 1.0:1 » : le fond au survol est le dégradé orange porté à 100 %, que le détecteur ne voit pas (vérifié au navigateur).
- `low-contrast` « 3.1:1 » : au repos la bande orange ne fait que 6 px ; le texte clair est sur fond encre (vérifié au navigateur).

## Gardé (identité ou voix du client)
- « Il n'y a rien à lire sous ce trait. » (404, signature du concept), nom géant en capitales au pied, mots sur bande orange.
- « Virtuel, mais aussi réel et rationnel », la triade « Virtuel, réel, rationnel » et les textes des matières : repris du site du cabinet.

## Contrôles
Rebuild fait. Captures accueil, matières et honoraires à 1440, et à 390 (accueil, honoraires regardés) : DA inchangée, aucun h1/h2 débordant. Palette, polices, mise en page et concept non touchés. Rien commité.
