# Critique des directions · entreprise générale (v2) · tour 3

Verdict global : **OK** (15 `OK`, dont 3 avec une consigne nouvelle ; 0 `A_REPRENDRE`, 0 `A_REMPLACER`).

Historique :
- tour 1 = A_REPRENDRE (3 `OK` avec consignes, 12 `A_REPRENDRE`, 0 `A_REMPLACER`).
- tour 2 = A_REPRENDRE (10 `OK` avec consignes, 5 `A_REPRENDRE`, 0 `A_REMPLACER`).

## Méthode et constats communs

- `matrice-diversite.py` relancé : 15 directions, 0 FAIL, 1 WARN (d03). Aucun remplacement automatique.
- Regard : les cinq reprises du tour 2 (d05, d08, d09, d13, d15) sont appliquées ; leurs premiers écrans décrits ont été comparés à leur étalon (planche de captures) puis entre eux. Les dix autres concepts ont été comparés un par un au tour 2 et ne sont pas rejugés. Rien n'est construit : la diversité réelle reste à vérifier sur captures.
- Les consignes du tour 2 (communes comprises) sont recopiées dans les `consignes_construction` des cahiers : elles font foi et ne sont pas répétées ici.
- Aucune reprise de cahier ne suit ce tour : **les consignes nouvelles ci-dessous (d05, d07, d09) ne sont pas dans `directions.json` ; le constructeur les lit dans la section de sa direction et les tient comme celles du cahier.**

## Direction par direction

### d01 Numéro direct : OK

Preuve : Titre en haut, liste à gauche, numéro à droite sur noir : distinct de `unionconstruction` et de la mosaïque centrée de d13.

Consignes : celles du cahier, aucune ajoutée.

### d02 Cadres emboîtés : OK

Preuve : Inchangée. Épinglage de 250 vh admis par le rôle 04 (le contenu change tous les 50 vh).

Consignes : celles du cahier, aucune ajoutée.

### d03 Index des réalisations : OK

Preuve : Inchangée. Seul WARN de la matrice (annexe-02, chantier en cours, en ouverture), couvert par la légende « gros œuvre » ou « en cours ».

Consignes : celles du cahier, aucune ajoutée.

### d04 Le nom en façade : OK

Preuve : Inchangée.

Consignes : celles du cahier, aucune ajoutée.

### d05 Ton sur ton : OK, avec consignes

Preuve : Reprise faite : sous-titre exact, segments `extension` et `reno-globale`, description réécrite avec les trois photos ; plus de pignon ni de gabions à l'ouverture. Réserve neuve : au survol « la page entière prend la teinte », or l'encre #1D1B19 sur brique #8E4B3A donne 2,6:1 et sur pierre #4F5A62 2,4:1 : titre et sous-titre deviendraient illisibles.

Consignes à recopier (en plus de celles du cahier) :
- Quand la page prend la teinte (survol, focus clavier, fiches à fond teinté), tout le texte de page, l'en-tête et le bouton passent en #F1EBE2 sur brique (5,5:1) et sur pierre bleue (6,0:1), et restent en encre #1D1B19 sur bois (5,6:1) ; aucun texte sous 4,5:1, contrôlé sur les trois états.

### d06 Cinq engagements : OK

Preuve : Inchangée.

Consignes : celles du cahier, aucune ajoutée.

### d07 Maison en coupe : OK, avec consignes

Preuve : Le cahier garde deux traces que le constructeur pourrait suivre : `concept.screenshot` dit « fond sable » et la première couleur de la palette est la sauge. Les consignes du cahier tranchent déjà pour #E9EEF0.

Consignes à recopier (en plus de celles du cahier) :
- Le « fond sable » de `concept.screenshot` est périmé : le fond du premier écran et de la page est #E9EEF0 ; la sauge #A9BFA8, première couleur de la palette, n'est que l'aplat de la toiture.

### d08 Calque annoté : OK

Preuve : Reprise faite : le statut se lit dans `actifs.json` (`phase`), les repères d'annexe-06 sont précisés, `donnees_consommees` ne lit plus `avant`. Repères et cartouche bleus ne reprennent pas les rectangles verts de `builtenvirons`.

Consignes : celles du cahier, aucune ajoutée.

### d09 Triptyque : OK, avec consignes

Preuve : Reprise faite : charnières à la jonction, fond safran (aubergine à 7,3:1), pitch exact ; chacun des six services a au moins trois photos nettes dans `actifs.json`. Réserve neuve : l'ouverture s'étale sur 100 vh sans épinglage, le premier triptyque serait sorti de l'écran avant d'être ouvert ; les angles du cahier ne sont pas des valeurs CSS.

Consignes à recopier (en plus de celles du cahier) :
- Remplace « sur 100 vh par triptyque » : le premier triptyque passe de 60° à 180° sur les 30 premiers vh de défilement au plus, les suivants atteignent 180° quand ils sont centrés dans la fenêtre ; à 1440×900, les trois photos bord à bord se voient entières (capture à l'appui).
- Les angles du cahier sont des angles d'ouverture depuis la position fermée : volets posés en CSS en position ouverte (`rotateY(0)` = 180°) ; à 60° d'ouverture, volet gauche `rotateY(120deg)`, volet droit `rotateY(-120deg)` ; face avant = photo, face arrière = dos portant l'inclus.

### d10 L'enveloppe : OK

Preuve : Inchangée.

Consignes : celles du cahier, aucune ajoutée.

### d11 Fiche à filets : OK

Preuve : Inchangée.

Consignes : celles du cahier, aucune ajoutée.

### d12 La façade s'ouvre : OK

Preuve : Inchangée.

Consignes : celles du cahier, aucune ajoutée.

### d13 Une question à la fois : OK

Preuve : Reprise faite : mosaïque 4 + 3 centrée, sans filet ni photo de fond ; en vignette elle ne se confond plus avec la liste de d01, ni avec la photo et le panneau d'assistant de `loamhouse`. Nom de l'entreprise exact, aucun bouton en plus des réponses.

Consignes : celles du cahier, aucune ajoutée.

### d14 Vous avez : OK

Preuve : Inchangée. Le voisinage prune avec d09 a disparu (d09 est safran).

Consignes : celles du cahier, aucune ajoutée.

### d15 Ce qui ne se voit plus : OK

Preuve : Reprise faite : arche et blocs au-dessus du trait de sol ; dalle, fondations et fouilles dessous, chacune avec sa photo (`garage-piscine-06`, `-04`, `-05`) ; pitch tenu par les images ; h1 sans « près de Namur ». La coupe verticale ne reprend pas l'écran à deux panneaux de `cover`.

Consignes : celles du cahier, aucune ajoutée.

## Liste ordonnée des reprises

Aucune.
