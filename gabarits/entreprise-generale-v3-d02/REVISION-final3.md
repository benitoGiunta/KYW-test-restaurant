# Révision finale 3 · entreprise-generale-v3-d02 « Cadres emboîtés » (jury final p3, A_REVISER 6,45 — 26/12/2026)

Verdict recopié dans `JURY-final3.md` (numéros ci-dessous = ordre du verdict).

## Arbitrages
- **#1 (F1, épinglage et états du cahier) contre #10 (F1, « afficher d'emblée la composition alignée ») et #11 (F1,
  écartement qui finit hors champ, « le supprimer »)** : l'écartement (chevauchement au repos, `animation-timeline`) est
  **supprimé** ; les trois cadres sont **alignés d'emblée** sur les trois colonnes de services (léger escalier de
  0 / 0,75 / 1,5 rem, écho du cahier), sans recouvrement. L'épinglage du cahier est tenu par une **scène collante**
  (≥ 900 × 680 px, mouvement non réduit) : 90 svh de course (plafond 120 vh), **deux états de 45 svh**, repère « 1 / 2 ».
  Ce qui change (R4 : une information nouvelle) : chaque cadre montre la photo propre d'un service de sa famille, puis de
  l'autre ; le service montré est souligné de la couleur de sa famille ; les trois colonnes basculent en escalier
  (retards 0 / 0,12 / 0,24 s). Le même échange suit le survol et le focus d'un service (toutes largeurs). Au téléphone
  (390, 360) : la photo suit le service qui passe au centre de l'écran (chorégraphie tactile du cahier). Mouvement réduit :
  premier état, échange au survol/focus sans transition. L'état « emboîté » du cahier n'est pas repris : #10 (F1) l'interdit
  au premier écran.
