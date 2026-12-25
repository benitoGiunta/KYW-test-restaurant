# Révision · jury final 3 · entreprise-generale-v2-d03 (25/12/2026)

Verdict recopié : `JURY-final3.md` (A_REVISER, note stricte 6,45). Preuves : `qa/revision-final3/` (captures
Playwright, port 6324), journaux `.logs/entreprise-generale-v2-revf3-*.log` (mes0 = avant, mes1/mes2 = après),
contrôle `qa/controle-revision.json`.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 8 / 3 | F0 / F2 | Ligne 10 : texte sous le cadre « + » | fait : texte et cadre dans la même zone (col. 7 à 12), réserve à droite de la largeur du cadre + 1,5 rem | fin du texte − bord du cadre : avant +76 / +95 / +83 / +57 px (1024 / 1200 / 1280 / 1440) ; après −24 px partout ; accueil-1440-bas.jpg |
| 9 | F1 | Rangée 01 : photo d'un tiers | faite : grande vue au format 2:1 en bureau (même hauteur, recadrage cover), colonne texte 17 à 24 rem | grande vue 488 → 650 px à 1440 (50 % de la rangée), 416 → 554 à 1024 (61 %) ; ligne 02 toujours visible (haut à 723 px sur 900) ; accueil-1440.jpg |
| 1 / 14 | F1 / F2 | Services : ligne ouverte arrêtée à x ≈ 900, tiret seul | faite : planche à gauche (vues de 18 rem min., vue seule jusqu'à 760 px), texte et liens à droite ; signe « + / − » encadré sur toute ligne ouvrante (Ligne.astro) | bord droit du contenu ouvert 898 / 911 → 1404 px (extensions, toiture-façade, construction-neuve) ; service-extensions-1440.jpg |
| 2 | F1 | Bandes de services sans titre de réalisation | faite : chaque légende porte « nn · titre de la réalisation » ; liens par réalisation à droite | légendes « 02 · Annexe bardée de bois et terrasse », « 03 · Annexe en brique foncée » (mes1) |
| 10 | F1 | Fiches sans image dominante, portraits orphelins en mobile | faite : en bureau la vue de tête prend 2,2 fois sa part de la rangée (bornée à sa largeur_max) ; sous 600 px tête en pleine largeur, portrait resté seul en pleine largeur | fiche-sdb-1440.jpg, fiche-sdb-390.jpg, fiche-combles-390.jpg |
| 11 | F1 | Fiches : commune, année, durée, demande, travaux | **non faite** : aucune de ces données n'est au dossier (consigne du cahier : ni commune, ni année, ni surface) ; ajouté à `client/a-demander-au-client.md` | — |
| 12 | F1 | Services liés « Annexes et garages. Compris : annexes, garages. » | faite : une phrase par service, la liste ne garde que les postes que le résumé ne dit pas (« …, dont … ») | grep dist « Compris : » sur les fiches : 0 |
| 4 | F2 | Photos en_cours sans mention | faite : « , en cours » selon `phase` (et plus seulement le type chantier), sauf gros œuvre, avant travaux ou mention déjà présente | légendes « Baignoire et vasque sous toiture, en cours », « Escalier en pierre bleue, en cours » (captures) |
| 13 / 6 | F2 / F3 | Filtres coupés à 390 / 360 | faite : deux lignes, taille de texte courante | scrollWidth 606 → 357 (390), 605 → 328 (360), hauteur 88 px ; realisations-390.jpg |
| 15 | F2 | Registre sans vignette (services, 404), pas de ligne 10 sur réalisations | faite : Rang accepte une vignette (144×96, 72×48 en mobile) ; « Les chantiers qui en parlent » et 404 la portent ; ligne 10 ajoutée à /realisations/ | service-toiture-1440.jpg |
| 16 | F2 | Listes de texte en rangées à filet comme le registre | faite : services et déroulé de l'accueil, services de la zone en blocs compacts sur trois colonnes, filet lichen en tête, sans rangée | accueil-1440-bas.jpg |
| 17 | F2 | « Qui mène le chantier » sans portrait | faite en partie : titre « L'entreprise et ses équipes » ; portrait absent du dossier → a-demander | — |
| 18 | F2 | « Capacité enregistrée » administrative | faite : section retirée, une ligne en tête de page « Des travaux que l'entreprise est reconnue pour mener : … » | service-extensions-1440.jpg |
| 19 | F2 | 768 : vignettes tranchées au bord | faite : taille des paires calculée sur la largeur d'écran (600 à 899 px) | piste 829 → 768 px pour 768 (mes2) |
| 20 | F2 | Zone sans communes | **non faite** : communes absentes du dossier, un tracé serait inventé → a-demander | — |
| 7 | F3 | Zone : chantiers supposés situés dans les zones | fait : « Les travaux proposés dans ces zones », « N réalisations au registre, lieu non précisé » | grep zone |
| 21 | F3 | « / » orphelin du fil d'Ariane | fait : chaque étape (séparateur compris) insécable | CSS `.fil li` |
| 22 | F3 | Méta coupée « Rénovation / · 5 photos » | fait : groupes insécables, « / » lié au mot qui précède | CSS `.insecable` |
| 5 | F3 | Une seule ligne sous la ligne ouverte à 1440×900 | non faite : réduire les vignettes contredit le jury final 2 (« vignettes en timbres ») | — |
| 23 | F3 | Devis : trois phrases de l'accueil | non faite : déroulé demandé sur le devis par le cahier ; coût supérieur à une ligne | — |

Aucune erreur JS ni débordement horizontal sur les 10 captures (scrollWidth = largeur). apercu.png : le haut de
l'accueil a changé (grande vue 2:1) ; à refaire par l'agent captures.
