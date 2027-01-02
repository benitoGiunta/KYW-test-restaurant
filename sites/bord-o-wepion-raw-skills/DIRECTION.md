# Bord'O (Wépion) · variante raw-skills · direction

Skill appliquée : `website-art-direction` (lecture du SKILL.md, workflow 1 à 6 ; l'étape 6 « stop for approval » est tranchée par l'agent, mode sans question).

## Cadre et limites de preuve
- Pages : accueil, carte (cuisine + boissons), maison (esprit du lieu), infos, 404.
- Public : Namurois et visiteurs de la vallée mosane, tables en terrasse au bord de l'eau, repas du midi, soirée, dimanche en continu.
- Faits : `data/restaurants/bord-o-wepion/donnees.json` seulement. Visuel : `photos/` (25 photos + logo), `site-actuel/` (captures Wix).
- Manques (omis sur le site) : date d'ouverture, avis, Instagram, presse dédiée, couverts, page Facebook propre (celle connue est l'ancienne enseigne).

## Audit
Observations
- Logo : « BORD ' O » en capitales géométriques fines, très espacées, « BRASSERIE » dessous en petit (`00-logo.png`).
- La vaisselle porte la marque : assiettes blanches à **double filet bordeaux** sur le marli et lettrage « BORD'O » incurvé sur le bord (`13-plats-service-assiettes-bordo.jpg`, `14-riz-crevettes.jpg`, `15-tartine-assiette.jpg`, `16-assiettes-service.jpg`).
- Porte vitrée gravée « BORD'O » (`10-entree-vitre-bordo.jpg`), architecture vitrée et terrasse sur le quai (`01-facade-terrasse.jpg`), vue Meuse et berges boisées (`03`, `04`, `12`).
- Salle claire : fauteuils crème, tables rondes, grand olivier en pot (`05`, `06`, `08`) ; ambiance soir brune (`09`).
- Site actuel : Wix lourd, hero générique, annonces en PDF image ; carte HTML avec prix (force).

Hypothèses de design
- Le nom joue sur « bord de l'eau » et « bordeaux » : la couleur du filet d'assiette porte déjà ce double sens, elle peut porter le site.
- Les photos de plats sont toutes vues du dessus ou de trois quarts sur cette assiette : un cadre rond cohérent avec l'objet les unifie.
- Les tables rondes (`08`) et l'assiette donnent une géométrie circulaire que peu de sites de la vallée utilisent.

## Trois directions (chacune sur un objet réel nommé)
1. **L'assiette au double filet** (objet : l'assiette de service à marli bordeaux, `13-plats-service-assiettes-bordo.jpg`). Le site se lit comme un service : chaque page est « dressée » dans un marli (cercle à double filet), le lettrage court sur le bord comme sur la vaisselle, les changements de section sont des arcs d'assiette. Palette porcelaine + bordeaux + vert de berge. Risque : cercles décoratifs gratuits ; parade : le cercle porte toujours un contenu (photo, plat, horaire, plan).
2. **La porte gravée** (objet : la vitre gravée « BORD'O », `10-entree-vitre-bordo.jpg`). Verre dépoli, lettrage en réserve, textes qui apparaissent « gravés » sur des photos floutées. Risque : lisibilité faible (texte sur verre), photo source moyenne (reflets, voiture), système pauvre (un seul effet).
3. **Le quai vitré** (objet : la façade-verrière et sa terrasse, `01-facade-terrasse.jpg`). Grille de montants de verrière, panneaux vitrés qui cadrent la Meuse. Risque : proche de tout restaurant « vue sur l'eau » (direction remplaçable), et la façade est la seule photo large du bâtiment.

Élimination : la direction 3 pourrait servir à n'importe quelle brasserie au bord de la Meuse (écartée au test « autre restaurant »).

## Comparaison (critères écrits)
| Critère | 1 Assiette | 2 Porte gravée | 3 Quai vitré |
|---|---|---|---|
| Singularité (propre à Bord'O) | forte : la vaisselle porte le nom | forte | faible |
| Faisabilité avec les photos | 4 photos d'assiettes nettes ≥ 1536 px | 1 photo moyenne | 1 photo large |
| Lisibilité de la carte | forte : carte en « services » sur fond porcelaine | faible (verre) | moyenne |
| Aptitude à un système de composants (R1) | marli, lettrage de bord, double filet, arc, pastille | 1 effet | grille |

**Choix : direction 1, « L'assiette au double filet ».** Concept en une phrase : *chez Bord'O, le nom est peint sur le bord de l'assiette ; le site se sert dans ce bord.*

Objet directeur : l'assiette de service à double filet bordeaux, fichier `photos/13-plats-service-assiettes-bordo.jpg` (visible en entier sur `14` et `16`).

Refero / Socle D : non téléchargés dans cette phase (budget de 40 réponses, mode sans navigateur) ; l'exécution s'appuie sur les principes écrits dans DESIGN.md. À reprendre en phase 2 si le budget le permet.
