# Pierre du pays (d07) · Entreprise Depasse

## Concept Card
```
Idea:        Une maison se juge au détail : la façade, puis le détail réel de la même matière.
Metaphor:    Des échantillons alignés sur l'appui de fenêtre, la façade derrière.
Signature:   La bande de matières (Brique, Pierre bleue, Bois) : choisir une case fait fondre la façade (2 calques, 0,9 s).
Emotion:     Reconnaître le soin d'un bon artisan dans un détail précis.
Motion verb: fondre
Screenshot:  Façade en brique à baie cintrée, bande calcaire à trois cases, « Brique » active, filet brique, vignette 4:5.
```
Références : belgradearbor (7,55, principe seul : une liste change la photo ; ni panneau latéral, ni liste verticale, ni
vert), dinesen (triptyque de matières sur la page Savoir-faire, pied aux couleurs du matériau), parostec (fiche courte
sous le titre, champs connus seulement). Étalon : belgradearbor `desktop-frame-5.png` (photo qui tient l'écran, fondu
lent, interface muette).

## Système
- **Palette** : `#23292D` pierre bleue (fond, en-tête, pied ; encre sur calcaire 11,1:1), `#E4DFD4` calcaire (bande,
  encre sur pierre bleue 11,1:1), `#5C6166` texte doux sur calcaire (4,7:1), `#B9B6AE` texte doux sur pierre bleue,
  `#9A4A30` brique (filet actif, focus sur calcaire ; jamais en texte sur pierre bleue). Filet `rgb(35 41 45 / .18)`.
- **Typo** : Erode 400 / 400 italique (Fontshare) pour titres et noms de matières, -0,01em ; Supreme 400/500
  (Fontshare) pour texte, fiche, navigation. Pas de capitales espacées.
- **Grille** : premier écran = en-tête + façade (reste) + bande 34svh ; bande en 3 cases de 4/12 ; texte courant en
  6 colonnes centrées (38rem) ; pages intérieures sur 12 colonnes, gouttière `--gutter`.
- **Forme** : rayon 0, aucun ombrage, aucune texture ; filets 1 px, filet brique 3 px pour l'actif.
- **Mouvement** : fondus longs (0,9 s, `cubic-bezier(.4,0,.2,1)`), rien au repos, aucune mise à l'échelle.
  Reduced motion : changement instantané.
- **Mouvement, détail (phase 2)** : un seul verbe, fondre.
  - Signature : la nouvelle façade monte en fondu 0,9 s AU-DESSUS de l'ancienne (z-index), l'ancienne ne s'efface qu'une
    fois couverte (transition retardée de 0,9 s) : aucun creux sombre à mi-fondu. Le fondu attend `img.decode()` ; un
    choix plus récent annule le précédent. Le filet brique se pose de gauche à droite (scaleX, 0,9 s) ; une case
    survolée ou focalisée annonce son filet en pierre à 28 % ; en desktop, les vignettes non choisies attendent en gris
    (grayscale .85) et reprennent leur couleur au choix. À 390 px, vignette et texte de l'onglet choisi entrent en
    fondu, seulement après un premier choix (rien ne joue au chargement).
  - États par rôle : boutons = inversion en fondu 0,45 s (hover, focus-visible), pression 1 px ; navigation = filet qui
    se pose de gauche à droite, page courante soulignée ; liens de texte = soulignement qui s'épaissit et remonte ;
    réalisations (liste) = la photo fond vers une seconde vue du même chantier, titre en italique (survol et focus,
    jamais au toucher) ; noms de matières, triptyque, téléphone = passage à l'italique d'Erode. Tous les `:hover` sont
    sous `@media (hover: hover)` et doublés en `:focus-visible`.
  - Entrées : la façade est peinte au premier rendu (pas d'intro) ; `data-reveal="fade"` (1 s) sur les photos sous la
    ligne de flottaison seulement.
  - Transition de page : fondu au travers de la pierre bleue (0,45 s puis 0,7 s, `power2.inOut`), à la place du rideau
    qui balaie du socle.
  - Repos : décision de s'en passer (cahier : « idle aucun »). La vie tient dans la signature et les survols ; pas de
    Ken Burns ni de dérive de la façade.
  - Retiré (« retire un accessoire ») : le bouton Rendez-vous sur la façade (doublon du bouton d'en-tête, à la même
    hauteur d'écran ; la façade reste muette comme l'étalon) ; le suiveur de curseur du socle (aucune cible).
  - Reduced motion : tous les états restent visibles mais instantanés (façade, filet, vignettes, boutons, liens) ;
    transition de page = fondu court du moteur (0,2 s).

## Wireframes
```
Accueil (1440)                                  Accueil (390)
+------------------------------------------+    +----------------+
| Depasse     Réalisations ... [Rendez-v.] |    | Depasse  [RDV] |
+------------------------------------------+    | liens          |
|                                          |    +----------------+
|          FAÇADE plein écran (neuf-01)    |    | photo 4:5      |
| H1 serif, bas gauche        [Rendez-vous]|    |  H1 bas        |
+-------------+-------------+--------------+    +-----+-----+----+
| Brique ▓▓▓  | Pierre b. ▓ | Bois     ▓▓▓ |    |Briq.|P.bl.|Bois|
| texte   ▓▓▓ | texte     ▓ | texte    ▓▓▓ |    | vignette 4:5   |
| liens   ▓▓▓ | liens     ▓ | liens    ▓▓▓ |    | texte, liens   |
+-------------+-------------+--------------+    +----------------+
| PROJET : photo plein cadre (exterieur-05)|
| titre      | fiche : type, matières, vu  |    (fiche empilée)
+------------------------------------------+
| RENCONTRER : bande calcaire              |
| Eric Depasse, sur chantier | tél [bouton]|
+------------------------------------------+
| pied pierre bleue puis bande claire KYW  |

Réalisations : liste en rangées alternées 8/4 (photo, puis titre et matières), jamais une grille de cartes égales.
Réalisation  : photo de tête au format natif · fiche courte en colonne · suite des vues (légende = sujet) ·
               bande calcaire « Voir ce détail chez vous » (visite sur place : exemple).
Savoir-faire : triptyque dinesen (3 tuiles verticales, un mot au centre) puis 3 sections alternées détail 4:5 / texte.
Entreprise   : nom du fondateur en grand · équipe en lignes · engagements · 6 services en registre · zone et preuves.
Rendez-vous  : bande calcaire : téléphone en très grand · formulaire · méthode (5 lignes) · questions.
404          : mur de brique plein écran, « Rien à voir ici, sauf la brique. »
```

## Test de généricité
Un modèle générique poserait un mot espacé sur une photo sombre avec trois cartes « nos services ». Ici chaque matière
renvoie à un détail posé par l'entreprise et à une façade du même matériau ; fond pierre bleue et bande calcaire au lieu
du noir ; trois matières seulement. Changé après le test : pas de Ken Burns, pas de carrousel, pas de chiffres en
gros, pas de section « services » sur l'accueil.

## Données
`src/data/site.ts` : faits du dossier ; textes des réalisations, `matieres`, étapes 1, 3, 5, aide TVA et visite sur
place portent `illustratif: true` et une pastille « exemple » là où ils s'affichent. Aucune commune, année, durée,
surface, budget, assurance ni avis. Origine des matériaux inconnue : la copie ne dit jamais « local » ni « du pays ».
