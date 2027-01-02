# Anti-slop · brasserie-126 raw-skills (02/01/2027)

## Mesures Impeccable 4.13.20
| | total | slop | qualité | défauts distincts |
|---|---|---|---|---|
| avant | 25 | 15 | 10 | 16 |
| après | 19 | 10 | 9 | 10 |

## Changements
- UI : 5 surtitres retirés (« La cuisine ouverte », « Traverser le 126 », « La carte », « La maison », « Infos » ; la plaque 126 reste).
- UI : capitales espacées passées en casse de phrase (libellés, « quand » des spécialités, en-têtes du tableau, « illustratif »).
- UI : chiffres romains décoratifs I à V retirés de la liste des spécialités.
- Texte : « ci-contre » (faux sur mobile), chapeau de la cuisine, phrases « Les curieux peuvent regarder » et « Rien n’est caché » réécrites.
- Texte : CTA « Ce qui sort de la cuisine » et « Entrer dans la maison » → « Voir la carte », « Voir la maison » ; 404 « Revenir à l’accueil ».
- Qualité : « illustratif » 12 → 13 px en police de lecture ; interlignage des boutons et de « illustratif » porté à 1,3.
- Faux contenu : aucun ajout ni retrait ; carte illustrative déjà étiquetée.

## Gardés
- `cream-palette` (5) : palette protégée (pierre, DESIGN.md).
- `repeating-stripes-gradient` (5, CSS commun) : hachures de la terrasse dans la coupe en plan (signature Enfilade, doute → gardé).
- `cramped-padding` (9) : faux positifs (sections pleine largeur terminées par la corniche, photo à fond perdu dans l'imposte).
- Numéros 1 à 4 de la coupe : parcours réel de la rue à la terrasse, « numéros de pièce » au DESIGN.md.
- Surtitre « Brasserie française et méditerranéenne » de l'accueil : porte l'information sur le lieu.
- « cadre atypique » : voix du client (site-actuel/infos.json, R-37).
- Titres « Trouver la plaque », « Les heures de la maison », « Lire l’ardoise » : concept.
- Flèches : SVG `currentColor` déjà en place. Survols lumineux : signature R10.

## Contrôles
- Build OK ; `verifier-livraison.mjs` complet ; 4 pages à 1440 et 390 : aucun débordement, aucun texte < 13 px.
- Non refait : contrôle clavier et bascule 390 → 800 → 390 (aucune règle de grille modifiée hors liste des spécialités).
- Faits : aucun corrigé.
