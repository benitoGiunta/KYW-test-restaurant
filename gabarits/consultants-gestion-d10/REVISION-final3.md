# Révision final 3 · consultants-gestion-d10 (verdict calculé A_REVISER, note stricte 6,95)

Mesures : scripts Playwright (`launch` de browser.mjs), port 5498, scratchpad `consultants-gestion-final3-d10/` (`mesure.mjs` : 9 pages
à 1440, 1024, 390 et 360 ; `shots.mjs`, `shots2.mjs` : captures ciblées). Build OK (`scripts/build-site.mjs`). Contrôle : voir fin.

Le cahier tranche deux demandes : « SVG tracés, sans animation » et M0 (« rien ne bouge »), et « les quatre sections de conseil
restent courtes, sans livrable ni exemple de tableau de bord inventé ». Le tracé à l'arrivée (n° 8) et l'exemple de tableau de bord
(n° 22) ne sont donc pas appliqués sous la forme demandée (voir chaque ligne).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | « N opérations de 2026 ont demandé… » et « Les opérations 2026 qui l'ont demandée » (fiches de conseil) | fait | compteur `totalAppui` et phrase retirés ; la note 1 dit « La section figure au déroulé type des dossiers de cession, acquisition ou levée de fonds » ; la section devient « Les dossiers où elle figure au déroulé », sans chiffre (« Dossiers de cession : le déroulé type y prévoit la valorisation, au temps « Préparation » »). grep dist : 0 page avec « ont demandé » ou « qui l'ont demandée » |
| 2 | F1 contenu | Listes « Ce que vous recevez » et « À réunir » | fait | section et donnée `preparer` supprimées (`[id].astro`, `rapport.ts`) ; grep dist : 0 page. Le stylo rouge passe sur le repère de chaque fiche de conseil (souligné court + flèche ancrée vers la note) |
| 3 | F3 design | Double espace du bouton du héros | fait | libellé dans un seul élément flex (`<span>Demander une proposition<span class="long"> de mission</span></span>`) : `innerText` = « Demander une proposition de mission » (1440, 1024), « Demander une proposition » (390, 360) |
| 4 | F3 usabilité | Souligné rouge sur 3 lignes (conseil stratégique, montage) | fait | soulignés courts (`annotation[].cible`), suivis d'un saut de ligne au bureau : 1 ligne à 1440 sur les 4 fiches, 2 lignes au plus à 1024 / 390 / 360 |
| 5 | F3 technique | /expertises/reporting 269 mots | non fait, voulu | section courte voulue par le cahier ; WARN page-pauvre seulement (267 mots mesurés) |
| 6 | F0 contenu | Compteurs 15 / 24 / 9 « ont demandé » | fait | voir 1 ; la note 1 des fiches de conseil porte maintenant le mot de la section entouré (voir 9) et la phrase sur le déroulé type |
| 7 | F1 contenu | Études de cas : preuve repliée | fait | nouvelle section « Trois cas ouverts » en tête (Omega Group, cession ; Groupe SI-HBEL, acquisition ; Brasserie Houppe, levée de fonds) : ce que le cabinet a fait, puis « L'issue » en serif `--t-l` avec trait rouge en marge (première phrase de `resultat`), et une note rouge numérotée (opération, secteur, rôle du cabinet tiré du registre, lien vers le cas entier). Capture `cas-1440.png`. Au passage : « a accompagné les parties et de mettre en œuvre » corrigé en « et mis en œuvre » (`sobre()`) |
| 8 | F1 créativité | Tracer l'encre à l'arrivée dans la fenêtre | fait autrement (statique) | le cahier interdit toute animation (signature statique, M0) et la passe final 2 avait été sanctionnée (F2) pour un tracé à l'ouverture. Le moment demandé (« le 28 qui se compose depuis le registre ») est posé à l'encre, sans mouvement : ligne de total de l'annexe A « 15 + 5 + 4 + 3 + 1 = (28 entouré) » en serif italique rouge (calculé depuis `parType`). Captures normal et réduit identiques (différence de pixels nulle sur l'accueil 1440×900), comme le cahier l'exige |
| 9 | F1 design | Huit fiches au même gabarit, vide à droite | fait en partie | tête de fiche : la note 1 devient une grande composition dans la colonne de droite (chiffre du registre entouré à `--t-chiffre`, 71 px à 1440, sous le h1 de 89 px ; fiches de conseil : un mot entouré en serif italique, « décision », « valeur », « modèle », « chiffres ») ; fiches de conseil : section du repère annotée (souligné, flèche de 141 à 526 px, note) ; « Voir aussi » avec la ligne de sommaire de chaque section voisine. Non fait : marge droite des listes basses (dossiers, cas, registre), hors budget |
| 10 | F2 technique | Flèche de la note 2 en moignon (cession, transmission) | fait | note du temps « Mise en œuvre » écartée de 4,5 rem : flèche de 98 px à 1440, 85 px à 1024 (mesure `getBoundingClientRect`). Capture `cession-1440-temps.png` |
| 11 | F2 contenu | Note « Au temps Mise en œuvre » qui répète le paragraphe | fait | ligne des étapes retirée ; la note dit seulement « Au registre 2026 : conseil du cédant dans 12 des 15 opérations de ce type » |
| 12 | F2 contenu | « Le reporting revient en section 1 / au rapport » ; rapport / dossier / registre | fait | note 5 de l'accueil et note de la fiche reporting : « Joignez à la demande les tableaux que la direction suit aujourd'hui, même incomplets : le travail part de ces chiffres. » ; /proposition : « une section du sommaire de l'accueil ». grep dist : 0 « du rapport » / « au rapport » ; « registre » = la liste des opérations, « dossier » = l'affaire du client |
| 13 | F2 contenu | Ventilation des 28 dite trois fois | fait | note 1 : la source (« Le registre des opérations publiées par le cabinet : chaque ligne nomme l'entreprise, son secteur et, quand il est publié, le rôle du cabinet », lien vers le registre) ; note 6 : un cas publié et son issue (Synaco, lien vers le cas) au lieu du 15 ; la ventilation reste en annexe A seulement |
| 14 | F2 usabilité | Publications sans lien | fait | le dossier ne donne aucune URL : chaque mention (accueil notes 3 et 4, fiches) porte « La demander au cabinet » (lien /contact/), 8 liens |
| 15 | F2 design | Portraits en vignettes | fait | `Vignette grand` : 220 px pour les trois associés (annexe B et /cabinet ; sources ≥ 2 500 px, `sizes` 220px, largeurs 440/660) ; 216 px à 360. Capture `cabinet-1440.png` |
| 16 | F2 usabilité | Registre de la fiche cession en mur à 390/360 | fait | sous 700 px : opération en gras, secteur et rôle sur une ligne discrète (`0,875rem`, `--c-discret`, séparés par « · »). Capture `cession-390-registre.png` |
| 17 | F3 technique | Double espace (1440, 1024, 768) | fait | voir 3 |
| 18 | F3 design | Cercle du 28 contre « opérations en 2026 » | fait | écart 2,6 rem : 9 px entre le tracé et le libellé à 1440, 17 px à 1024 ; sous 700 px le libellé passe sous le total |
| 19 | F3 design | Appel de note 1 seul sur sa ligne à 360 | fait | « 28 opérations en 2026.① » en `nowrap` : l'appel suit le souligné (capture `accueil-360.png`) |
| 20 | F3 design | Menu : deux tiers bas vides | fait | bas du panneau : « Demander un entretien » (lien /contact/, 44 px) et l'adresse (`adresseLigne()`), sous un filet. Capture `menu-390.png` |
| 21 | F3 design | Bande grise du pied KYW | non fait | le composant `packages/kyw-footer` n'a pas d'option de fond ; le surcharger dans la feuille du gabarit en ferait une version maison du pied obligatoire |
| 22 | F3 contenu | Exemple concret de tableau de bord (reporting) | non fait | interdit par le cahier (« sans livrable ni exemple de tableau de bord inventé ») et contraire au n° 5 |

Aucune donnée inventée : la note 1 des fiches de conseil ne dit que ce que le déroulé type contient ; les cas ouverts reprennent
`references[]` (intervention, première phrase de `resultat`) et le rôle de `transactions[]` ; l'addition de l'annexe vient de `parType`.
Débordement : scrollWidth = largeur d'écran sur les 9 pages mesurées à 1440, 1024, 390 et 360. h1 plus grand texte partout (cession
1440 : registre 84 px sous h1 89 px).

## Contrôle final
`controle-gabarit.mjs` (`qa/controle-revision.json`, 15 pages) : **0 FAIL**, 3 WARN `page-pauvre` : conseil financier stratégique 285 mots,
montage financier 299, reporting 245 (seuil 300). Fiches de conseil courtes voulues par le cahier, rien n'est rempli. `apercu.png` recopié
(note 1 du premier écran changée).
