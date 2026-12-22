# Critique des directions · Entreprises générales · tour 1 (22/12/2026)

**Verdict global : A_REPRENDRE** · 1 OK (d01) · 14 A_REPRENDRE · 0 A_REMPLACER.

Historique : aucun tour précédent.

## Diversité (recalculée depuis `directions.json`)

- Règle 1 : sur les codes déclarés, aucune paire ne partage plus d'un code parmi P, T, S, M et verbe. Ce résultat tient à deux codes M sous-déclarés. d14 est codé `M0` mais empile des écrans en `sticky` et trace une ligne au défilement (`M2`) : il partagerait alors T5 et M2 avec d08. d15 est codé `M3` mais son article est « pin + glissement » (`M2`) : il partagerait T2 et M2 avec d01.
- Règle 2 : 12 valeurs de S, 6 claires (P1, P2), 4 sombres ou évolutives (P3, P4). Conforme.
- Règle 3 : V2 principal 6 fois, V5 5 fois. Conforme. Règle 4 : chaque segment a au moins 2 directions, 3 gammes. Conforme.
- Règle 5, planche des 15 étalons à 320 px : d01/d02 (dwell, même fond olive) et d05/d09 (schaerholzbau, même dessin isométrique sur sable) se confondent. D'après les heros décrits, d01 et d02 restent distincts (terre sombre contre aube claire). d05 et d09 restent proches : maison au trait sur aplat clair chaud.
- Hors règles : d03 et d04 ont le même aperçu photo flottant au survol ; d04, d07 et d15 reposent sur la même transition à élément partagé (View Transitions) ; d05 et d09 sur la même illustration isométrique.

## Verdicts

| Id | Verdict | Preuve principale |
| --- | --- | --- |
| d01-coupe-de-mur | OK | Objet propre au métier, photos et services du client suffisent |
| d02-questions-franches | A_REPRENDRE | Copie de dwell et loamhouse ; texte illisible sur deux fonds |
| d03-nom-du-patron | A_REPRENDRE | Composition de Désourdy ; signature sans référence |
| d04-registre-des-chantiers | A_REPRENDRE | Colonnes vides et 12 lignes de chantiers inventées |
| d05-parcelle-aux-cles | A_REPRENDRE | Composition de schaerholzbau reprise telle quelle |
| d06-projet-en-quatre-questions | A_REPRENDRE | La fiche annonce la TVA sans demander l'âge du bâtiment |
| d07-pierre-du-pays | A_REPRENDRE | Pas de gros plans de matière chez le client ; luxe sombre générique |
| d08-piece-par-piece | A_REPRENDRE | Maison composite ; pièces clés en 309 x 550 |
| d09-agrandir-a-la-main | A_REPRENDRE | 3 volumes sur 4 ne sont pas des services du client |
| d10-deux-etats | A_REPRENDRE | `paires_avant_apres: null` |
| d11-carnet-de-chantier | A_REPRENDRE | Notes techniques et dates inventées sur de vraies photos |
| d12-maison-thermique | A_REPRENDRE | Châssis et chauffage hors services ; lueur floue contraire à l'étalon |
| d13-appareil-de-briques | A_REPRENDRE | L'étalon ne montre aucun appareil ni mosaïque |
| d14-regles-de-chantier | A_REPRENDRE | 2 règles sur 7 inventées au nom du patron ; code M faux |
| d15-maison-par-maison | A_REPRENDRE | « N° 03 · Malonne » : commune non prouvée ; code M faux |

### d01 · OK
Étalon 7,8, recette réaliste (calques SVG et scrub), aucun modèle générique ne part d'une coupe de permis. Réserves à porter à la construction : (a) la palette ne définit pas d'encre claire pour l'ouverture sombre (`#17130F` sur `#1B1612` : 1,03:1) ; (b) « objet au centre, titre à gauche, texte à droite » est la composition exacte de `dwell/molette-4.png` : caler la coupe à gauche sur toute la hauteur, avec des cotes à droite comme sur un plan.

### d02 · A_REPRENDRE
- Copie : une phrase serif seule sur aplat sombre qui s'allume mot à mot est `dwell/molette-2.png` à l'identique ; la carte de hero (trois questions, champ libre, trois actions) est celle de `residences-loamhouse/desktop-haut.png`.
- Lisibilité : encre `#1A1C18` sur le soir `#23271F` = 1,13:1 ; mot éteint `#9AA096` sur la mousse `#9DB07A` = 1,14:1.
- Champ libre sans serveur : interface morte. Sept écrans de 140vh avant la première réalisation.

