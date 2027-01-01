# Anti-slop · bos-taurus raw-skills

## Mesures (impeccable 4.13.20, detect --no-config sur dist/)
| | Total | Slop | Quality | Défauts distincts |
|---|---|---|---|---|
| Avant | 33 | 11 | 22 | 19 |
| Après | 23 | 5 | 18 | 9 |

## Texte (15 passages)
- Accueil : « au cœur de Namur » devient « à Namur » ; « Une table ce soir ? » devient « Réserver une table » ; la phrase sous le h1 nomme Namur.
- Carte : « Votre pièce vous attend » devient « Réserver une table » ; chapô et texte d'appel reformulés.
- Maison : « Maturée, puis saisie » devient « La maturation » ; « À votre tour de passer » devient « Réserver une table ».
- Infos : « Écrire, suivre » devient « Contact et réseaux ». 404 : « Erreur 404 » passe du surtitre au paragraphe.

## UI
- Surtitres au-dessus des titres retirés (accueil, carte, maison, infos, 404) ; « Sélection du chef » placé sous le titre (accueil, carte).
- Surtitres et titres de colonnes du pied en casse de phrase, sans capitales espacées.
- Contraste : cuivre clair sur ardoise 2,9:1, éclairci en #f9d2ad (même famille) sur les seuls fonds ardoise.
- Interligne des noms de plats de l'accueil : 1,05 à 1,3.
- Contrôle à 1440 et 390, cinq pages : aucun débordement, aucun texte < 24 px sous 4,5:1 (fonds unis).

## Fait corrigé
- « Les côtes à l'os et le ribeye Himmerland sont maturés 4 à 6 semaines » : la durée ne vaut que pour la côte Himmerland et le
  ribeye Himmerland (data/restaurants/bos-taurus/donnees.json, carte). Singulier rétabli.

## Signalements gardés
- cream-palette (5) : palette protégée (DESIGN.md, relevée sur les photos).
- cramped-padding (18) : faux positifs (sections pleine largeur à enveloppe interne, losanges et hexagones en clip-path ; vérifié en capture).

## Gardé volontairement
- Capitales des h1, du nom et des mots d'affiche, inscriptions inclinées avec ombre, mur de cubes, h1 « Le mur signé » et « Pas sur le mur » : concept.
- Descriptions de plats reprises de la carte du client (« Tendreté absolue ») : voix du client.
- Aucune flèche Unicode (SVG déjà en place), aucune boucle infinie, aucun faux contenu trouvé.
