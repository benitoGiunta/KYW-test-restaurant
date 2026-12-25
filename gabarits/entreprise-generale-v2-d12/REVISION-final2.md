# Révision finale 2 · entreprise-generale-v2-d12 (24/12/2026)

Verdict traité : `JURY-final2.md` (A_REVISER, note stricte 6,6). Build : `scripts/build-site.mjs gabarits/entreprise-generale-v2-d12`
(21 pages). Contrôle : `qa/controle-revision.json`, **0 FAIL**, 26 WARN (page-pauvre 17, cliche-metier 9 ; phrases-copiees-accueil
disparu). Preuves : script `cap.mjs` (port 6342), captures et planches dans
`/tmp/claude-0/s/467410499116/scratchpad/entreprise-generale-v2-d12rf2/` (`pl1440.png`, `pl390.png`, `real1440.png`, `zone.png`),
journal `.logs/entreprise-generale-v2-d12rf2-cap.log`. `apercu.png` recopié (haut de l'accueil changé). Rien de commité.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | Horaires déduits (samedi et dimanche fermés, « ouvre lundi ») | fait | `lib/horaires.ts` : `grouper()` n'affiche que les jours présents dans les données ; `statut()` ne dit plus rien un jour absent des données, ne cherche que le lendemain. Mesure /zone/ le 24/12 : « du lundi au vendredi · 8 h – 19 h », aucune ligne samedi/dimanche dans le pied. |
| 24 | F3 | « Fermé, ouvre lundi » sans raison | fait | Un jour férié est nommé sans conclure : « Aujourd’hui : Noël (jour férié) » (capture du 24/12 au soir, fuseau de Bruxelles = 25/12). |
| 10 | F1 | 390 : seul l'état 1 visible | fait | La séquence se joue une fois au chargement (3,6 s) et finit sur la façade ; sous la photo, trois vues cadrées à l'identique (neuf-04 ; neuf-01 à l'échelle 2,174 autour du même point fixe ; neuf-01 entière), numérotées, étape en cours en blanc souligné. `pl390.png` : t = 0,1 s étape 1, t = 4,5 s étape 3, façade entière à l'écran. |
| 3 | F2 | 390 : façade entière jamais vue | fait | Même correction : fin de course image à l'écran (img 170-463 px sur 844). |
| 16 | F2 | Étapes minuscules sur la photo, légende pâle | fait | Étapes sorties de la photo, 15 px (390), 16 px (768-1099), 17 px (≥ 1100) ; étape en cours en #F6F5F0 gras avec filet, les autres en #D3DCF8 (4,5:1) ; légende en blanc plein. |
| 8 | F3 | Colonne vide entre « à Malonne » et la légende (1440) | fait en partie | Les trois étapes en colonne occupent le bas de la colonne droite au-dessus du texte et du bouton (`pl1440.png`) ; il reste un blanc sous « à Malonne ». |
| 15 | F2 | Accueil : titre hors de la grille de l'en-tête | fait en partie | x du titre = x du logo = 144 px à 1440 (avant ~70 px : `--pad` en % résolu dans la piste de grille) ; 28/28 px à 1024. Non fait : photo à gauche plutôt que centrée à 1024 (voir #6). |
| 2 | F2 | Signature : collage à mi-course, pas de plein cadre | fait en partie | Bords du coffrage fondus dès que le cadre recule (masque à trois couches, largeur 16 % × q) et fondu d'opacité de o 0,62 à 0,92 : plus de rectangle franc à o = 0,5 (`acc1440-450.png`). Non fait : le cadre ne grandit pas jusqu'au plein cadre ; à 1440×900 un cadre 4/3 plein écran recadrerait la façade (reproche du jury 2) et dépasserait `largeur_max` de neuf-01 (1,2 fois). |
| 23 | F3 | Rectangles francs dans le ciel pendant la transition | fait | Même masque à bords fondus. |
| 17 | F2 | Héros dit deux fois la même chose ; 5 phrases recopiées sur /services/construction-neuve/ | fait | Légende du héros remplacée par les étapes ; une phrase de héros ; légende courte sur neuf-05 (« Les pignons montent en blocs ») ; bloc nuit sans la liste des travaux compris ni le résumé (gardés sur la page service). WARN phrases-copiees-accueil : 1 → 0. |
| 11 | F1 | Vignette de la maison qui coupe l'arche | fait | Index : vignette au format du fichier (`largeur_source / hauteur_source` d'actifs.json brut), jamais recadrée ; la maison en tête en grand (1152 px à 1440, neuf-01 entière en 4/3). |
| 12 | F1 | Titres coupés par la photo, tailles sans logique, file monotone | fait | Grille 12 colonnes à trois formats : grand (maison), puis paires 7/5 alternées, le plus petit fichier en petit (intérieurs plafonnés 640 px). Mesure 1440 : grand 1152, moyen 661, petit 465. Titre d'un seul bloc sous la photo, description en `--t-m`. Débordement 390 : scrollWidth 390. |
| 13 | F2 | « Les services liés » en paragraphe répété | fait | Fiche : lien titré + le résumé du service seul (plus la liste des travaux compris). |
| 4 | F2 | Terrasses : lieux distincts présentés comme un chantier | fait | `faits.ts` : « Les lieux · Plusieurs jardins, un ouvrage chacun… » ; titre de la galerie « Chaque lieu en photos » dès que les photos viennent de plusieurs `chantier` d'actifs.json. |
| 9 | F3 | « Grange rénovée » sur une photo en cours | fait | `decouper()` : « X rénovée » devient « X en rénovation » quand la phase est `en_cours`. |
| 20 | F2 | Bande marine finale vide (fiches) | fait en partie | Fiches : titre d'appel « Un projet du même ordre ? » et une phrase reprise de la méthode avant les boutons. Non fait : page entreprise (photo en grand, équipe composée), faute de réponses. |
| 21 | F2 | Usage des données près de l'envoi du devis | fait en partie | Ligne sous le formulaire ; pas de lien : aucune page vie privée n'existe (un lien mort serait un FAIL) ; ajouté à `a-demander-au-client.md`. Formulaire du socle non modifié. |
| 14 | F2 | Commune, année, durée, problème résolu par fiche | non fait | Champs `commune`, `annee`, `duree_mois`, `contrainte` à null dans les données : rien d'inventé (règle 2 du rôle), demandé au client (`a-demander-au-client.md`). |
| 18 | F2 | Six pages services au même gabarit | non fait | Plafond de réponses atteint ; à reprendre (un moment propre par métier tiré des photos). |
| 19 | F2 | Zone sans carte, liste désalignée | non fait | Plafond de réponses atteint. |
| 5 | F3 | Agrandissement 2,17 fois pendant l'ouverture | non fait | C'est la mécanique de la signature (coffrage cadré sur l'arche) ; conforme au repos. |
| 6 | F3 | 768/1024 : h1 sur une ligne, image centrée | non fait | La grille ≥ 1100 étendue à 1024 laisse ~260 px à « à Malonne » et au texte ; à 768 elle avait écrasé la légende (F1 du jury 2). |
| 7 | F3 | /devis/ « Votre projet » empilé | non fait | Titre court (`bords--court`) voulu en révision 2. |
| 22 | F3 | /devis/ moitié droite vide | non fait | Plafond de réponses. |

Fichiers touchés : `src/lib/horaires.ts`, `src/components/Horaires.astro`, `src/pages/index.astro`, `src/pages/realisations/index.astro`,
`src/pages/realisations/[slug].astro`, `src/pages/devis.astro`, `src/data/faits.ts`, `src/data/metier.ts`, `src/motion/gsap.ts`,
`src/styles/gabarit.css`, `apercu.png` ; hors gabarit : `data/portfolio-entreprise-generale-v2/client/a-demander-au-client.md`,
`agents/lecons/portfolio-revision.md` (deux lignes).
