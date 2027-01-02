# Anti-slop · sushi-world-namur-raw-skills (02/01/2027)

## Mesures Impeccable 4.13.20 (avant → après)
Total 26 → 21 · slop 10 → 5 · quality 16 → 16 · défauts distincts 11 → 6.

## Texte (9 réécritures)
- Accueil : « Nos spécialités » (ex « Du roll au yakitori »), « Des sushis roulés à la commande » + chapô (« jamais à l'avance » y reste, source donnees.json), « Réserver une table à Namur ».
- Maison : « Manger chez Sushi World à Namur ». Infos : titre d'appel sans question rhétorique, « Venir au restaurant ».
- Carte : h1 « La carte et les prix », chapô (reprend « 286 plats, 9 familles »), « Réserver votre table ».

## UI
- 6 surtitres retirés (accueil 2, carte 2, maison 1, infos 1) ; plus de capitales espacées (libellés presse en casse de phrase).
- Filtre de la carte : `outline: none` au focus retiré (contour de 3 px visible).
- Espaces insécables dans « 11 h 30 » / « 17 h » de l'accueil.

## Faux contenu et qualité
- « disponibilité à confirmer » (2 plats de fête) → « disponibilité à demander au restaurant » : `verifier-livraison.mjs` échouait dessus ; il passe.
- Noms corrigés (F2-1 de REVUE-2) : « végétarien », « crevette » (2), « Bœuf ». La carte source (donnees.json) porte les mêmes coquilles : seule l'orthographe change.

## Signalements gardés
- `hard-offset-shadow` (14) : signature déclarée au DESIGN.md (ombres dures de plein soleil).
- `cream-palette` (5) : crème émail de la palette, protégée.
- `low-contrast` 3,2:1 : « rue de la Monnaie » du h1, texte d'au moins 42 px (seuil AA 3:1), mesuré au navigateur : faux positif.
- `cramped-padding` svg du plan : fond du schéma, textes en retrait à la capture : faux positif.
- Gardés aussi : « Une affaire de famille », « L'assiette est vide » (concept), « Deux règles à table ».

## Contrôle
Rebuild, élagage, verifier-livraison OK ; 390, 800 et 1440 sans débordement ni erreur console ; palette, polices, mise en page inchangées.
