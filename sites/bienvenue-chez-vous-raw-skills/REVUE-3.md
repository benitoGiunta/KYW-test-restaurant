# Revue raw-skills · Bienvenue chez vous · passe 3

Verdict : A_CORRIGER (F0 : 0 · F1 : 0 · F2 : 1 · F3 : 10)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la maison est une enseigne en fer forgé ; logo, photos, formules et dates pendent à une potence.

Scores /10 :
- Design 7,5 : les chaînettes tiennent à la barre et le pictogramme a disparu ; restent la plaque 404 sur la volute et la carte de visite rognée sur tablette.
- Usabilité 7,5 : 0 débordement sur 25 cas (5 pages x 360, 390, 768, 1024, 1440) ; en-tête mobile translucide non retraité.
- Créativité 7 : l'enseigne structure toutes les pages, 404 comprise.
- Contenu 7,5 : les deux fréquences fausses sont retirées ; une date fausse reste dans la description de Maison.
- Technique 9 : 0 erreur console, 0 réponse >= 400, 0 violation axe (25 cas), 105 liens et ancres internes sans mort, CLS 0 (QA).

Mesures : QA-revue3.md et ses trois planches, plus un script ciblé (5 pages x 5 largeurs, Maison et Infos comprises) sur le `dist/` servi sur un port propre. La violation de contraste et la cible de 128x20 de la « 404 » du QA viennent de la réponse brute du serveur : `404.html` a 0 violation.

## Vérification des corrections de REVISION-2.md

| Finding | État | Preuve |
|---|---|---|
| N1 pictogramme sur la photo de Maison | corrigé | absent à 360, 390, 768, 900x800, 1024x700, 1024x900, 1280x650, 1440x900 (effet de rognage : voir N8) |
| N2 « voyage du jour » | corrigé | accueil : « Le chef signe « Les Saveurs du Mois ». » ; aucune occurrence de « du jour » dans le texte du dist |
| N3 « voyage de ce mois-ci » | corrigé | carte : « Le voyage d’octobre » |
| N4 chaînettes détachées | corrigé | captures : chaînettes au contact de la barre sur accueil, formules de la carte, frise de Maison, accès d'Infos et 404, à 390 et 1440 ; potence des formules présente sur téléphone (reste un détail sur la 404, voir R15) |

## Findings

### F0 bloquant
Aucun.

### F1 majeur
Aucun.

### F2 mineur
**N7. La description de Maison affirme un fait faux** (`src/pages/maison.astro:18`, `<meta name="description">`).
- Extrait : « Depuis 2002, Cédric Delsaut tient seul Bienvenue chez vous : […] à l’étage d’une maison de maître de la rue Pépin à Namur. »
- Le restaurant est rue Pépin depuis 2020 (d'abord Bruxelles, puis Salzinnes), comme le dit la frise de la même page ; le dossier n'établit pas non plus que le chef travaille seul depuis 2002.
- Correction : « Cédric Delsaut tient seul Bienvenue chez vous : cuisine, salle et cave, à l’étage d’une maison de maître de la rue Pépin à Namur. »

### F3 finition
- **N8.** Maison sur tablette : la carte de visite est rognée sur les côtés (« fine cuisine et » coupé à 768x1024, dernière lettre à 900x800) ; le recadrage de N1 (1440x1575) accentue un peu ce rognage (`src/styles/site.css:204-206`). Ajuster `object-position` ou la hauteur entre 768 et 1024 px.
- **R15** (partiel). 404 à 1440 : la plaque dépasse la potence et couvre le bas de la volute ; la chaînette droite dépasse de quelques pixels au-dessus de la barre.
- **R11** (non retraité). Horaires et Box à 109 € « à confirmer » au dossier, affichés comme certains.
- **R12** (non retraité). « Bœuf Angus séché ; ou saumon écossais… » ; apostrophes droites (« L'œuf », « L'Accord », « n'est ») mêlées aux typographiques.
- **R13** (non retraité). « cuisine, salle et cave » répété ; adresse deux fois de suite en tête d'Infos.
- **R14** (non retraité). Pastilles sociales d'Infos entre des filets verticaux détachés.
- **R16** (non retraité). En-tête mobile sur deux rangées, translucide : le texte se lit dessous.
- **R17** (non retraité). Accueil : « Formule midi 49 € » ne dit pas « 3 escales ».
- **N5** (non retraité, non remesuré). Paysage mobile 844x390 : « Réserver au téléphone » sous le pli.
- **N6** (non retraité). Pied de page : « fine cuisine et créativité » sous un logo qui le contient déjà.

## Ce qui est bien
1. L'accrochage des plaques à la barre rend enfin lisible l'idée d'enseigne, au téléphone comme au bureau.
2. La carte est complète (formules, accords, traiteur), sans débordement à aucune largeur.
3. Base saine : noindex et mention KYW sur les 5 pages, JSON-LD avec adresse et horaires, aucun lien mort.
