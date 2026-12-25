# Révision finale 2 — consultants-gestion-d12 « Roadshow » (jury final, A_REVISER 6,65)

Mesures : `/tmp/.../consultants-gestion-rf2/mesure.mjs` (Playwright, port 5502, 1440×900, 1024×768, 390×844), journaux
`.logs/consultants-gestion-d12-rf2-*.log`. Contrôle final : `qa/controle-revision.json` → **0 FAIL, 5 WARN** (page-pauvre des
cinq fiches courtes, 244 à 288 mots pour un seuil de 300 ; elles étaient à 202-221 avant cette passe).

| # | Niveau | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | Méta-discours du registre (/etudes-de-cas) | **fait, en partie** | Phrase « Le registre reprend… » retirée ; h2 et lien du haut = « 28 opérations accompagnées » ; `reprend les|publiées` absent du texte de la page. « Opérations 2026 » **non appliqué** : `annee` vaut 2026 partout parce que c'est l'année de collecte (`a-demander-au-client.md`, lignes 20 et 54) ; l'afficher inventerait une date. |
| 7 | F0 | Un seul type par opération | **fait** | `typeDe()` (metier.ts) lit le type au registre par le titre : Solidfog = « Rapprochement », Omega Group = « Rachat par la direction » (tête de carte, fiche « Type », groupes de l'index). `referencesDe()` écarte d'une fiche les dossiers d'un autre type : /expertises/cession/ liste 4 dossiers (Fidusud, Yvelec, Synaco, Denis), plus Omega ni Solidfog. |
| 8 | F1 | Index des dossiers au téléphone | **fait** | `nav.index-cas` sous « Dossier après dossier », visible sous 768 (display grid à 390, none à 1024/1440) : 9 ancres numérotées + lien « 28 opérations accompagnées », cibles de 44 px. |
| 9 | F1 | Route sur dossiers, fiches de conseil, méthode | **fait** | 9 routes `planche__route--cas` (déroulé de la mission parcouru jusqu'à sa dernière étape, légende « Mené jusqu'au bout : n étapes sur n, conventions ») ; fiches de conseil : section « Sa place sur la route des autres missions » (planches d'étape avec l'étape allumée dans le déroulé cession/acquisition/levée/transmission, ou le sujet dans le conseil financier) ; /cabinet : méthode passée dans le composant `Rangee` (`#methode [data-rangee]` présent). |
| 10 | F1 | Ardoise sur ardoise, corps, composition | **fait, en partie** | Fiches sans déroulé : « Ce que couvre la mission » sur ivoire (`section--claire`) ; corps porté à 21 px à 1440 (`--t-texte` max 1,3125 rem) ; composition dominante = rangée des places sur la route. Pas de refonte des autres pages intérieures. |
| 11 / 5 | F2 / F3 | « Au premier échange » et « Le fil de la mission » identiques | **fait** | Les deux blocs retirés des fiches (`echange: false` mesuré) ; une phrase sous les actions dit ce qu'est l'entretien ; un lien « La méthode du cabinet, en 5 temps » ; à la place : dossiers typés et compte du registre (« 15 opérations de ce type accompagnées »), routes de place. Associé référent non affiché : donnée absente (déjà demandée au client). |
| 12 | F2 | Panneaux « 2009 », « 07 Bureaux », « 03 Parties » | **fait** | /cabinet : « 11 Consultants », route = une colonne par personne, fondation 2009 rendue à la fiche signalétique ; /contact et /proposition : « 01 Premier contact », route de la méthode (temps 1 sur 5 allumé), texte du cabinet sur le premier contact ; la liste des bureaux qui répétait les fiches est retirée du panneau. |
| 13 | F2 | Publications sans lien | **fait (retrait)** | Bloc retiré de /cabinet (`#publications` absent) : le dossier n'a l'adresse que d'un article sur quatre. |
| 14 | F2 | Année des chiffres | **fait, en partie** | « 23 transactions M&A réalisées en 2025 » sur /cabinet et /etudes-de-cas (comme l'accueil). Période du registre non écrite : inconnue (même raison qu'en 1). |
| 15 / 6 | F2 / F3 | Textes qui décrivent la mise en page | **fait** | /cabinet : phrase des publications retirée avec le bloc, « une fiche chacun » → « L'équipe : 11 consultants, analystes et stagiaires compris » ; /etudes-de-cas : « rangées par type » retiré ; 404 : « Vous cherchiez peut-être une expertise (cession, acquisition, levée de fonds), un dossier que nous avons accompagné ou l'un de nos bureaux. » |
| 16 | F2 | Fiche entière au premier écran de l'accueil | **fait à 1440 et 390, presque à 1024×768** | Bas de « Pour vous » de la planche 01 : 1440×900 977 → 800 px ; 390×844 893 → 753 px ; 1024×768 982 → 799 px (31 px sous le pli). h1 resserré (reste le plus grand texte : 86,6 px), marges du titre réduites. `apercu.png` recopié. |
| 17 | F2 | Cartes d'équipe étirées | **fait** | `align-items: start` (hauteurs 354 à 833 px à 1440, plus de vide sous les textes courts) ; les trois personnes sans parcours au dossier ferment la grille. |
| 18 | F2 | Douze carrés au téléphone | **fait** | Sous 768 : compteur « 01 / 12 » (`rangee__compte` block, index none, mesuré à 390). |
| 19 | F2 | Proposition ou entretien | **fait** | Phrase `.note-actions` sous la paire sur les fiches, /expertises et le bloc entretien de l'accueil. |
| 2 | F2 | /expertises et /cabinet en grilles | **fait, en partie** | /cabinet : méthode en rangée signature. /expertises reste en grille : la révision 1 l'y a mise à la demande du jury 1 ; les routes de place portent maintenant la signature sur les fiches. |
| 21 | F3 | Biographie collée au portrait | **fait** | Écart portrait → résumé 12 px à 390, 1024, 1440. |
| 23 | F3 | Contraste « JM Stassart » | **vérifié** | Aucun WARN de contraste dans le contrôle final (artefact du pas de défilement sous l'en-tête collant). |
| 3 | F3 | Rien ne dépasse à 1440 sur /etudes-de-cas | non fait | F3 hors budget. |
| 4 | F3 | /proposition en trois parties d'un bloc | non fait | F3 hors budget ; le formulaire du socle n'est pas découpé. |
| 20 | F3 | Place de « Précédent / Suivant » | non fait | Les placer au-dessus sous 1024 repousserait la fiche sous le pli (correction 16). |
| 22 | F3 | Bande grise sous le pied en mouvement réduit | non fait | Non reproduit dans cette passe. |

Fichiers : `src/data/metier.ts`, `src/pages/etudes-de-cas/index.astro`, `src/pages/expertises/[id].astro`,
`src/pages/expertises/index.astro`, `src/pages/cabinet.astro`, `src/pages/contact.astro`, `src/pages/proposition.astro`,
`src/pages/404.astro`, `src/pages/index.astro`, `src/styles/base.css` (bloc « Révision finale 2 »), `apercu.png`.
