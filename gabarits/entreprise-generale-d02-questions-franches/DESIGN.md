# d02 · Questions franches : DESIGN

## Concept Card
- Concept : avant de signer, on se pose six questions ; le site les pose à la place du visiteur et répond sans détour.
- Métaphore : la conversation sur le pas de la porte, à la première visite.
- Émotion : se sentir compris avant d'avoir appelé.
- Signature : le refrain qui roule. Colonne fixe (5/12), début de question en romain qui reste, fin en italique qui
  roule quand la réponse atteint le milieu de l'écran ; le fond suit la lumière d'une journée de chantier.
- Verbe de mouvement : rouler (M6).
- Étalon : https://dwell.au/ (`dwell/molette-2.png`) : une seule phrase, très grande, sur un aplat, sans rien qui la
  dispute. À égaler dans la colonne de 5/12 (ni plein écran, ni allumage mot à mot).

## Système
Palette (quatre heures, chaque fond a sa paire d'encres ; `tokens.css`, classes `.h-*`, `html[data-heure]`)

| heure | fond | encre | doux | sections |
|---|---|---|---|---|
| aube (7:00) | #DCE3E6 | #1A1C18 | #4F5754 | hero, Q1, Q2 |
| midi | #F1EEE6 | #1A1C18 | #5A6058 | Q3, Q4 |
| mousse (après-midi) | #9DB07A | #1A1C18 | #33402A | Q5, Q6 |
| soir (19:00) | #23271F | #ECEAE2 | #A9AE9F | « On en parle ? », pied de page |

Typo : Newsreader 300 (début) et 400 italique (fin) pour les questions et les titres ; Public Sans 400 / 600 pour les
réponses et l'interface. Polices auto-hébergées (`public/fonts/`, source Google Fonts). Tracking -0.02em en titrage.
Question : `clamp(2.75rem, min(6vw, 10.5vh), 6rem)`, interligne 1.
Grille : 12 colonnes ; questions 1-5 (sticky), réponses 7-12 ; bandes de réalisation en pleine largeur.
Radius : 0, sauf boutons 2px. Textures : aucune. Images : photos du client en duotone teinté par l'heure (I8).

Langage de mouvement (phase 2) : rouler (yPercent -100/0, 0,6 s, déclenché, jamais scrub) ; `--ground` et `--ink`
interpolés par paires ; reste en fondus sobres. Aucun mouvement au repos (décision du cahier : la question se lit).
Reduced motion : la question change sans roulement, le fond change sans interpolation.
Mouvement au repos : aucun, décision écrite (la vie passe par le refrain, l'index qui le fait rouler et les hovers).
États par rôle : ce qui monte du bas (aplat des boutons, bande des liens, trait de la navigation).

## Wireframes (desktop)
```
EN-TÊTE  Entreprise Depasse      Questions  Services  Réalisations     [Devis]

HERO 7:00 (aube) + Q1..Q6
+---- 1-5 (sticky) ----+        +----------- 7-12 ------------------+
| Combien              |        | h1 : vos six questions            |
| coûte le devis ?     |        | 01 Combien coûte le devis ?       |
|                      |        | 02 ... 06 (index, liens d'ancre)  |
| 0479 ...  [Devis]    |        | [Demander un devis]               |
| 1 Devis 2 Prix 3 ... |        |-----------------------------------|
|                      |        | réponse (3 lignes) / dépend / lien|
|                      |        | [photo duotone]                   |
+----------------------+        +-----------------------------------+
RÉALISATION (après Q2)   [ photo pleine largeur 1-8 | titre, marque, lien 9-12 ]
Q3, Q4 (midi)            idem colonne + réponses
RÉALISATION (après Q4)
Q5, Q6 (mousse)
CE QUE NOUS FAISONS      titre 1-5 | 6 services en deux colonnes
19:00 (soir)             « On en parle ? » géant ; téléphone ; [Devis]
PIED                     coordonnées ; pied KYW
```
Autres pages
```
/questions/    titre | index des thèmes ; puis par thème : intertitre 1-4 | accordéons 5-12 (sûr / dépend de la visite)
/services/     titre ; 6 services en liste à deux colonnes + photo ; qui fait le travail ; garanties ; zone
/realisations/ titre ; une fiche par réalisation (#slug) : texte 1-4 | photos 5-12, marque « à confirmer »
/devis/        « Et votre question ? » ; téléphone ; formulaire mailto ; coordonnées ; questions rapides
/404           « Bonne question. Cette page n'existe pas. »
```
Mobile 390 : pas de colonne fixe ni de roulement ; chaque question est un titre au-dessus de sa réponse ; fond par
section avec sa paire d'encres ; bandes en 4:3.

Sans JS : même rendu que le mobile (titres visibles, fond par section), sur toutes les largeurs.

## Test de généricité
Un site générique part des services. Ici la page part des questions du client, tient leur début en refrain et dit à
chaque réponse ce qui est sûr et ce qui dépend de la visite. Déplacé chez un autre artisan, le mécanisme tient mais les
questions, la zone et les réponses changent : tout est dans `site.ts` (`questions`).
