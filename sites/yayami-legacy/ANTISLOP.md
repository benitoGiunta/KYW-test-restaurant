# Anti-slop : yayami legacy (23/12/2026)

## Mesures (impeccable 4.13.20, `detect --json --no-config`)
- Avant : 0 signalement (total 0, slop 0, défauts distincts 0).
- Après : 0 / 0 / 0.
- Même résultat sur une copie de dist/ à chemins relatifs (la base `/yayami/legacy/` écartée comme cause possible).

## Changements (3 textes)
- Carte, intro des menus : « Plusieurs variétés réunies dans un même plateau, du nigiri au maki. » → « Des assortiments de sushi, maki, sashimi ou temaki, et le chirashi bowl. » (formule « de X au Y »).
- 404 : « La carte, elle, est bien là. » → « Retrouvez les plats et les prix sur la carte. » (chute rhétorique).
- Pied : titre de colonne « À table » → « Carte et commande » (titre vague pour une enseigne à emporter).
- UI : rien à changer (ni flèche, ni numérotation, ni boucle, ni rebond, ni faux contenu).

## Gardé (DA ou voix du client)
- Capitales des titres et boutons, chiffres héros (19,90 €, 30 €, 10 %) : signatures de DESIGN.md.
- « Faites votre choix » : texte repris du site du client (R-37).
- Grain de fond et dégradé des cadres photo `[data-slot]` : teintes de la palette, sans effet décoratif coloré.

## Vérifications
- Captures accueil et /carte/ à 1440 et 390 : mise en page inchangée, scrollWidth = largeur.
- `noindex`, pied KYW et mention « Maquette KYW » présents sur les 3 pages (grep).

## Faits
- Aucune correction. Prix minimum et maximum des intros de rayons revérifiés dans src/data/carte.json.