- **#12 (F1, envoi direct avec ajout de photos)** : **non fait**. Aucun service d'envoi dans le socle (garantie du
  `Formulaire` : brouillon mailto, aucune donnée transmise à un tiers depuis une maquette) ; la forme de repli de la passe 2
  reste (« Ouvrir l'e-mail », « Copier ma demande », « Appeler » au même niveau). Un envoi réel relève de la mise en ligne
  du client (adresse de réception, hébergement des pièces jointes), pas du gabarit.
- **#15 / #7 (commune, année, durée, demande du client)** : `null` au dossier, rien inventé ; déjà dans
  `client/a-demander-au-client.md` (point 1).
- **#8 (F3, photo d'ouverture du cahier `garage-piscine-05`)** : non repris ; la passe 2 a ouvert sur un ouvrage fini
  d'un autre type (F1 R10). Au repos : annexe bardée (fini), grange en isolation, terrasse en dalles (fini).
- **#18 (déroulé propre à chaque service, avec photo ou schéma)** : les étapes de `site.methode` sont communes au dossier
  (aucune étape par service n'existe) ; partiel, voir tableau.

## Corrections
| # | Niv. | Fait | Preuve |
|---|---|---|---|
| 9, 2 | F0/F2 | **Fait.** 404 : `.pile` en conteneur, h1 `min(3.5rem, 9cqi)`, `overflow-wrap: normal`, `hyphens: manual`. | 404 à 1024 : 1 ligne (h 48 / lh 47,8, 41,6 px), scrollWidth = largeur ; à 390 : 1 ligne |
| 1 | F1 | **Fait** (voir arbitrage) : scène collante 90 svh, deux états, repère « n / 2 », échange au centre de l'écran au téléphone. | Playwright : à 1440 défilé 540 px → repère « 2 », photos construction-neuve / toiture-facade / interieur, haut des cadres 349/361/373 (inchangé : collant), bas du dernier service 868/900 ; 1366 (461 px) et 1280 (480 px) idem ; 390 et 360 : service au centre → sa photo |
| 10, 3 | F1/F2 | **Fait.** Cadres alignés d'emblée sur les colonnes, jusqu'à la marge droite, 0 recouvrement. | 1440 : cadres 48-470 / 509-931 / 970-1392 = colonnes 48-470 / 509-931 / 970-1392 ; 1366 : 34-442 / 479-887 / 924-1332 = colonnes ; chevauchements 0 (1440, 1366, 1280, réduit, 390, 360) |
| 11, 26 | F1/F2 | **Fait** : écartement supprimé ; l'interaction de remplacement montre une photo par service, photos et familles visibles ensemble pendant toute la course. | idem #1 |
| 12 | F1 | **Non fait** (voir arbitrage). | — |
| 24 | F1 | **Fait en partie** : plan papier #EFEADF derrière la rangée des cadres (relief sans débordement : `box-shadow` + `clip-path`), cadres ombrés sur deux plans, déroulé des pages service sur sable (plus d'aplat noir répété), vignettes liées sans cadres épais, puces de filtre pleines. | capture 1366 (`apercu.png` à 1440) |
| 13 | F2 | **Fait.** h1 sur toute la largeur (2 lignes à 1440, 1366, 1280), chapeau et boutons en rangée sous lui (bas du h1 211 → rangée 230-318 à 1440). | mesure |
| 14 | F2 | **Fait.** Chaque service a sa photo (`PHOTO_SERVICE`) : extensions → annexe-05, toiture/façade → transformation-08 (toiture neuve), la même sur l'accueil et sur /services/ ; l'annexe n'illustre plus deux services. Vignettes d'accueil dédoublonnées (salle de bain → sanitaire-04, terrasses → terrasse-03). | chantiers.ts, index.astro |
| 15, 7 | F2/F3 | **Partiel.** Résumé du service (donnée) ajouté au bloc « Le service concerné » et appel au devis en tête ; reste 211 mots (WARN), commune/année/durée null. | controle-revision.json |
| 16 | F2 | **Fait.** « Il appartient à la famille… » → « Un même projet passe souvent aussi par [services voisins]. » ; « Ce chantier relève du service… Voici les postes » → résumé du service + « Les mêmes équipes prennent aussi en charge : ». | grep : 0 |
| 17, 4 | F2/F3 | **Fait.** h1 mobile 28 px (plancher du contrôle), graisse 700, approche -0,035 em : 3 lignes à 390 et 360 (6 avant) ; le titre exact du cahier est gardé, deux-points accolé par l'insécable. | mesure h1lignes 3 / 3 |
| 18 | F2 | **Partiel** : sur les pages service, le déroulé quitte le grand aplat noir (fond sable) et garde les textes par service de `services-textes.ts` ; pas d'étape propre ni de schéma (donnée absente). | services/[id].astro |
| 25 | F2 | **Fait en partie** : premier écran à un h1, un chapeau, deux boutons, trois photos ; plus de suite flottante. | capture |
| 5 | F3 | **Fait.** Débordement de 1 px à 360 : mot « Construction » plus large que la colonne ; colonnes 5/7 sous 900 px et nom de service à 16 px. | scrollWidth 360 à 360, 390 à 390 |
| 19 | F3 | **Fait.** Lien de service en lien discret (filet de couleur + flèche), bouton « Demander un devis » dans l'en-tête de fiche. | [slug].astro |
| 20 | F3 | **Fait.** Étapes inactives de la séquence à 72 % (42 % avant). | index.astro |
| 22 | F3 | **Fait en partie** : puces à largeur naturelle, actif en encre pleine ; indice de défilement à 390 non ajouté. | realisations/index.astro |
| 23 | F3 | **Fait.** Cadres colorés des « Réalisations proches » retirés, ombre seule. | [slug].astro |
| 6 | F3 | **Non fait** : toutes les photos des combles (renovation-01/03/05, transformation-07) sont floues ; à demander au client. | actifs.json |
| 21 | F3 | **Non fait** (en-tête du socle, une ligne ne suffit pas). | — |
| 8 | F3 | **Non fait** (voir arbitrage). | — |

## Fin
- Build `scripts/build-site.mjs`, élagage, `controle-gabarit` sur 20 pages → `qa/controle-revision.json` (résultat
  ci-dessous). `apercu.png` remplacé (haut de l'accueil à 1440). Serveur 6362 arrêté.
- **Contrôle : 0 FAIL, 2 WARN** (cliche-metier, justifié depuis la phase 1 ; page-pauvre annexe-bois-terrasse 211/250,
  données null). Un FAIL intermédiaire `h1-accueil` @390 (h1 à 20,9 px < 28) levé en passant le h1 mobile à 28 px graisse
  700 ; un WARN `mouvement-reduit-invisible` (photos du second état en opacité 0) levé par `visibility: hidden` en
  mouvement réduit.
- Reste pour une passe suivante : #12 (envoi réel, hors maquette), #6 (photo nette des combles), #21 (services dans le
  menu mobile), indice de défilement des filtres à 390, déroulé propre à chaque service (donnée), relance de la planche
  des héros et de la matrice (photos d'ouverture changées).
