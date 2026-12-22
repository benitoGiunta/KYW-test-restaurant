# ANTISLOP : Le Lodge Wépion, awwwards « Deux rives » (copie `le-lodge-wepion-as-awwwards`)

antislop active : during (consigne R&D de la session mère, appliquée à une copie existante).
Skills : anti-slop v4.1.4 (commit 39f240b), frontend-design (anthropics/skills, commit c82f95b), avoid-ai-writing-fr 1.0.0 (commit 1dac06d).
Direction : `DESIGN.md` (concept « Deux rives »). Dial ENERGY 3 / RHYTHM 3 / MOTION 3.

## Mesure Impeccable 4.13.20 (5 pages)
| | total | slop | quality | top |
|---|---|---|---|---|
| avant | 21 | 16 | 5 | italic-serif-display 13, tight-leading 5, hero-eyebrow-chip 3 |
| après | 2 | 0 | 2 | tight-leading 2 |

Reste assumé : `tight-leading` 2 = la phrase d'affiche de l'accueil en corps display (jusqu'à 112 px), interligne 1,12 ; à 1,3 la phrase se disloque. Les cinq autres blocs ont été portés à 1,25 à 1,3.

## Changements
1. Titres : Gambetta en romain partout ; plus d'italique pour accentuer un mot (h1, h2, pied « Deux rives, une table. »), page courante du menu marquée par la couleur et un soulignement au lieu de l'italique.
2. Eyebrows en capitales espacées supprimés ou déplacés sous le titre en casse de phrase quand ils portent un fait (adresse et date de fermeture, carte relevée avant l'incendie, dates 2008 à aujourd'hui).
3. Chaînes « A · B · C » remplacées par des phrases ou des virgules (mentions, têtes du tableau, liens de la 404).
4. Mouvement : l'onde de la berge ne coule plus au repos (boucle sans fin, R-39) ; elle coule pendant le défilement et suit toujours le pointeur.
5. Interlignes : statement 1,12, valeurs du tableau 1,3, noms de repères et de plats 1,25. Polices de la copie servies depuis `/le-lodge-wepion-as/awwwards/` (la copie pointait vers les fichiers de l'original).

## Avoid AI Writing (FR), mode réécriture
Problèmes trouvés
- [Parallélisme négatif / aphorisme, P1] « Le Lodge a quitté sa berge, pas sa table. »
- [Triade de slogan, P2] « Une table, trois façons ».
- [Chaînes à points médians, P2] « Wépion · Chaussée de Dinant 931 · fermé depuis… », « Aujourd'hui · Erpent · Wine & More », « La berge · Wépion », « Le relais · Erpent », « Réservation · Erpent ».
- [Libellé au-dessus du titre] « Erreur 404 », « Carte de saison, avant l'incendie », « Wépion, Meuse, 2008 à aujourd'hui ».

Version réécrite (8 textes) : « Une terrasse au bord de la Meuse, des rochers en face, une carte de brasserie. Depuis l'incendie, l'équipe sert à Erpent. » ; « Trois façons de réserver » ; « Chaussée de Dinant 931 : fermé depuis le 21 mai 2026 » ; « Wépion, la berge » / « Erpent, le relais » ; « Carte de saison relevée avant l'incendie » ; « Wépion, au bord de la Meuse, de 2008 à aujourd'hui » ; « Voir la carte, réserver ou appeler le relais. » (404). Supprimés : « Erreur 404 », « Réservation · Erpent », « Aujourd'hui · Erpent · Wine & More » (redits par le titre voisin).

Ce qui a changé : formule-choc remplacée par le fait, séparateurs décoratifs remplacés par la syntaxe ; aucun fait modifié.
Second passage : aucun mot Tier 1, aucune transition en tête, aucun tiret cadratin. Résultat : aucun problème supplémentaire. « Deux rives, une table. » et « À table à Erpent, en attendant la berge. » gardés : ce sont les phrases du concept, pas des formules génériques.

## frontend-design (liste des clichés)
- Fond quasi noir + un accent vif : nuit `#0e1519` + ambre de lampe, justifié par la photo de nuit de la façade et le concept nuit/jour ; gardé (direction du brief).
- Mot isolé en italique : retiré. Eyebrows en capitales : retirés. « A · B · C » : retirés. 01/02/03, flèches, cartes identiques : absents.
- Mouvement : une signature (la berge), entrées par lignes à l'arrivée ; boucle au repos supprimée.

## Delivery Gate (rapport complet)
### Bloc 1, Hard Gate
- R-02 PASS : 0 « — » dans les 5 pages. R-03 PASS : débordement 0 px à 390 px et 1 440 px ; panneaux empilés en mobile, berge horizontale ; date insécable ajoutée dans la mention.
- R-17 PASS : chiffres sourcés (2008 et 160 couverts, source tierce dite ; 17 ETP, L'Avenir ; prix de la carte). R-18 PASS : aucun avis affiché. R-23 PASS : logo du client, photos du client. R-24 PASS : 4 liens internes 200.
- R-25 PASS : nappe/nuit 14,8:1, rochers/nuit 8,4:1, encre/calcaire 13,5:1, ambre cuit/calcaire 5,5:1 (DESIGN.md d'origine, inchangé) ; Impeccable 0 contraste.
- R-26 PASS : menu (ouvrir/fermer), CTA Barestho et tel:, formulaire `mailto:` annoncé comme tel, liens de plan. R-27 N/A. R-28 N/A.
- R-32 PASS : 20 tabulations, 20 focus visibles. R-33 PASS : sources éditées directement. R-34 N/A (pas de bascule).
- R-35 PASS : build, accueil desktop et mobile, 0 erreur console, liens internes 200, focus clavier ; menu et berge vérifiés par lecture de `motion/menu.ts` et `motion/berge.ts`.
- R-36 PASS. R-37 PASS (DESIGN.md, dials). R-38 PASS : horaires d'Erpent absents, horaires de Wépion présentés comme historiques avec leur source.
- R-39 PASS : `cursor: pointer`, `lang="fr"`, un h1, landmarks ; plus aucun mouvement continu au repos ; mouvement réduit respecté.
- R-40 PASS : photo du héros `fetchpriority="high"`, non lazy, `srcset` dimensionné.

### Bloc 2, Purpose-Gate
- R-01 PASS : aucun dégradé. R-04 PASS : aucune icône générique. R-06 PASS : Gambetta + Host Grotesk, raison écrite ; plus de capitales espacées. R-07 PASS. R-08 PASS : aucune flèche. R-09 PASS : aucun badge. R-10 PASS : aucun verre dépoli. R-12 PASS : aucune ombre décorative. R-13 PASS. R-14 PASS : tableau et index, pas de cartes. R-19 PASS : mouvement au service du concept (traverser), dial MOTION 3 tenu. R-22 PASS.

### Bloc 3, Liveliness
- Dials déclarés et tenus (compositions variées : deux panneaux, phrase, tableau, index, plein cadre, paire asymétrique). Point focal : « Le Lodge Wépion » sur la nuit. Blanc structurel : oui. Un accent : l'ambre. Motif : la berge. Design Read : oui.

### Bloc 4, Craftsmanship & Quality Locks
- C-1 à C-5 PASS. R-05 PASS (structure propre au concept). R-11 PASS : angles vifs partout, règle écrite. R-15 PASS : « Réserver une table », « Appeler le 0496 92 55 13 », « Voir toute la carte ». R-16 PASS. R-20 PASS : la berge ne se transpose pas. R-21 PASS : sombre par concept (rive de nuit) et clair pour la rive d'Erpent, raison écrite. R-29 PASS. R-30 PASS. R-31 PASS.

**Verdict : PASS**, avec le reste Impeccable documenté ci-dessus.
