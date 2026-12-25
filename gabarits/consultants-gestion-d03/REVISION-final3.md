# Révision finale 3 · consultants-gestion-d03 « Jusqu'au bouclage »

Entrée : `JURY-final3.md` (6,8, en dessous de l'étalon, 22 corrections). Mesures : `scripts/q.sh consultants-gestion-d03f3-mes`
(script Playwright du scratchpad `consultants-gestion-d03f3/mes.mjs`, journal `.logs/consultants-gestion-d03f3-mes.log`) ;
captures de preuve dans `qa/etats/`. Contrôle : `qa/controle-revision.json`. Port 5484, arrêté en fin.
Étalon « en dessous » : la signature elle-même est retravaillée (anneau de tête des fiches, anneaux en deux parts,
remplissage du premier écran sur téléphone), sans effet ajouté ni changement de direction.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 7 | F0 | « Dans la même famille » écrasé à 1024 (8 fiches) | fait. Sous 1280 px, liens puis actions empilés ; au-delà, colonne des liens ≥ 26rem ; liens insécables (sauf < 480) | 1024 : liste 968 px, chaque lien sur 1 ligne (8 fiches), bloc 176 px ; 1440 : 416 px, 1 ligne ; `qa/etats/cession-1024-voisins.png` |
| 2 | F2 | idem (« transaction / s ») | fait (avec #7) | idem |
| 8 | F1 créa | anneau à 1 arc sur 9 sur téléphone | fait. < 768 : remplissage à l'arrivée, arc après arc (0,42 s par arc), nom de chaque étape au centre, fin sur « Jusqu'au closing » ; aucun épinglage | 390×844 : t 0,3 s `100000000`, 2 s `111110000`, 5 s `111111111` « closing », centre y 412 ; 360×640 : idem, centre y 343 ; réduit : fermé ; `qa/etats/accueil-390-ferme.png`, `-360-` |
| 1 | F2 créa | l'anneau se ferme hors écran | fait (avec #8) : il se ferme sans défilement, centre à l'écran | idem |
| 9 | F1 design | fiches à déroulé : premier écran nu, anneau sous la ligne de flottaison | fait. Tête et chemin fusionnés dans une seule grille : l'anneau du déroulé (numéros, « 9 étapes ») monte à côté du titre, reste collant ≥ 900 px et se remplit à la lecture des étapes ; un seul anneau par fiche (jury final 2 #2 tenu) | 1440 : anneau x 899, haut 167, bas 551 (< 900), h1 à droite 776 ; 1024 : x 620, bas 530 ; 390 : anneau 224 px sous le bouton (bas 582 à 647) ; `qa/etats/cession-1440-0.png` |
| 10 | F2 design | anneaux rouges identiques | fait. Préparation en plein, action au trait (filet clair), centre « 4 + 5 étapes », ligne « Préparation : 4 étapes (en plein), puis Action : 5 étapes (au trait) » ; au survol et au focus, les étapes d'action se remplissent d'un ton clair, arc après arc (60 ms) | /expertises et accueil ; survol : `--r` 1 sur les 9 arcs ; `qa/etats/expertises-carte-repos.png`, `-survol-vol.png`, `-survol.png` |
| 11 | F2 design | colonnes décalées à 768 | fait. `duo--haut` (alignement en haut) | 768 : haut des deux colonnes égal sur évaluation (1274/1274), reporting, transmission familiale, conseil |
| 3 | F2 | « Le premier échange » sans source | fait. Le bloc reprend la seule matière d'`exemples.json` (faq-premier-echange) mot pour mot ; table `entretien` supprimée | grep dist : 0 « vous montrez les chiffres », 0 « partenaires financiers solliciter » |
| 12 | F2 | fiches pauvres | non fait. Aucun déroulé, livrable, exemple ni interlocuteur par expertise au dossier (`livrables` vides, `consultants[].expertises` vides) : rien n'est inventé ; demande ajoutée à `client/a-demander-au-client.md`. Les fiches restent en WARN page-pauvre (185 à 258 mots), aucune en FAIL | controle-revision.json |
| 13 | F2 usab | articles sans lien | fait. Bloc « Le cabinet a écrit sur le sujet » retiré (les ressources n'ont pas d'URL) | grep dist : 0 |
| 14 | F2 design | « Cas racontés » serrés | fait. Deux lignes et un lien : type · secteur · rôle, puis l'opération liée au cas | capture cession |
| 15 | F2 design | études de cas : texte continu | fait. Filtre par opération (radios sans JS, `:has`, cartes et sections masquées, focus visible), grand chiffre (année) sur chaque cas phare, légende de l'anneau des trois parties (situation, rôle, issue) | 1440 : filtre « Cession » 3 cas visibles sur 9, retour 9/9 ; `qa/etats/cas-filtre-cession.png` |
| 16 | F2 usab | survol, focus, transitions non prouvés | fait. Captures en vol et à l'arrivée : carte d'anneau (remplissage arc après arc, pas seulement la couleur), bouton (encre de gauche à droite), focus clavier (contour plein 3 px sur les 14 premiers arrêts de Tab) | `qa/etats/expertises-carte-*.png`, `bouton-survol-vol.png`, `bouton-survol.png`, `focus-tab14.png` |
| 17 | F3 | jalons / étapes / cinq temps | fait en partie. « Étapes » partout (accueil : titre, label, anneaux) ; « Cinq temps » de la méthode gardé sur /cabinet (aucune donnée ne place les neuf étapes dans les cinq temps) | grep accueil : 0 « jalons » visible |
| 18 | F3 | « 1·2 étape sur 9 » | fait. « étapes 1 et 2 sur 9 » | fiche conseil |
| 4 | F3 | /proposition, /cabinet | fait. « nous en parlons ensemble avant toute proposition écrite » retiré ; « limite les surprises » | grep |
| 5 | F3 | h1 sans « cession » | fait. « Conseil en cession à Namur, jusqu'au closing » (deux lignes à 390) | capture accueil 390 |
| 6 | F3 | « institutionnels » coupé | fait. Coupure permise après « / » seulement (espace sans chasse) dans le parcours | dist /cabinet |
| 20 | F3 | formules génériques | fait. /cabinet : h2 « 11 personnes dans l'équipe », atout « valeurs humaines » non repris ; accueil : « nous verrons ensemble comment vous aider » retiré | grep dist : 0 |
| 21 | F3 | associés 2+1 à 768, plein cadre à 390 | fait. Rangée de trois à toutes les largeurs (`sizes` adapté) | 768 : y 4456 ×3 ; 390 : 3 × 108 px sur une ligne, accueil 5 257 px |
| 22 | F3 | trou dans l'en-tête quand la barre du bas paraît | fait. « Entretien » en `display: none` (plus de place réservée) | 390 : écart Appeler → Menu 8 px, 360 : 4 px |
| 19 | F3 | anneau à trois parties sur /proposition | non fait. Le jury final 2 (#13) avait fait retirer cet anneau (« 3 arcs » jugé vocabulaire de construction) ; les parties restent cochées à la saisie | — |

## Fin
- Build OK. controle-gabarit : voir ci-dessous. `apercu.png` non recopié (fichier ignoré, régénéré par la QA) ; le haut de l'accueil a changé (h1).
- controle-gabarit : **0 FAIL**, 9 WARN (page-pauvre 7 : fiches sans matière de plus au dossier ; phrases-copiees-accueil 2 :
  /etudes-de-cas/ et /expertises/cession/ reprennent les titres d'opération de l'accueil). Le WARN image-surdimensionnee
  apparu avec la rangée de trois associés à 390 est levé (`sizes` passé à `Portrait`).
- Bilan : 20 corrections faites (dont 1 en partie, #17), 2 non faites (#12 donnée absente, #19 contraire au jury final 2).
- Serveur 5484 arrêté. Pas commité.
