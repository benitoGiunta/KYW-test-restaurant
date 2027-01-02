# ANTISLOP : atelier-terroirs · raw-skills (01/01/2027)

## Mesure Impeccable 4.13.20 (dist/atelier-terroirs/raw-skills/)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 16 | 9 | 7 | 8 |
| après | 6 | 5 | 1 | 2 |

## Changements
- UI : 4 kickers en capitales espacées au-dessus des h1 retirés (classe `.surtitre` supprimée) ; leur information passe dans le chapeau (accueil, carte). Marge haute du héros mobile ajustée.
- Qualité : teinte `--accent-fonce` #854a34 (même famille) pour le texte accent au survol et au cran actif (AA sur #e4d6c2) ; interlignage `.plat__nom` 1,25 → 1,3.
- Texte : « Envie de passer à table ? » et « Une table à l'Atelier ? » sans question ; « Trois façons de passer » → « Quand passer à l'Atelier » ; « Des produits qui ont un nom » → « Nos producteurs à la carte » ; « Les vitoulets vous attendent » → « Réserver pour les vitoulets » ; « Quand la porte est ouverte » → « Heures d'ouverture » ; CTA « L'esprit de l'Atelier » → « Le bar, le café et les salles » ; « des entrées aux desserts » → « avec les prix » ; chapeau 404 factuel ; titre et méta de l'Atelier ; mention « dernier relevé » (jargon interne) reformulée.
- Faux contenu : aucun trouvé. Faits : aucun modifié (`src/donnees.json` identique à `data/restaurants/atelier-terroirs/donnees.json`).

## Gardé
- `cream-palette` (5) : fond crème du logo, palette protégée (DESIGN.md).
- `hard-offset-shadow` (1) : `.rayon__planche`, chant de l'étagère de l'Atelier (composant du concept), pas une ombre décorative.
- Titres « Ce qui tourne en cuisine », « passée au moulin », « La mascotte est un moulin à poivre » : voix du concept moulin.
- « À partager (ou pas) » : intitulé de la carte du client.

## Contrôles
Build OK, `verifier-livraison.mjs` OK (R19) ; aucun débordement ni erreur JS à 390 → 800 → 390 → 1280 sur les 5 pages ; captures avant/après : le site reste reconnaissable. Pied KYW et `noindex` intacts.
Hypothèse : les images og n'ont pas été recomposées.
