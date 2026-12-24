# Direction artistique : Épices & Nous (variante D3)

Méthode : skill `website-art-direction` (cadrage, preuves, audit, 3 directions, comparaison). L'étape « stop for approval » est remplacée par un choix motivé sur des critères écrits (singularité, faisabilité avec les photos, lisibilité de la carte). Condition éliminatoire ajoutée : chaque direction repose sur un objet réel nommé du lieu, avec sa photo ; une direction qui pourrait servir à un autre restaurant est éliminée.

## 1. Cadrage

- Site : vitrine de 4 pages (accueil, carte, la maison, venir et réserver) pour un restaurant de couple à Erpent (Namur), ouvert depuis 1999.
- Public : clientèle locale et namuroise qui cherche la carte, le prix du menu, les horaires et le moyen de réserver ; visiteurs qui préparent un repas d'occasion.
- Décision : quelle direction visuelle guide la typographie, la couleur, l'imagerie et la composition.
- Contraintes : Astro statique, photos existantes seulement (pas de banque d'images), contraste AA, 390 et 1440 px, contenu visible sans JS.

## 2. Preuves et limites

| Preuve | Ce qu'elle montre |
|---|---|
| `photos/13-facade.jpg` | Maison basse en brique grise, oculus rond, porte blanche à lames. Devant : un **totem-enseigne brun** (acier peint), logo en tête, « Restaurant » en capitale géométrique, et une **colonne de disques orange** (pastilles du logo) qui descend le long du mât. |
| `photos/25-logo-carre.png`, `27-logo-blanc-fond-brun.png` | Logotype minuscule géométrique, « i » de « épices » remplacé par un trait vertical, « & nous » en orange. Deux **pastilles** : un cercle brun avec un point orange en haut, un cercle avec sept points (une étoile d'épices). Brun relevé : `#5c5548`. Orange relevé : `#f79c31`. |
| `photos/12-salle-verriere.jpg`, `05-salle-avant.jpg`, `04-table-verres.jpg` | Verrière : murs chocolat, puits de lumière, nappes gris lin, lampe cône blanche, tableau. Salle avant : bar plaqué bois, mêmes nappes grises. Tables sombres, verres sans pied. |
| `photos/11`, `20` (ardoise), `10`, `21` (inox), plats 01 à 23 | Plats sur porcelaine blanche ou ardoise noire, cuisine en inox, lumière chaude, faible profondeur de champ. |
| `site-actuel/desktop-haut.png` | Fond brun taupe, façade détourée, serif italique orange, bouton orange « Réserver une table », photos en polaroïd à cadre blanc. |

Limites : une seule photo de façade, deux de salle, aucune de la terrasse ni de l'équipe. Pas de carte imprimée photographiée, pas de vaisselle en gros plan hors assiettes. Aucun portrait du couple. Les faits viennent de `donnees.json` seulement.

## 3. Audit de l'existant

Observations :
- Le brun taupe du logo couvre le haut de page ; le texte d'accueil est en serif italique centrée, orange et blanc.
- La façade détourée flotte sur le brun, coupée net, sans sol ni ciel.
- Les photos de plats sont posées en polaroïds inclinés à cadre blanc.
- Le bouton orange en pilule est le seul appel à l'action visible.
- La carte et les horaires sont en texte HTML, lisibles mais sans hiérarchie forte.

Hypothèses de design :
- L'italique serif et les polaroïds tirent le site vers un « restaurant chic » générique ; rien de cela n'existe sur place.
- Le vrai signe du lieu est géométrique (logo, totem, oculus de la façade) : des cercles et des traits verticaux, pas des arabesques.
- Le brun du logo est fort quand il est en aplat franc (le totem), terne quand il sert de fond à du texte fin.
- Les photos de plats sont bonnes mais de cadrage vertical (2:3) : elles conviennent à des colonnes, pas à des bandeaux plein écran.

## 4. Trois directions

### A. « Le totem de la chaussée de Marche »
- **Objet directeur** : le totem-enseigne brun devant la maison, avec sa colonne de pastilles orange (`photos/13-facade.jpg`), et les deux pastilles du logo (`photos/25-logo-carre.png`).
- Concept : on reconnaît la maison depuis la route grâce à un mât brun vertical. Le site se lit de la même façon : une colonne brune pleine hauteur porte le nom et la navigation, les contenus se rangent à côté, sur le gris clair de la brique.
- Système : brun `#5c5548` en aplat franc (colonne, bandes) ; gris brique clair en fond ; orange `#f79c31` réservé aux pastilles et au bouton de réservation (déjà présent sur le site actuel) ; titres minuscules en géométrique (comme le logotype et le « Restaurant » du totem) ; corps en sans humaniste. Le seul motif est la pastille, et elle porte une information : dans les horaires, un cercle par service, plein s'il y a service.
- Public : immédiatement reconnaissable par ceux qui passent devant ; sobre et lisible pour la carte.
- Risques : brun terne en grande surface s'il porte du texte fin ; orange illisible en texte sur clair (1,8:1), donc jamais en texte sur clair.

### B. « L'ardoise et l'inox de la passe »
- Objet : les ardoises noires des plats de viande (`photos/11-plat-biche-carottes.jpg`, `20-plat-viande-ardoise.jpg`) et la passe en inox (`photos/21-cuisine-pass.jpg`, `10-cuisine-girolles-poele.jpg`).
- Concept : la cuisine de Denis en matière : noir mat, acier brossé, couleurs des purées en touches.
- Système : fond noir ardoise, gris acier, accents carotte et safran ; typo condensée.
- Risques : fond sombre par défaut ; ardoise et inox existent dans presque toutes les cuisines. **Éliminée** : la direction pourrait servir à n'importe quel bistrot.

### C. « La verrière »
- Objet : la verrière arrière, murs chocolat, puits de lumière, nappes gris lin, lampe cône (`photos/12-salle-verriere.jpg`).
- Concept : une lumière zénithale qui tombe dans une pièce sombre ; chaque page s'ouvre par une bande claire au-dessus d'un fond chocolat.
- Système : chocolat profond, gris lin, blanc de lampe ; serif fine.
- Risques : une seule photo de verrière (et une de salle avant) pour porter tout le site ; carte sur fond sombre moins lisible ; la serif fine nous ramène au tic « restaurant chic ».

## 5. Comparaison et choix

| Critère | A. Totem | B. Ardoise | C. Verrière |
|---|---|---|---|
| Singularité (n'appartient qu'à ce lieu) | Forte : totem, pastilles et logotype sont propres à la maison | Faible : éliminée | Moyenne : verrière réelle mais traitement générique |
| Faisabilité avec les photos | Bonne : façade + logos + 20 plats ; la colonne brune remplace la photo absente | Bonne | Faible : 2 photos de salle |
| Lisibilité de la carte | Bonne : fond gris clair, texte brun 6,2:1 | Moyenne (fond sombre) | Moyenne (fond sombre) |
| Coût et risque | Faible : CSS et SVG simples | — | Moyen |

**Choix : A, « Le totem de la chaussée de Marche ».** Recommandation fondée sur les preuves ci-dessus : c'est la seule direction dont chaque élément (couleur, typo, motif, colonne) se rattache à un objet photographié du lieu, et la seule où l'absence de photos (salle, équipe, terrasse) se compense par un signe graphique déjà présent sur place.

Ce que les preuves ne permettent pas de décider : la matière exacte du totem (acier peint ou bois) et son brun réel sous un autre éclairage ; on retient le brun du logo, mesuré sur le fichier.

Les principes d'application sont en tête de `DESIGN.md`. Refero sert ensuite à des références d'exécution seulement (colonne verticale fixe, liste de prix en registre).
