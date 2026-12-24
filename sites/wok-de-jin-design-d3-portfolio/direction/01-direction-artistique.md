# Direction artistique : Wok de Jin (D3, skill `website-art-direction`)

## 1. Cadrage
- Site : maquette vitrine KYW pour Wok de Jin, buffet asiatique à volonté à Jambes (Namur). 5 pages : accueil, buffet et tarifs (la « carte »), la salle (esprit), réveillon du 31/12, infos pratiques.
- Public : familles, groupes, collègues de la région namuroise qui veulent savoir vite combien, quand, où, et comment réserver ; décision prise sur mobile (390 px) en majorité.
- Décision à prendre : la direction visuelle. Le « stop for approval » est remplacé par un choix motivé sur critères écrits (§5). Propriétaire de la décision : l'agent D3 (pas d'humain disponible).
- Contraintes : faits uniquement depuis `donnees.json` ; photos, captures du site actuel et dossier = matière visuelle. Astro statique, CSS vanilla, AA, reduced-motion, contenu visible sans JS.

## 2. Inventaire des preuves et limites
| Pièce | Ce qu'elle apporte | Limite |
|---|---|---|
| `photos/` (21 photos + logo) | La salle (12, 13, 14, 17), le buffet (04 à 09), les cuisiniers (02, 03), desserts (01, 19), réveillon (19 à 22), tablées (10, 11), salle de jeux (15), logo rond (16) | Pas de façade, pas d'enseigne extérieure, pas de carte imprimée ; 04, 05, 09 à 720 px seulement ; 10 et 11 montrent des visages |
| `site-actuel/` (captures + texte) | Palette existante (noir-bordeaux, corail, doré), idéogrammes décoratifs, modale réveillon | Ce sont des choix de l'agence précédente, pas des objets du lieu : benchmark, pas direction |
| `dossier.md` | Points faibles du site (tarifs cachés derrière onglets, modale) | Pas de source de faits |
Manque : façade, enseigne, menu imprimé, typographie de marque (hors logo calligraphié). Conséquence : la direction ne peut s'appuyer que sur l'intérieur de la salle et le logo.

## 3. Audit de l'existant
**Observations**
- Le site actuel est sombre (fond brun-noir), accent corail #ff5a65 environ et doré, grotesque grasse serrée, mot en couleur en 2e ligne du H1, pastilles arrondies, idéogrammes 福 味 火 家 en décor.
- Les tarifs sont dans des onglets : un seul prix visible par défaut.
- Dans la salle (13-salle-large.jpg) : un **mur noir mat percé de niches rectangulaires blanches éclairées**, disposées en escalier, et un **panneau blanc en relief** portant une inscription calligraphiée, encastré dans le même mur. Plafond noir à dalles et spots ronds. Piliers noirs à vitrage blanc.
- Chaises entièrement **housées de rouge**, tissu jacquard à pivoines ton sur ton, fermées dans le dos par un **bouton brandebourg** (14-table-dressee.jpg).
- Sur chaque table, un **chevalet blanc** « Instructions / Allergies » avec un **numéro de table en gras** (« 12 ») (14).
- Une **fresque sépia** d'une vieille ville chinoise couvre un mur (14).
- Les photos de nourriture sont saturées, chaudes, souvent sur plateaux noirs (08) ou bacs inox (04, 05, 07).

