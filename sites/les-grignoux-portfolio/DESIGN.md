# DESIGN, Les Grignoux (Brasserie Sauvenière), variante portfolio

Hypothèse de production : maquette sur la Brasserie Sauvenière (Liège), brasserie de l'ASBL cinéma Les Grignoux (dossier.md).

## Choix du gabarit (matrice, /5)

| Gabarit | Positionnement | Ambiance | Contenu dispo | Carte | Réservation | Signature | Total | Remarque |
|---|---|---|---|---|---|---|---|---|
| guinguette | 5 | 4 | 3 | 5 | 4 | 4 | 25 | brasserie à terrasse, carte longue, ton joyeux ; jamais utilisé |
| ardoise | 4 | 3 | 4 | 5 | 3 | 3 | 22 | carte d'abord, mais déjà trois restaurants et ambiance trop sobre |
| journee | 3 | 4 | 2 | 3 | 3 | 4 | 19 | 6 moments exigent des plats par moment : matière absente |
| collage | 3 | 4 | 2 | 3 | 3 | 4 | 19 | agenda inconnu ; nom en trois mots exigé (défaut connu) |
| forno, braise, nocturne, velours, comptoir, encre, maree, verger, cahier, affiche, quatre-mains | 1 à 3 | | | | | | <= 18 | spécialité (four, feu, bar de nuit, gastronomie, asiatique, mer, saison, duo) sans rapport |

Décision : **guinguette**. Raisons : carte longue réelle (35 lignes, prix), terrasse ombragée, ton populaire et culturel d'une brasserie de cinéma, pas de réservation donc pas de dépendance à un outil, objets au trait adaptés à frites, verre, bière, citron.

## Direction artistique

- Palette tirée du logo et de la salle : vert pomme du logo en aplat (jeton `--c-corail`, nom conservé car contrat du moteur) avec encre (texte sur vert, jamais blanc), anthracite de l'escalier (`--c-canard`), lin légèrement verdi, paille. Vert foncé `#3f6a12` pour le texte accent (>= 5:1 sur lin).
- Polices du gabarit inchangées (Zodiak, Satoshi). Favicon vert/encre.
- Photos : les deux seules photos de salle du dossier, déclinées en 8 recadrages carrés pour la table (5 Sauvenière, 3 Caféo légendés « Caféo »). Aucune photo de plat : voir limites.

## Sections

- Accueil : hero (« Un plat, un verre, un film »), la maison, la table (signature, 8 tirages + 3 objets saisissables), le menu (3 premières catégories de la carte réelle), formules (CinéMiam, suggestion du chef, en cartes inclinées à la place des avis), manifeste vert, horaires (bar + cuisine).
- Carte : 7 catégories réelles (carte du 13/05/2026), formules, bloc « pas de réservation ».
- La maison (histoire.astro) : texte factuel, valeurs, autres maisons du groupe (logos réels), galerie.
- Terrasse : terrasse ombragée, wifi, concerts, expositions, événements (faits du dossier).
- Cinéma (ex-emporter) : CinéMiam, suggestion du chef, Ciné P'tit Dej.
- Venir (ex-réservation) : horaires bar et cuisine, adresse, téléphone, e-mail, itinéraire par recherche d'adresse.

Retirées : avis (aucun affiché par le client), équipe (inconnue), privatisation du samedi (propre à un autre restaurant), carte longue d'exemple, formulaire de réservation, page à emporter.
Composants modifiés : horaires bar + cuisine (`cuisineTexte`, `Horaire.cuisine`), `planHref` (geo inconnu), `Maison` (autres établissements).

## Adéquation estimée : 72 %

1. Brasserie à terrasse, carte longue, bière maison, ton culturel et accessible : ce que le gabarit met en scène.
2. Carte, formules, horaires et faits issus du dossier, sans invention.
3. Palette et photos réelles qui reprennent le vert et l'anthracite de la salle.

Limites : aucune photo de plat ni de terrasse (la table est faite de recadrages de deux photos 1200 px, légèrement agrandis à 640 px) ; pas d'histoire, d'équipe ni d'avis ; géolocalisation inconnue ; horaires valables du 1er avril au 31 décembre seulement.
