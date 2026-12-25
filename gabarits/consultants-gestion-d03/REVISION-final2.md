# Révision finale 2 · consultants-gestion-d03 « Jusqu'au bouclage »

Entrée : `JURY-final2.md` (6,9, en dessous de l'étalon, 24 corrections). Mesures : `scripts/q.sh consultants-gestion-d03f2-mes`
(script Playwright du scratchpad `consultants-gestion-d03f2/`, journal `.logs/consultants-gestion-d03f2-mes.log`), grep dans
`dist/gabarits/consultants-gestion-d03/`. Contrôle : `qa/controle-revision.json`. Port 5484, arrêté en fin.
Nouveau : `src/lib/cas.ts` (opération et type de chaque cas écrits à partir des textes publiés, rôle du registre, intervention réduite à son fait, chiffre FUSACQ découpé), partagé par l'accueil, /etudes-de-cas/ et les fiches.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 8 | F0 | 23 (FUSACQ 2025) collé à la liste 2026 de 28 | fait. Registre titré « Opérations 2026 : 28 dossiers » ; le classement passe sous la liste, dans un bloc séparé et daté (« **Classement FUSACQ 2025** : 23 transactions M&A réalisées, top 20… ») ; accueil : « transactions M&A réalisées (classement FUSACQ 2025) » | grep dist : h2 « Opérations 2026 : 28 dossiers », `repere-fusacq` après la liste ; accueil `preuves__n">23` suivi du classement |
| 7 | F3 | même confusion du 23 | fait (avec #8) | idem |
| 1 | F1 | introduction qui promet « qui cède à qui » et une issue pour chaque cas | fait. « Neuf dossiers accompagnés par Closing : trois cessions, une transmission, un rachat par la direction (MBO), deux ouvertures de capital, une acquisition et un rapprochement. Pour chacun, l'opération, le secteur et ce qu'a fait le cabinet ; la suite pour l'entreprise quand elle est connue. » (énumération calculée sur les types) | grep « Chaque cas dit » : 0 fichier |
| 9 | F1 | « la mission reporting financier… » + bloc commun | fait. Phrase de gabarit retirée ; bloc renommé « Le premier échange », une phrase propre à chaque expertise (table `entretien`, voix de la direction, sans promesse) | grep `la mission [a-z]` et `suffit` : 0 fichier |
| 3 | F2 | « suffit » | fait (avec #9) | idem |
| 10 | F1 créa | anneau plein d'emblée sur téléphone | fait. < 768 : ScrollTrigger sans épinglage, f de 1 à 9 entre le défilement 0 et le bas de l'anneau à 15 % de l'écran, nom du jalon au centre (temps + jalon), « Jusqu'au closing » à la fin ; mouvement réduit et sans JS : fermé | 390 : y 0 `100000000` « réflexion stratégique », y 120 `111100000`, y 240 `111111100`, y 400 fermé « closing » ; 360 idem ; `scrollWidth` 390/360 ; capture `accueil-390-y240.png` |
| 11 | F1 design | légende inversée par rapport aux arcs ; nom minuscule à 1024/768 | fait. Préparation à droite (côté des arcs 1-4), Action à gauche ; libellés 18 px (titre `--t-l`) ≥ 1100 ; nom au centre `clamp(1.5rem, 2.4vw, 2rem)` dès 768 | 1440 à 40 % : Préparation x 983 > anneau x 515, arcs allumés `DDDD.....` (tous à droite) ; nom 32 px (1440), 24,6 px (1024), 24 px (768) au lieu de 18 |
| 12 | F1 | « Cas racontés » = notice | fait. Type · secteur · rôle publié, titre = l'opération (lien vers le cas), intervention réduite à son fait, première phrase de l'issue | dist cession : 0 « Fondée en » dans la section ; titres d'opération |
| 4 | F2 | idem sur toutes les fiches | fait (même composant) | idem acquisition, levée |
| 13 | F1 | vocabulaire « arcs » dans le texte, anneau « 3 arcs » | fait. « Trois parties à remplir », « la première étape de notre méthode », anneau « 3 arcs » supprimé (parties cochées ✓ à la saisie) ; /expertises : « de la préparation au bouclage » ; `aria-label` de /cabinet et /contact sans « arc » | grep texte visible ` arcs? ` : 0 hors attributs de classe |
| 2 | F2 design | deux anneaux du même déroulé sur les fiches à déroulé | fait. Anneau de tête retiré, tête en une colonne ; reste l'anneau du chemin, rempli à la lecture | cession 1440/390 : 1 anneau dans `main` |
| 5 | F2 usab | repli « L'entreprise » sans indice | fait. Carré « + / − », couleur d'accent, soulignement, curseur | capture `cas-1440.png` |
| 14 | F2 | rôle vide, pas d'enjeu | en partie. Trois cas phares (ceux dont le registre publie le rôle et l'issue : Fidusud, Synaco, Denis) en grand : 1. La situation (première phrase du contexte publié), 2. Le rôle de Closing, 3. Ce que devient l'entreprise ; les six autres en liste resserrée (3 colonnes). **Difficulté non écrite** : `difficultes` est `null` pour les neuf cas, rien n'est inventé ; déjà au fichier client (repreneur, rôle exact). | capture `cas-1440.png` |
| 16 | F2 design | dix blocs identiques, légende-annotation | fait en partie. Légende « Le rôle de Closing, puis l'issue » retirée ; rythme varié (3 phares alternés, puis grille de 6, puis registre) ; filtre par type non fait : 9 cas pour 6 types, un filtre trierait des groupes d'un ou deux cas (l'énumération de l'introduction donne la répartition) | idem |
| 15 | F2 créa | anneaux qui n'encodent rien | fait. Accueil « Trois opérations » : anneaux retirés, type · secteur, opération, rôle publié ; /expertises : anneau seulement pour les déroulés, avec le nombre d'étapes au centre, plus de picto sur les missions ponctuelles ; /contact : l'anneau (1er temps sur 5 allumé) reçoit la liste des cinq temps de la méthode, « Premier contact : cette demande » allumé | /expertises 4 anneaux (les 4 déroulés) ; accueil : plus d'anneau autour d'un nom |
| 17 | F2 | H1 référencement ; section en doublon | fait. « Vendre votre entreprise à Namur, jusqu'au closing » (métier + Namur gardés) ; section « De la réflexion au bouclage » supprimée | grep h1 |
| 18 | F2 usab | quatre libellés d'action | fait. « Demander un entretien » partout (héros, appel final, fiches, bouton fixe) ; la proposition en lien secondaire « ou demander une proposition écrite » ; « sans engagement » passe dans la phrase du héros | grep `Réserver un premier\|sans engagement</a>` : 0 |
| 19 | F2 design | aplat rouge de 7 liens sur les fiches maigres | fait en partie. Bande blanche « Dans la même famille : … » (services voisins + « Toutes les expertises ») et actions. Livrables, rythme, exemple : absents des données, non inventés (déjà demandés) | reporting 169 mots, 1 955 px à 1440 |
| 20 | F2 design | équipe 5+5+1, biographies inégales | fait. Grille 4+4+3 dès 1024, 3 colonnes de 600 à 1023, 2 sous 600 ; parcours entièrement repliés sous « Tout le parcours » | /cabinet 4 567 px à 1440, 5 640 à 390 ; 378 mots (> 250) |
| 21 | F2 design | quatre colonnes de listes Préparation / Action | fait. Une phrase par voie (résumé), « Préparation : 4 étapes, puis Action : 5 étapes. », nombre d'étapes dans l'anneau | /expertises 2 959 px à 1440 |
| 22 | F2 | « 11 consultants et associés » ; fragments | fait. « 11 personnes dans l'équipe » ; atouts en phrases (majuscule, point), toujours après `atouts_intro` | grep « consultants et associés » : 0 |
| 6 | F3 | « à vos enfants », « à un enfant » | fait. « à la génération suivante » (accueil, fiche) | grep : 0 |
| 23 | F3 | « Bouclage » sans description | fait. Phrase ajoutée (le projet bouclé, le « closing », à vos côtés jusqu'à ce dernier temps : reprise de `approche[1]`) | /cabinet |
| 24 | F3 | H1 sur trois lignes inégales à 390 | fait. Titre raccourci + `text-wrap: balance` | capture accueil 390 |

## Fin
- Build OK. controle-gabarit : **0 FAIL** (un FAIL typo-espace-ponctuation « </strong> : » corrigé par `'\u00a0: ' + fr(…)`), 8 WARN
  (page-pauvre 6 fiches peu documentées, phrases-copiees-accueil 2 : /etudes-de-cas/ reprend les titres d'opération de l'accueil, /expertises/cession/).
- `apercu.png` non recopié (fichier ignoré, régénéré) ; le haut de l'accueil a changé (h1).
- Serveur 5484 arrêté. Pas commité.