**Hypothèses de design**
- Le rouge des housses et le noir du mur sont les deux couleurs réelles du lieu ; le corail et le doré du site actuel n'y figurent pas.
- Les clients cherchent le prix : il doit être lisible sans interaction (pas d'onglets).
- Les idéogrammes décoratifs du site actuel relèvent du folklore générique : à ne pas reprendre.

## 4. Trois directions
### A. « Le mur aux niches » (objet : mur noir à niches blanches et panneau en relief, `13-salle-large.jpg`, aussi visible dans `10-tablee-fete-bonnets.jpg` et `11-tablee-fete-detail.jpg`)
- Concept : la page est le mur. Fond noir mat ; les photos sont posées **dans des niches** : rectangles nets, découpés dans le noir, bord intérieur blanc fin (l'embrasure éclairée), disposés en escalier comme sur le mur. Les titres de section occupent un **panneau blanc** encastré (bande claire, texte noir) comme l'inscription en relief.
- Système : noir mur, blanc niche, rouge housse en seul accent (actions). Grotesque large et grasse pour les panneaux, la même famille en largeur normale pour le texte. Pas d'arrondis (les niches sont à angles vifs).
- Public : lisible, contrasté, chaleureux grâce aux photos qui « s'allument » dans les niches.
- Risques : site sombre = possible effet « luxe générique » ; parade : l'escalier de niches et le panneau blanc, qui n'existent qu'ici. Les petites photos (720 px) doivent rester dans de petites niches.
- Implications : typo grasse large pour panneaux ; couleur à 3 valeurs ; espacement en marches (décalages verticaux) ; imagerie en niches de ratio fixe ; hiérarchie panneau blanc > niche > texte.

### B. « La housse à brandebourg » (objet : housses de chaise rouges à pivoines et bouton brandebourg, `14-table-dressee.jpg`, `12-salle-tables-rouges.jpg`)
- Concept : grands aplats rouges, motif de pivoines ton sur ton (substitut graphique), le nœud brandebourg comme signe de fermeture (bouton d'action).
- Système : rouge plein dominant, blanc, noir minoritaire ; typo grasse.
- Risques : le rouge plein écrase les photos de saumon, de homard et de housses (rouge sur rouge) ; fatigue visuelle sur 5 pages ; le nœud devient vite ornement.
- Implications : photos à détourer ou à cadrer sur fond clair, lourdeur.

### C. « Le chevalet n° 12 » (objet : chevalet de table blanc numéroté, `14-table-dressee.jpg`)
- Concept : chaque page est un chevalet de table : carte blanche, intitulés soulignés, gros numéro de table.
- Système : blanc, noir, gras ; rouge rare.
- Risques : objet de service présent dans beaucoup de buffets (peu singulier) ; son contenu (consignes, allergènes) n'est pas dans les données ; rendu clinique qui éteint la salle.

## 5. Comparaison et recommandation
Critères écrits : (1) singularité : l'objet n'existe que dans ce lieu ; (2) faisabilité avec les photos réelles (ratios, résolutions) ; (3) lisibilité de la carte et des prix ; (4) coût et risque.

| Critère | A Mur aux niches | B Housse | C Chevalet |
|---|---|---|---|
| Singularité | Forte : niches en escalier + panneau calligraphié propres à cette salle | Moyenne : housse rouge courante en restaurant chinois, le jacquard à pivoines la distingue un peu | Faible : chevalet numéroté commun |
| Faisabilité photo | Forte : les niches encadrent des photos de tailles diverses, le noir fait ressortir la nourriture saturée et rappelle les plateaux noirs (08) et le plafond | Faible : rouge sur rouge (06, 12, 14, 21) | Moyenne |
| Lisibilité des prix | Forte : panneau blanc / texte noir pour la grille tarifaire, contraste > 15:1 | Moyenne (blanc sur rouge ≈ 5 à 6:1) | Forte |
| Coût, risque | CSS simple (grilles, décalages) | Motif SVG, risque d'ornement | Simple, risque de fadeur |

**Recommandation (choix retenu)** : **A « Le mur aux niches »**, en lui empruntant le rouge des housses (B) comme unique accent d'action. C est rejeté. Observations et hypothèses ci-dessus restent séparées de ce choix.
Limites : sans façade ni enseigne, l'accès (page infos) n'a pas de photo : le substitut sera une composition de niches vides (graphique tiré de l'objet directeur).

## 6. Principes d'implémentation (repris en tête du DESIGN.md)
- Typographie : une seule famille grotesque à axe de largeur (Archivo) ; panneaux en largeur étendue et graisse 800 ; texte courant en largeur normale 400 ; aucun italique décoratif, aucun sur-titre en capitales espacées.
- Couleur : noir mur #121010, blanc niche #F6F3EE (blanc chaud d'éclairage, pas crème), rouge housse #B5121B (actions seulement, jamais en fond de section entière). Aucun doré, aucun corail.
- Espacement : rythme « en escalier » : les niches d'une même rangée sont décalées verticalement d'un pas (pas = 1 module de 8 px × 6) ; pas de padding uniforme de section : sections denses (tarifs) serrées, sections photo aérées.
- Imagerie : photo toujours dans une niche (rectangle à angles vifs, liseré intérieur blanc 1 px ou 2 px) ou à fond perdu pour le seul héros ; jamais de cadre arrondi, ombre portée ou carte.
- Hiérarchie : panneau blanc (titre de page / tarifs) > photo-niche > texte. Un seul panneau blanc par écran.
- Interdits : idéogrammes décoratifs, pastilles arrondies, compteurs, numéros « 01 · », rangées de 3 cartes.