### d03 · A_REPRENDRE
- Copie : nom bord à bord puis bande photo, c'est `constructiondesourdy/desktop-haut.png` ; passer le fond en ardoise ne change pas la composition.
- La signature (aperçu flottant qui s'incline au curseur) ne vient d'aucune des trois références, n'est pas couverte par l'étalon, est un effet par défaut des portfolios et disparaît à 390 px alors que le parcours est l'appel (V3).

### d04 · A_REPRENDRE
- Le registre vit de commune, année et m², tous `null` chez le client : 7 lignes de tirets. Le cahier complète avec « jusqu'à 12 lignes d'exemple » (chantiers fictifs attribués à une entreprise réelle) et la capture annonce « 24 chantiers ».
- L'étalon (`zzdp/desktop-frame-1.png`) montre de grandes fiches photo, pas un tableau, et porte une modale de cookies.

### d05 · A_REPRENDRE
- Aplat sable, trait blanc qui serpente, pastilles, bâtiments isométriques avec personnages, texte alterné : c'est `schaerholzbau/desktop-frame-2.png`. Seul le sujet change (scierie contre chantier).
- Sept illustrations isométriques animées à la main au niveau de l'étalon : poste de travail non couvert par les trois lignes de recette.

### d06 · A_REPRENDRE
- Les quatre questions sont type, commune, surface, échéance ; la TVA 6 % ou 21 % dépend de l'âge du logement, jamais demandé. La capture écrit « TVA selon l'âge du bâtiment » : l'outil ne conclut rien. « Permis probable ou non » sans règle décrite est un avis juridique.
- Blanc, accent vert, cartes à 14px, une seule famille : risque de formulaire SaaS générique. L'étalon cover repose sur une carte sombre forte et un serif.

### d07 · A_REPRENDRE
- La signature demande de très gros plans de pierre, brique et chêne en plein écran : les 64 photos du client sont des vues de chantier ; un `scale 1.6` sur une façade n'est qu'un zoom, et le repli « images d'exemple » ferait porter la signature par des images qui ne sont pas les siennes.
- Fond nuit, serif léger, mot très espacé, Ken Burns : le « premium » par défaut d'un modèle. L'étalon `belgradearbor/desktop-frame-5.png` est un écran partagé avec panneau vert, pas une liste posée sur la photo.

### d08 · A_REPRENDRE
- Sept pièces de maisons différentes présentées comme une seule maison traversée ; aucune entrée chez le client.
- Séjour, cuisine, combles : `renovation-02/04/05` en 309 x 550, `sanitaire-01/03` aussi : floues en 4:5 sur une piste à 60vw.
- « Sept métiers » alors que les données listent 6 services. L'étalon `zzdp/desktop-frame-3.png` est une bande de valeurs, pas un travelling dans des pièces.

### d09 · A_REPRENDRE
- Véranda, lucarne et surélévation ne figurent dans aucun `services[].inclus` ; le client fait annexes, garages, carport, terrasses. Le geste signature vendrait des travaux qu'il ne propose pas, avec « délai et prix au m² » inventés.
- Même étalon et même langage graphique que d05. Papier crème et Bricolage Grotesque : couple fréquent d'IA ; Bricolage n'est pas un `T8` (display excentrique) convaincant.

### d10 · A_REPRENDRE
- `paires_avant_apres` est `null`. Le seul couple plausible (`transformation-01` / `03`) n'a pas le même cadrage ; la ligne de partage et les repères « à la même place » exigent des images superposables. « 3 à 5 paires à confirmer » reviendrait à fabriquer des avant/après.

### d11 · A_REPRENDRE
- Les exemples « S. 14 », « baie de 3 m, linteau acier », « parement brique récupéré » sont des faits techniques inventés sur des photos réelles. Sur un carnet de chantier, ils se lisent comme des preuves.
- Quadrillage, ruban adhésif, photos penchées, police manuscrite, cercle rouge : l'esthétique « carnet » la plus attendue.

### d12 · A_REPRENDRE
- Cinq postes dont châssis et chauffage, absents des services (toiture plate, isolation, bardage, sols). Étiquette F vers D et gains entièrement inventés.
- La recette (dégradés radiaux sur canvas, fond rouge sombre, lueur qui respire) produit le halo flou que l'étalon interdit : `palaraiffeisen/desktop-frame-4.png` est un tracé net sur fond blanc. C'est aussi l'image thermographique attendue du sujet.

### d13 · A_REPRENDRE
- Étalon inadapté : `constructiondesourdy/desktop-frame-3.png` montre des vignettes flottant librement autour d'un signe, à l'opposé d'un appareil à joints réguliers. Le 7,8 ne mesure pas la signature.
- Six briques 2:1 par rang donnent des vignettes d'environ 230 x 115 px, texte compris : mosaïque de timbres. Recadrage 2:1 des portraits non traité.

### d14 · A_REPRENDRE
- Le client a 5 engagements ; les « 2 règles d'exemple » seraient publiées, numérotées et signées du numéro du patron, comme ses règles à lui.
- `M0` annoncé, « aucune animation », mais écrans `sticky` qui se recouvrent et trait tracé : voir Diversité. `derckx/desktop-frame-4.png` (cartes en rangée sur noir) ne couvre que la numérotation.

### d15 · A_REPRENDRE
- La capture attribue à la maison à baie cintrée la commune de Malonne (le siège, pas le chantier) ; commune, saison, surface, durée, architecte sont `null` : la « fiche et crédits » sera vide et les articles entièrement illustratifs.
- Code `M3` alors que la section signature est un pin scrubbé : voir Diversité. Chaux, noyer, vert-de-gris et serif contrasté : éditorial crème très attendu.

## Reprises, par ordre de priorité

| # | Id | Quoi changer | Pourquoi |
| --- | --- | --- | --- |
| 1 | d10 | Remplacer avant/après superposé par « pendant / livré » : diptyques côte à côte sans ligne de partage, sur les couples réels (`neuf-04`/`neuf-01`, `garage-piscine-06`/`08`, `transformation-01`/`03`) | Paires inexistantes |
| 2 | d09 | Volumes = annexe, garage, carport, terrasse ; retirer prix et délais ; dessin propre (axonométrie à plat, couleur pleine) distinct de d05 | Services inventés |
| 3 | d12 | Postes = toiture, murs et bardage, sols, combles ; tracé net au lieu du halo ; retirer gains et lettres PEB ou les isoler en exemple explicite ; revoir la palette | Services absents, étalon contredit |
| 4 | d14 | 5 règles tirées des 5 engagements ; soit M vraiment statique (ni sticky ni trait), soit changer T pour que M2 passe la règle 1 | Invention, code faux |
| 5 | d04 | Aucune ligne fictive ni compteur ; colonnes réellement remplissables (type, travaux, phase visible, photos) ; aperçu au survol réservé à d04 | Fabrication, registre vide |
| 6 | d11 | Numérotation « Pl. 01 » sans date ; notes limitées à ce qu'on voit ; abandonner au moins le ruban et les photos penchées au profit d'une planche annotée | Faits inventés, cliché |
| 7 | d02 | Changer de mécanique d'apparition ou de composition (questions en colonne fixe, réponses qui défilent) ; supprimer le champ libre ; définir les encres par fond ; une réalisation avant la 3e question | Copie, contraste 1,1:1 |
| 8 | d05 | Sortir de l'isométrie serpentine : par exemple planning de chantier en barres sur semaines, ou photos réelles du gros œuvre le long du cordeau | Copie de schaerholzbau |
| 9 | d15 | Retirer la commune des couvertures, masquer les crédits vides, article court fondé sur les photos ; recoder M et changer T, ou retirer le pin | Fait non prouvé, règle 1 |
| 10 | d08 | Présenter des « pièces de plusieurs chantiers » ; 4 ou 5 pièces avec photos nettes (salle de bain sous toiture, baie, terrasse, abords) ; 6 services | Maison fictive, basse définition |
| 11 | d07 | Signature fondée sur des photos réelles (détail `annexe-08`, pierre bleue, brique) en cadre, sans plein écran macro ; abandonner le mot espacé | Matière indisponible, générique |
| 12 | d03 | Faire du cartouche et du numéro la signature (composition différente de Désourdy), supprimer l'aperçu flottant | Copie, signature faible |
| 13 | d06 | Remplacer « échéance » par « âge du logement » (ou ajouter la question), ne rien conclure sur le permis, donner une identité à la fiche (devis-formulaire imprimé) | Logique fausse, générique |
| 14 | d13 | Étalon = `palaraiffeisen/desktop-frame-6.png` (7,55) ; 4 briques par rang au plus, règle de recadrage | Étalon hors sujet |

Au tour suivant, recalculer la règle 1 après tout changement de T ou de M (reprises 4 et 9).
