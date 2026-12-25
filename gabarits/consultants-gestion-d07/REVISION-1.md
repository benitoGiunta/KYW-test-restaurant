# Révision 1 · consultants-gestion-d07 (verdict A_REVISER, note stricte 6.65)

Mesures : scripts maison dans le scratchpad (`mesure.mjs` : bandes au repos et clic sur « Acquisition » à 1440×900, 1024×768,
768×1024, 390×844, normal et réduit ; `m3.mjs` : /cabinet, /etudes-de-cas, /expertises/cession). Build OK.
controle-gabarit : **0 FAIL**, 13 WARN (phrases-copiees-accueil 12, image-surdimensionnee 1) → `qa/controle-revision.json`.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F2 | Bande ouverte + trois filets dans l'écran | fait | Filets de 44 px nommés ; ≥1200 px : bande en deux colonnes (question + suite / entretien serré en 2 colonnes) ; <1200 px : le formulaire reste en bas, prérempli, bouton « Demander un entretien sur cette situation » ; cadrage sous l'en-tête après le clic. Dernier filet en bas : 1440×900 → 854 ≤ 900 ; 768×1024 → 902 ; 390×844 → 840 (bande ouverte 613 px au lieu de 1443/1807/2047). Reste 1024×768 : 808 > 768 (40 px). Réduit : même cadrage (recalage à l'image suivante). |
| 2 | F2 | Aplat bleu vide à gauche | fait | La question passe dans la colonne de gauche au-dessus du déroulé ; formulaire en colonne droite dès le haut de la bande ; suite 312→734, formulaire 179→734 (1440). |
| 3 | F2 | Questions plus grandes, sous le h1 | fait | 51,8 px à 1440 (h1 72), 24,5 px à 390 (h1 32), 41 px à 1024. Dans la bande ouverte : 40 px max. |
| 4 | F3 | Bandes égales au repos | fait | 142/142/142/142 (1440), 141×4 (390), 119×4 (1024). |
| 5 | F3 | Grille d'équipe /cabinet | fait | Cartes portrait 9 rem + texte, 2 colonnes à 1440 ; voir 10 et 19. |
| 6 | F3 | Associés : 3 portraits sur 4 colonnes | fait | Grille de 3 colonnes à toutes les largeurs (plus d'orphelin à 390). |
| 7 | F3 | Numéro masqué sous 1280 | non fait | En-tête du socle trop serré à 1024 (déjà corrigé en phase 3) ; le numéro est dans la fiche (« Par téléphone ») et dans le bandeau d'appel. |
| 8 | F3 | 11 WARN phrases copiées | non fait | Voulu (questions mot pour mot, mentions du socle) ; 12 WARN désormais (ligne « qui a repris quoi » partagée accueil / études de cas). |
| 9 | F1 | « Premier contact » sans texte | fait | Texte lu dans `methode[].description` des données (« Que vous soyez déjà bien avancé… ») : le gabarit ne lisait que sa table ETAPES. |
| 10 | F1 | Portraits inégaux /cabinet | fait | Même cadre pour tous : 144 px à 1440 (mesuré, une seule largeur), 112-116 px à 390, sous la plus petite largeur_max (200). |
| 11 | F1 | 9 cas ouverts | fait | `details` fermés (0 ouvert sur 9), ligne « qui a repris quoi » dans le summary (phrase du résultat mot pour mot, sinon titre), sommaire par situation en tête, ancre qui rouvre (chargement + hashchange). Page 4060 px à 1440. |
| 12 | F1 | Liserés sans libellé après clic | fait | Filets de 44 px avec le nom visible, cliquables (survol : 52 px + « · changer de situation ») ; « Revoir les quatre situations » placé juste sous le h1, au-dessus des bandes. |
| 13 | F1 | Héros des fiches recopiés | fait | `famille.texte` et `approche[1]` retirés des héros ; accroche propre aux 4 situations (enjeu + premier geste). Aucun délai chiffré (consigne 3 : aucune durée, donnée absente). |
| 14 | F1 | Tout daté 2026 | fait | Les années sont vraies (articles publiés en 2026, `dossier.md`) mais identiques : retirées des lignes ; une seule mention « publiées par le cabinet en 2026 » sous le registre et dans le chapeau des études de cas. |
| 15 | F2 | Section noire vide après clic | fait | Colonne vide masquée (`:empty`), section en une colonne avec « Appeler » + « Écrire au cabinet », à la couleur de la situation. |
| 16 | F2 | Le choix suit la page | fait | `html[data-choix]` : histoire de la situation encadrée à sa couleur, autres à 50 %, bandeau d'appel à la couleur (mesuré : `contact=acquisition`, 3 histoires `est-autre`). Ouverture : l'entretien entre d'abord (120 ms puis cascade de 50 ms). Associé référent non fait : aucune donnée ne relie un associé à une situation. |
| 17 | F2 | « Des dirigeants passés par là » | fait en partie | Quatre colonnes égales, une par situation, avec client, secteur et issue (Yvelec pour la cession, décrite comme transmission). Transmission familiale : aucun cas publié (Yvelec est repris par deux tiers, pas par la famille) → tuile qui le dit et mène à la fiche ; rien d'inventé. |
| 18 | F2 | Moitié droite vide des héros | fait (fiches) | Fiches : colonne de données (opérations au registre, histoires à lire, premier entretien, téléphone ; famille de services pour le conseil). /contact et /proposition non retouchés (plafond de réponses). |
| 19 | F2 | Biographies inégales | fait | Première phrase du parcours visible, le reste replié (« Le parcours de… »), téléphone, e-mail, LinkedIn. |
| 20 | F2 | « Chiffre déclaré par le cabinet » | fait | Libellé coupé avant « classement » : « 23 transactions M&A réalisées » + légende « Source : Classement FUSACQ 2025 (…) » (accueil, études de cas). |
| 21 | F2 | Registre en titres de communiqués | fait en partie | Tableau Opération / Secteur / Rôle du cabinet / Histoire (7 liens vers les cas sur la cession), « ! » retirés. Colonne repreneur non faite : pas de champ dans les données, la tirer des titres serait une interprétation. |
| 22 | F2 | Libellés minuscules | fait | `--t-petit` 15 px, noms des bandes 17 px, secteurs 16 px, légendes 15 px. |
| 23 | F2 | Transition entre pages | fait | View Transitions inter-documents : la bande ouverte (nom posé au clic sur « Tout sur… ») et les bandes voisines deviennent `.ouverte` de la fiche (500 ms, même courbe) ; aucune en mouvement réduit. Non capturée en vol (Chromium headless). |
| 24 | F3 | Méthode 4+1 / 3+2 | fait | Liste numérotée verticale sous 1200 px (titre / texte), une colonne sous 600. |
| 25 | F3 | « reconnue pour » / titre passe-partout | fait | Majuscule en tête des atouts ; titre « Les 11 personnes qui suivent votre dossier ». |
| 26 | F3 | Portrait orphelin, cas bancals à 768 | fait | 3 colonnes de portraits ; histoires en grille auto (4 / 2 / 1). |
| 27 | F3 | « − » seul sur sa ligne | fait | Summary en grille, signe en colonne 2 de la première rangée. |
