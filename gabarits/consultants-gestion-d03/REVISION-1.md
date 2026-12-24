# Révision 1 · consultants-gestion-d03 « Jusqu'au bouclage »

Entrée : verdict calculé `JURY-1.md` (A_REVISER, note stricte 6,6). Build OK. Contrôle final
(`qa/controle-revision.json`) : **0 FAIL**, 8 WARN (page-pauvre 6, formulaire-envoi-rempli 1, phrases-copiees-accueil 1).
Preuves : `qa/revision-1/` (captures ciblées) et mesures du script Playwright (journal `.logs/consultants-gestion-r1-preuves.log`).

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | /cabinet étape 5, origine du nom inventée | fait | description de l'étape 5 supprimée (`textes[4]` retiré) ; grep « donné son nom » = 0 |
| 8 | F0 | « Transmissior » à 768 | fait | `.anneau` en `container-type: inline-size`, centre `min(--t-l, 8cqi)`, coupure autorisée ; mesure 768 : scrollWidth 208 = clientWidth 208 |
| 9 | F1 | geste absent sur téléphone | fait | < 768 : l'anneau se ferme au défilement du premier écran (scrub, sans épinglage) ; 390 : 1 arc plein à l'arrivée, 8 après 380 px (`acc390-0/1.png`) ; réduit : 9 (`acc1440-reduit.png`) |
| 10 | F1 | « Le chemin » sans lien avec l'anneau | fait | genre `lecture` (moteur) : anneau collant à côté de la liste (≥ 900), arcs remplis à l'étape lue, numéros des étapes non lues en gris ; `cession1440-lecture.png` |
| 11 | F1 | rythme uniforme | fait | appel final en aplat vermillon (accueil, cabinet, 8 fiches), titres de section 28 → 52 px, en-têtes asymétriques (cabinet, « Avant de commencer »), bande de repères chiffrés |
| 12 | F1 | rangées d'anneaux muettes | fait | centre : nombre de jalons (accueil, autres anneaux), nom du client (cas), rangs d'arcs « 1 · 2 sur 9 » (fiches ponctuelles) |
| 13 | F1 | dix cas au même gabarit | fait en partie | arcs liés à Contexte / Intervention / Résultat (libellés sur le cercle, remplissage à la lecture), mise en page alternée gauche/droite ; pas de repli : le replier cacherait les parties qui remplissent l'anneau |
| 14 | F1 | « 2026 » partout | fait | vérifié à la source : opérations publiées sur closing.be en 2026 (dossier.md), classement FUSACQ 2025 publié en février 2026 ; l'année est retirée de chaque ligne et dite une fois (« Opérations annoncées par le cabinet en 2026 ») ; cas : année retirée |
| 15 | F1 | proposition, trois arcs promis | fait | champs réordonnés en trois temps (vous : nom, fonction, e-mail, téléphone ; société ; besoin), titre 1-2-3 sur le premier champ de chaque temps, un anneau à trois arcs libellés dont l'arc se ferme quand le temps est rempli (contrat du formulaire du socle inchangé) ; `prop1440.png` |
| 16 | F1 | blocs communs répétés | fait en partie | paragraphe « Vendre, acheter… » retiré des fiches ; « À vos côtés » retiré des fiches qui ont des cas ; il reste (« Ce que le cabinet met en avant ») sur les 4 fiches sans cas : sans lui, reporting (117 mots) et transmission familiale (149) passaient en FAIL page-pauvre, et le dossier n'a ni livrables, ni durée, ni exemple pour ces missions (champs `null`, rien inventé) |
| 2 | F2 | libellés hors du cercle (textPath) | fait | libellé du jalon courant posé le long de l'anneau, à l'extérieur, sur son arc (textPath, ≥ 768), piloté par le scrub (`acc1440-50.png` : « prise de contact » sur l'arc 6) ; libellés fixes sur les anneaux de cas, de méthode et de proposition |
| 3 | F2 | bouton d'en-tête V2 | fait | en-tête = « Demander un entretien » / « Entretien » (V1) sur toutes les pages (mesure accueil 1440) |
| 4 | F2 | h1 /etudes-de-cas | fait | « Études de cas : cessions, acquisitions et levées de fonds » |
| 5 | F2 | méthode et engagement inventés | fait | phrases supprimées (reporting, acquisition) |
| 17 | F2 | deux cartes « Cession » | fait | une carte par expertise, arcs 1 et 2 remplis (`seul` accepte une liste) ; conseil : 1 carte |
| 18 | F2 | barre collante sur l'anneau | fait | bouton du héros des fiches en `data-sans-fixe` : barre cachée au premier écran, visible après (390 : true → false) |
| 19 | F2 | anneau filaire au premier écran | fait | premier arc plein d'emblée, contour 2,25 px, libellé du jalon sur le cercle, anneau jusqu'à 600 px |
| 20 | F2 | anneau rétréci à 768 | fait | deux colonnes dès 700 px ; anneau 336 px à 768 (était 240) |
| 21 | F2 | biographies inégales | fait | deux lignes puis « Lire la suite » (`details`), parcours complet au dépliant ; équipe en 4 colonnes ≥ 1024 |
| 22 | F2 | aucune preuve chiffrée à l'accueil | fait | bande sous le héros : fondation 2009, 23 transactions en 2025 (chiffre déclaré), nombre de cas |
| 23 | F2 | logo orange | fait | logo en encre (filtre), une seule teinte chaude |
| 6 | F3 | pastilles / anneau complet | fait | proposition : un anneau à 3 arcs ; contact : premier arc sur cinq de la méthode |
| 7 | F3 | 4 WARN page-pauvre | non fait | aucune matière publiée de plus (6 WARN désormais : évaluation 231, levée 295 après retrait du commun) |
| 24 | F3 | orphelins de grille | fait | 3 cartes sur 3 colonnes dès 600, 4 en 2 × 2 sous 1200, équipe 4 colonnes |
| 25 | F3 | anneau de contact sans fonction | fait | collant ≥ 900, premier arc sur cinq (sa fonction : situer le contact dans la méthode) |

Contrôles intermédiaires : 1er passage 16 FAIL (textes SVG < 12 px, colonne collante qui passait sur le texte à 390,
2 pages pauvres) ; corrigés par libellés agrandis, pas de colonne collante sous 900 px, bloc d'atouts gardé sur les
fiches sans cas.
