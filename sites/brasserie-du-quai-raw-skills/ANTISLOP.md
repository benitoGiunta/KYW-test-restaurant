# ANTISLOP · brasserie-du-quai-raw-skills (01/01/2027)

## Mesures (Impeccable 4.13.20, --no-config)
| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 21 | 13 | 9 |
| après | 12 | 10 | 4 |

## Changements
- Surtitres retirés : « Rue du Quai, Namur » (accueil, l'adresse passe dans le texte), « Banc d'écailler » (jours repris dans le texte), « La maison », « Casier vide » (404, plaque « Erreur 404 » sous les liens).
- Texte : 2 titres en question ou triade reformulés (carte, infos), 3 autres titres, 2 chapôs, 1 phrase sur les niches, méta maison raccourcie, deux-points ajouté à l'histoire retiré, point du h1 404.
- Capitales espacées : `.etagere__pour`, « Chercher un plat » et libellés du plan en casse de phrase ; interlettrage retiré de l'index de la carte.
- Qualité : interlignage 1,3 (boutons, index, logo, filtre, nom de la sélection) ; libellés du plan d'accès agrandis sous 861 px (environ 9 px avant, invisible au détecteur).
- Faux contenu : rien à retirer. Faits inchangés.

## Gardés
- `cream-palette` (5) : ivoire de la palette relevée (DESIGN.md).
- `repeating-stripes-gradient` (5) : fil du chêne, signature.
- `tight-leading` 1,10 (1) : citation Michelin en corps d'affiche (jusqu'à 64 px).
- `cramped-padding` (1) : faux positif, le plan SVG remplit la niche.
- Plaques `Etiquette` en capitales (dont sur les trois espaces) et nom du logo : signature déclarée. Ombre de planche au survol des boutons : matière déclarée.

## Contrôles
- Build OK ; 5 pages à 1440 et 390 : aucun débordement, y compris après 390 → 800 → 390 (carte et accueil revérifiés au dernier build).
- À confirmer : « Ouvert tous les jours, midi et soir » ne dit rien des fermetures des soirs de réveillon (donnees.json, horaires.note).
