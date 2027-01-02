# Li Micougni · variante raw-skills · direction (skill website-art-direction)

## Cadre
Restaurant-brasserie de Namur (Rue des Brasseurs 110), ouvert en 2026 : ardoises à partager, grillades au charbon de bois, cuisine locale de saison. Public : Namurois et visiteurs du centre historique qui cherchent où manger, quoi, combien, et comment réserver. Décision : direction visuelle d'un site vitrine de 4 pages (accueil, carte, la maison, infos) + 404. Faits : `donnees.json` seul. Matière visuelle : 17 photos, captures du site Webador, logo JPEG.

## Audit
Observations (captures `site-actuel/`, photos) :
- Site actuel : fond crème, bandes beige-or, titres serif, texte sans-serif ; sobre mais générique (constructeur), carte en PDF seulement.
- Logo (`17-logo.jpg`) : disque orange, lettrage manuscrit rouge-brun, dessin au trait d'un clocher, d'un coq et d'un pont à arches, cercle fin, trois traits horizontaux.
- Ce même logo est **gravé sur une ardoise de service** (`08-ardoise-logo.jpg`) : trait pierre claire sur schiste gris-vert, bords bruts.
- L'ardoise est aussi le support des planches à partager (`07-ardoise-partage.jpg`, qualité 5) : c'est le produit vedette de la carte (« Les ardoises à partager »).
- Salle (`03-salle.jpg`) : banquettes rouge brique, fauteuils bruns, parquet, lumière douce ; grill inox à flammes vives (`02-grill-charbon.jpg`).
- Aucune photo de façade ni de personne exploitable (polaroïds `16` : visages, qualité 3).

Hypothèses de design :
- Le trait gravé du logo (cercle, trois traits, arches) est assez simple pour devenir un système de composants sans recopier le logo.
- Le contraste schiste / pierre gravée donne un fond sombre lisible et une matière réelle (grain).
- L'orange du logo suffit comme accent unique ; le rouge brique de la salle comme encre sur fond clair.

## Trois directions
1. **L'ardoise gravée** — objet : l'ardoise de service gravée au logo (`08-ardoise-logo.jpg`, `07-ardoise-partage.jpg`). Fonds schiste à grain, titres « gravés » en pierre claire, cercle du logo ouvert en arc autour des titres et des photos, trois traits du logo en séparateur et en points de conduite des prix, arches du pont en bord de section. Carte : les ardoises à partager en vedette, gravées. Propre au lieu : l'ardoise porte le logo de la maison et sert la spécialité.
2. **La banquette brique** — objet : les banquettes rouges et le parquet de la salle (`03-salle.jpg`). Bandes rouge brique, coutures en pointillé, rythme de lattes de parquet. Risque : une salle de brasserie rouge vaut pour cent restaurants ; peu de composants distinctifs. Éliminée (pas assez singulière).
3. **Le grill à flammes** — objet : le grill inox au charbon de bois (`02-grill-charbon.jpg`). Inox brossé, grille de cuisson en trame, lueur orange. Risque : une seule photo forte, raconte les grillades mais pas les ardoises, les pâtes ni la salle ; ressemble à n'importe quel grill-house. Éliminée (hors du cœur de la carte, pas assez de matière photo).

## Choix : l'ardoise gravée
| Critère | Ardoise | Banquette | Grill |
|---|---|---|---|
| Singularité (objet du lieu, porte son logo) | forte | faible | moyenne |
| Faisabilité avec les photos | 07 et 08 de qualité 5/4, plats sur fond neutre | 03, 04, 05 | 02 seule |
| Lisibilité de la carte | texte pierre sur schiste = menu d'ardoise, gros corps | bonne | moyenne |
| Aptitude au système R1 | 4 composants (ardoise, arc, trois traits, arches) | 2 | 2 |

Concept en une phrase : **chez Li Micougni, on sert sur une ardoise gravée au coq de la maison ; le site est cette ardoise.**

Objet directeur : l'ardoise gravée au logo, fichier `data/restaurants/li-micougni/photos/08-ardoise-logo.jpg` (visible en entier en tête de la carte).

Refero et socle D (Refero, web-typography, Modern Web Guidance, Emil Kowalski) : non téléchargés dans cette phase (budget de 40 réponses) ; exécution guidée par les règles R1-R22 et les skills du harnais. Voir ETAT.md.
