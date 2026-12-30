# Revue raw-skills · Oh la Vache ! · passe 2

Verdict : A_CORRIGER (0 F0, 0 F1, 3 F2, 7 F3)

Les 12 corrections annoncées par REVISION-1.md sont en place. Restent trois défauts de texte et de données, dont deux apportés par la révision (R19, R20). R19 est un fait faux : il interdit à lui seul PUBLIABLE.

Lecture en une ligne de l'idée du site : un grill de chaussée bâti sur la vache de son enseigne (totem, taches de robe, plaques penchées, rose de l'ardoise).

Scores /10 :
- design 7,5 : identité tenue sur les 5 pages, hero tablette recomposé (768x1024 : bas des boutons à 889 px).
- usabilité 8 : ancre `#bar` ouverte à 1440, 390 et 320, recherche `boeuf` = 24 et `gin'to` = 14.
- créativité 7 : taches, plaques et totem propres au lieu ; numéros 01 à 05 toujours là.
- contenu 7,5 : carte complétée (287 choix), ajouts contrôlés conformes aux images ; un décompte faux et un doublon.
- technique 8,5 : axe 0 violation et 0 erreur sur 5 pages x 5 largeurs, LCP mobile de 2,0 s au plus.

## Vérification des corrections

| id | état | preuve |
|---|---|---|
| R1 | vérifié | lignes ajoutées relues sur les images (pages 2, 3, 12, 13, 14, 15, 17) : prix conformes ; ligne Pepsi sans Ace, Looza à 3,60 € (voir R20) |
| R2 | vérifié | montants conformes aux pages 3 à 8, 9 et 12 (voir R21 pour la phrase) |
| R3 | vérifié | 5 ancres x 3 largeurs : famille ouverte, titre non recouvert ; clic depuis `/maison/` compris |
| R4 | vérifié | `boeuf`/`bœuf` 24, `gin'to`/`Gin’to` 14, `entrecote` 3 |
| R5 | vérifié | « Les réservations se prennent par téléphone. » |
| R6 | vérifié | 390 px DPR 3, CPU x4, 4G lente, 2 passes : accueil 1,7 s, carte 2,0 s (445 Ko), maison 1,1 s, infos 1,6 s ; CLS 0 |
| R7 | vérifié | `tabindex=0`, flèche droite défile de 306 px, axe 0 |
| R8 | vérifié | familles `10000` avant recherche, `10000` après effacement |
| R9 | vérifié | photo spritz sur `/maison/` |
| R10 | vérifié | réserve sous le tableau de `/infos/`, à 390 et 1440 |
| R11 | vérifié | « choix » et « plats » ; plus de « lignes » dans les textes modifiés |
| R12 | vérifié | 768x1024 : bas des boutons à 889 px ; au-dessus du pli sur 8 des 9 tailles testées (à 360x640 ils sont à 728-789 px, « Réserver » reste dans l’en-tête) |

Aussi vérifié : 0 débordement (320, 390, 768, 1024, 1440), liens internes sans 404, un `h1`, `noindex`, mention et JSON-LD sur les 5 pages. La violation `color-contrast` du « 404 » de QA-revue2 vient de la 404 racine servie par `serve.mjs` ; `/404.html` du site : 0.

## Findings

### F2

**R19 · « treize gins pour le gin'to » alors que la carte en liste 14 (T-faux, apporté par la révision).** `src/pages/maison.astro:40`. La révision a ajouté « Moulin du loup Yuzu ou Fraise/vanille » (bien présent page 14 de la carte) sans reprendre ce chiffre. Correction : « quatorze », ou nombre calculé depuis `donnees.json`.

**R20 · Deux boules et chantilly affichées deux fois (apporté par la révision).** `/carte/#douceurs` : « Boule de glace 3,20 € · 2 boules 5,90 € ; chantilly 1,40 € », puis « 2 boules de glace 5,90 € » et « Chantilly 1,40 € ». Correction : dans `src/donnees.json`, garder les deux lignes ajoutées et mettre à `null` la description de « Boule de glace ». Le total 287 reste inchangé.

**R21 · « Bon à savoir » commence par un participe sans sujet.** `src/data.ts:60` et `:73` : « Accompagnés de frites et crudités, ou au choix : … ». Sans titre de rubrique au-dessus, on ne sait pas ce qui est accompagné, et desserts ou bar semblent compris. La carte écrit « Tous nos plats sont accompagnés de… » (pages 6 et 8). Correction : reprendre cette phrase dans `bonASavoir`.

### F3

- **R13** (non traité) La plaque « Chaussée de Marche » barre toujours le steak à 1440 et 1280.
- **R14** (non traité) Numéros 01 à 05 décoratifs sur l'accueil.
- **R15** (non traité) Libellés de familles différents entre vignettes et titres (« Vachement bon » / « Desserts, glaces et cafés »).
- **R16** (non traité, non remesuré) Photos de terrasse agrandies sur écran dense.
- **R17** (non traité) « l'éclairage peut passer toute la salle au rouge » (`maison.astro:55`), déduit d'une photo.
- **R18** (non traité) À 320 px, la fin de « Infos & accès » est estompée au bord droit.
- **R22** (lu dans le code, non reproduit) `carte.astro` : `viser` est aussi appelé sur `load` ; un visiteur qui a défilé avant la fin du chargement d'une URL à ancre serait ramené à l'ancre.

## À confirmer avec le client (non bloquant)
- Virgin Mojito 8,90 € / 9,80 € (page 2) contre 8,50 € / 9,50 € (page 17) ; le site affiche la page 17 avec « prix à confirmer ».
- `data/restaurants/oh-la-vache/donnees.json` reste à 226 lignes : seule la copie du site est complétée.

## Ce qui est bien
1. Identité issue du lieu, cohérente jusqu'à la 404.
2. Carte complète, avec ses conditions, ses ancres et une recherche tolérante.
3. Base saine : axe 0, aucune erreur console, CLS 0, mobile rapide.
