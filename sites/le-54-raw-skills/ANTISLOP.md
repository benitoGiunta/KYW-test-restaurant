# ANTISLOP · le-54 · raw-skills (01/01/2027)

## Impeccable 4.13.20 (`detect --json --no-config dist/le-54/raw-skills/`)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 21 | 10 | 11 | 11 |
| après | 9 | 5 | 4 | 3 |

## Changements
- UI : 5 surtitres au-dessus des h1 retirés (accueil, carte, maison, infos, 404) ; faits repris plus bas et au pied de page.
- Texte (9) : « Ce que la saison met sur la table » → « Le menu du moment » ; lien → « Voir le menu en détail » ; « Une table vous attend au 54 » → « Réserver une table au 54 » ; « Goûter la saison chez les Collignon » → « Réserver chez les Collignon » ; « Les jours où la cuisine tourne » → « Jours et services » ; « Une allergie ? Dites-le en réservant » → « Allergies : à signaler à la réservation » ; 404 « Page introuvable » et son chapô ; « Véritable bœuf wagyu A5 (100 g) » → « 100 g » sous le nom du plat.
- Qualité : interlignage 1,3 (noms de services et de frise, citation) ; interlettrage 0,04em sur la marque d'en-tête et l'auteur de la citation.
- Faux contenu : aucun trouvé (avis, note et citations sourcés ; pas de formulaire).

## Signalements gardés
- `cream-palette` (5) : crème #f4efe6 de la palette du lieu (DESIGN.md).
- `low-contrast` #cc9933 sur #f4efe6 (3) : faux positif. Contrôle des couleurs calculées au repos à 1440 et 390 px : aucun texte sous 4,5:1.
- `cramped-padding` « cote » (1) : photo à fond perdu voulue sur la page La maison.
- Capitales espacées (nav, boutons, libellés) : déclarées au DESIGN.md (voix « affiche », reprise du logo).
- Flèches de lien en SVG ; voix du client (« à notre façon », « juste raidie ») ; halo sombre du titre d'accueil (lisibilité sur photo).

## À confirmer (non modifié)
- Carte : « garniture estivale » pour le cochon de lait, à la date de la repasse (janvier) ; à vérifier avec le restaurant.

## Contrôles
Build OK, `verifier-livraison.mjs` OK, 5 pages à 1440 et 390 px sans débordement ; planches relues. Palette, polices, mise en page et concept inchangés.
