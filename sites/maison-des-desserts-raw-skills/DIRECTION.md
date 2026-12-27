# Direction artistique : La Maison des Desserts (D5)

Méthode : `website-art-direction` (audit, directions, choix motivé), puis `design-imagery-photography` (direction photo), avec les règles R1, R5, R6 et R7 de `rd/design-lot2/d5.md`.

## 1. Cadre et limites des preuves

- Site : vitrine de 5 pages (accueil, salon/carte, comptoir/à emporter, la maison, infos) + 404.
- Public : Namurois et visiteurs du vieux Namur qui cherchent un goûter, un déjeuner léger ou des pâtisseries à emporter.
- Décision : une direction visuelle unique, sans validation humaine (étape « stop for approval » remplacée par un choix motivé sur critères écrits).
- Preuves visuelles : 18 photos + logo (`data/restaurants/maison-des-desserts/photos/`), captures du site actuel. Faits : `donnees.json` seulement.
- Limites : aucune note publique, aucun avis citable, aucune réservation de table, logo bitmap de 330 px. Photos 16, 17 et 18 probablement de banque d'images (index photo) : écartées.

## 2. Audit

**Observations**
- Quatre pâtisseries (07, 08, 09, 10) portent la même **étiquette de la maison** : une petite carte blanche piquée de biais dans le gâteau, avec le logo « La Maison des Desserts » en noir.
- Sous trois d'entre elles (07, 08, 09), une **semelle festonnée** dorée ou chocolat : le carton de pâtissier découpé en festons.
- Fonds sombres et veloutés (07 : #171819, 08 : #2f2f2f) derrière les entremets ; glaçage rouge franc en 08 (#ad291e).
- Logo doré (#dfbc90), serif à fort contraste pour « La Maison des Desserts », grotesque en capitales pour « E. de HUCORNE ».
- Façade de briques et pierre bleue avec enseigne verte en potence (02) ; salle aux murs rayés gris anthracite, appliques dorées, tableau (04).
- Photos de pains sur fond clair, cadrées serré (11–14) ; mie en très gros plan (15).

**Hypothèses de design**
- Le lieu se reconnaît d'abord à ses pâtisseries signées. L'étiquette est la signature visible de la maison sur chaque gâteau : c'est la pièce la plus propre au lieu.
- Le fond sombre des photos de pâtisserie permet de poser les photos sans détourage sur un fond de site de même valeur.
- Le serif à fort contraste du logo justifie une voix d'affiche didone ; la ligne « E. de HUCORNE » justifie une grotesque de lecture.

## 3. Trois directions, chacune sur un objet réel

### A. « L'étiquette piquée » — objet : la carte de la maison piquée dans chaque entremets (08, aussi 07, 09, 10)
- Concept (une phrase tirée d'un fait) : *chaque gâteau sort de la maison avec sa carte signée piquée dedans ; le site pique la même carte sur chaque page.*
- Système : l'étiquette devient un composant (titre, prix, page courante), la semelle festonnée devient le bord des sections sombres et le socle des photos. Fond ardoise des photos, papier de l'étiquette, rouge du glaçage.
- Adéquation : montre le produit, signe chaque page, se décline sur la carte (prix en étiquette).
- Risques : étiquette trop répétée = gimmick. Garde-fou : une étiquette maîtresse par écran au plus.

### B. « Le mur rayé du salon » — objet : le papier peint rayé anthracite et les appliques dorées (04)
- Concept : le salon de thé comme écrin sombre rayé.
- Système : rayures verticales en fond, or des appliques, salle en héros.
- **Éliminée** : des rayures verticales gris foncé et des appliques dorées se retrouvent dans des centaines de salons de thé et d'hôtels. Transposable à un autre lieu en changeant le texte. Et le héros serait une salle vide (contraire à R6).

### C. « L'enseigne verte en potence » — objet : l'enseigne verte suspendue de la rue Haute Marcelle (02)
- Concept : la vieille rue de Namur, l'enseigne qui appelle le passant.
- Système : vert d'enseigne et or, typographie d'enseigne, façade en héros.
- **Écartée** : l'enseigne n'est lisible que sur un recadrage de 500 px (trop petite pour un héros net), le vert ne revient sur aucune autre photo, et un système « enseigne + façade » vaut pour toute boutique ancienne. Le produit n'apparaîtrait pas dans le premier écran (R6).

### Comparaison
| Critère | A Étiquette | B Mur rayé | C Enseigne |
|---|---|---|---|
| Singularité (propre au lieu) | forte : porte le logo de la maison | faible | moyenne |
| Faisabilité avec les photos | 4 photos qualité 4–5, fond sombre homogène | 3 photos de salle vide | 1 photo, détail trop petit |
| Lisibilité de la carte | prix en étiquette, rubriques en semelle | neutre | neutre |
| Devient un système de composants (R1) | oui : étiquette, semelle, plateau | rayure seule | enseigne seule |

**Choix : A, « L'étiquette piquée ».** C'est la seule direction qui ne vaut que pour cette maison (elle porte son logo), qui met le produit en couleur dans le premier écran et qui produit trois composants réutilisables.

**Refero (exécution seulement)** : sans outils MCP Refero, seules les références embarquées de la skill servent (`anti-ai-slop.md`, `typography.md`, `craft-details.md`). Retenu pour l'exécution : le sombre vient des photos et alterne avec des sections claires (contre « dark mode by default ») ; pas de mot mis en italique coloré ; l'accent rouge reste réservé à l'action (contre « token role drift ») ; pas de héros « texte à gauche, image à droite ». Elles ne changent pas la direction.

## 4. Implementation principles
- Typographie : Bodoni Moda (voix d'affiche, tirée du serif du logo) pour h1, h2 et noms en étiquette ; Hanken Grotesk (voix de lecture, tirée de la ligne « E. de HUCORNE ») pour le corps, les prix et l'interface.
- Couleur : ardoise #1c1a19 (fond des photos 07/08), papier #f3f3f1 (carte de l'étiquette), glaçage #ad291e (08, accent unique : action), or #dfbc90 (logo, semelle ; décor et texte sur ardoise seulement).
- Espacement : sections de 112 à 160 px à 1440, 72 à 96 px à 390.
- Imagerie : produit en grand sur fond sombre ; pains sur fond clair ; salle et façade en format portrait 3:4.
- Hiérarchie : une étiquette maîtresse par écran ; un seul titre d'affiche de plus de 100 px par page.

## 5. Direction photo (design-imagery-photography)

**DA photo** : sujet = la pièce de pâtisserie ou de boulangerie seule, posée ; température neutre à chaude ; contraste élevé sur fond sombre (pâtisserie) ou doux sur fond clair (pain) ; profondeur faible ; composition centrée, objet entier visible ; aucune présence humaine.

**Traitement commun** : aucun filtre sur les produits (couleur juste) ; grain léger (4 %) posé sur les fonds ardoise, jamais sur la photo ; photos de salle légèrement réchauffées (`filter: saturate(.92) sepia(.06)`), toujours en petit format.

**Ratios** (3) : 1:1 (pâtisseries, plateau festonné), 3:4 (salle, pains, façade en portrait), 4:3 (façades en paysage).

**Classement qualité (R5)** et affectation (largeur affichée max = largeur native / 1,5) :

| Rang | Fichier | Qualité | Larg. max affichée | Emplacement | Héros de page |
|---|---|---|---|---|---|
| 1 | 08 entremets rouge | 5 | 1333 px | Accueil, scène pleine page (plus grand emplacement) | **Accueil** |
| 2 | 07 entremets chocolat | 5 | 1333 px | Salon (carte) : sélection en tête | **Salon** (plateau) |
| 3 | 06 millefeuille | 5 | 1333 px | Accueil : bande « signatures » | — |
| 4 | 02 façade jour | 5 | 1333 px | Infos : héros avec l'adresse | **Infos** |
| 5 | 01 façade vitrine de Noël | 5 | 1066 px | Comptoir, état « fêtes » seulement (déc.–janv.) | — |
| 6 | 04 salle mur rayé | 4 | 1000 px | La maison : héros | **La maison** |
| 7 | 12 pain craquelé | 4 | 1000 px | Comptoir : héros | **Comptoir** |
| 8 | 10 entremets doré au ruban | 4 | 675 px | Comptoir : gâteaux de fête | — |
| 9 | 03 salle colonne | 4 | 1000 px | La maison : la salle | — |
| 10 | 05 salle fenêtre | 4 | 1000 px | Accueil : invitation au salon (petit) | — |
| 11 | 11 pain croûte | 4 | 1000 px | Comptoir : étal | — |
| 12 | 14 pain de campagne | 4 | 1000 px | Comptoir : étal | — |
| 13 | 15 mie de baguette | 4 | 1333 px | La maison : la boulangerie | — |
| 14 | 09 dôme chocolat | 3 | 426 px | Salon : sélection (petit plateau) | — |
| — | 13 pain aux graines | 4 | — | Écartée : doublon de 11 (même cadrage, même fond) | — |
| — | 16 viennoiseries, 17 chocolat-épices, 18 cupcakes | 2 | — | Écartées : probable banque d'images, non reconnaissables comme produits de la maison | — |

Une photo au plus une fois par page, jamais en héros sur deux pages. Pas de filet autour des photos. **Stratégie sans photo (R7)** : sans objet, le lieu a des photos de produit et de lieu.
