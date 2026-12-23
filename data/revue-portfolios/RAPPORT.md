# Revue des portfolios : problèmes généraux et modifications de l'agent de création

Date : 23/12/2026. Périmètre : 60 gabarits (15 entreprise générale, 15 avocats, 15 installation électrique, 15 restaurants), 12 inspections par lots de 5, 4 revues transversales et un audit du processus (`agents/portfolio-creation/`). Sources détaillées : `data/revue-portfolios/inspection-*.json`, `transversal-*.json`, `processus.json`. Version machine de ce rapport : `data/revue-portfolios/synthese.json`.

## 1. Synthèse

- **1183 constats retenus** après contre-expertise (16 F0, 238 F1, 607 F2, 322 F3), sur 1 196 relevés. Chacun est rattaché à au moins un des **23 problèmes généraux** ci-dessous (aucun isolé).
- **Notes strictes** (échelle Awwwards, inspection) : entreprise générale 6,4, installation électrique 6,3, avocats 6,1, restaurants 5,4 (min 4,5, max 7,0). Les jurys internes avaient estimé les mêmes gabarits entre 8,0 et 8,7 : l'écart vient d'un jury qui s'auto-notait.
- **La technique de base est saine partout** : 0 erreur console, 0 lien ou ressource en 404, noindex, mention KYW et pied présents. Les défauts sont ailleurs : véracité, adéquation au client, photos, pages intérieures, mobile, finition.
- **Le diagnostic en une phrase** : l'agent sait construire des premiers écrans variés, mais il comble les trous du dossier client en inventant, montre ses notes de travail au prospect, ne vérifie ni ne réécrit les données, ne trie pas les photos, laisse les pages intérieures au socle, et se juge lui-même sans contrôle automatique bloquant.
- **Cinq changements font l'essentiel du gain** (P0) : une charte de véracité « null = bloc absent » contrôlée par script ; une étape 1b de vérification et normalisation des données ; une étape 1c d'imagerie (`actifs.json`) ; `scripts/controle-gabarit.mjs` + `capture-gabarit.mjs` à 0 FAIL avant tout jury ; un jury en trois appels séparés (preuves, critique d'un autre modèle, verdict calculé sur la note stricte).

## 2. Chiffres

| Collection | Note stricte moyenne | Min | Max | Meilleur | Plus faible |
| --- | --- | --- | --- | --- | --- |
| entreprise-generale | 6,45 | 5,5 | 7,0 | entreprise-generale-d15-maison-par-maison (7,0) | entreprise-generale-d13-appareil-de-briques (5,5) |
| installation-electrique | 6,29 | 5,8 | 6,7 | installation-electrique-d10 (6,7) | installation-electrique-d06 (5,8) |
| avocats | 6,12 | 5,5 | 6,6 | avocats-d06 (6,6) | avocats-d12 (5,5) |
| restaurants | 5,43 | 4,5 | 6,5 | braise (6,5) | ardoise (4,5) |

Constats retenus par collection : restaurants 319, avocats 291, installation-electrique 279, entreprise-generale 264, processus 30.

| Problème | Priorité | Constats | F0 | F1 | F2 | F3 | Gabarits touchés (explicites) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| G02 Les notes de travail et le vocabulaire de vérification sont affichés au prospect | P0 | 180 | 9 | 70 | 75 | 26 | 59 |
| G04 Données client recopiées brutes : aucune passe de vérification ni de rédaction | P0 | 178 | 2 | 39 | 100 | 37 | 58 |
| G01 Les trous du dossier client sont comblés par des faits inventés | P0 | 146 | 7 | 65 | 65 | 9 | 57 |
| G08 Photos choisies sans contrôle de sujet, de qualité ni de définition | P0 | 106 | 1 | 29 | 66 | 10 | 57 |
| G07 Des défauts mesurables passent faute de contrôle automatique bloquant | P0 | 63 | 2 | 16 | 23 | 22 | 43 |
| G03 Directions et segments que le client de référence ne peut pas démontrer | P0 | 52 | 2 | 19 | 27 | 4 | 43 |
| G06 Le jury ne filtre pas : auto-notation, barre mal calibrée, boucle qui s'arrête trop tôt | P0 | 36 | 2 | 16 | 14 | 4 | 18 |
| G16 Premier écran et parcours de conversion mal servis | P1 | 153 | 2 | 27 | 94 | 30 | 56 |
| G10 Pages intérieures pauvres, interchangeables ou copiées de l'accueil | P1 | 140 | 0 | 22 | 94 | 24 | 59 |
| G15 Signatures fragiles : états intermédiaires, scroll confisqué, image fixe illisible, mobile sacrifié | P1 | 122 | 0 | 33 | 56 | 33 | 54 |
| G14 Mobile et tablette sans modèle d'en-tête ni de navigation | P1 | 113 | 0 | 19 | 57 | 37 | 57 |
| G05 La typographie française n'est pas traitée au niveau du socle | P1 | 94 | 0 | 11 | 40 | 43 | 57 |
| G12 Images non responsives et pages trop lourdes | P1 | 84 | 0 | 7 | 52 | 25 | 58 |
| G13 Formulaires sans contrat commun : champs manquants, mailto muet, promesses impossibles | P1 | 83 | 1 | 16 | 46 | 20 | 59 |
| G11 Le socle impose le même moteur de mouvement, loader et rideau à toutes les directions | P1 | 69 | 1 | 2 | 32 | 34 | 50 |
| G09 La collection se lit comme un seul site décliné : actifs et codes visuels non répartis | P1 | 65 | 1 | 13 | 39 | 12 | 53 |
| G20 La mémoire et le contrat entre étapes ne bouclent pas | P1 | 39 | 0 | 13 | 21 | 5 | 27 |
| G19 Galerie et hub : libellés faux, vignettes périmées, pitchs de cahier | P1 | 37 | 0 | 10 | 23 | 4 | 18 |
| G23 Les actifs manquants sont remplacés par des substituts visibles | P1 | 28 | 1 | 4 | 17 | 6 | 29 |
| G21 Composants de données du socle restaurant faux (horaires, statut d'ouverture) | P1 | 16 | 1 | 8 | 5 | 2 | 13 |
| G17 Accessibilité de détail non mesurée sur tous les états | P2 | 135 | 0 | 14 | 62 | 59 | 54 |
| G18 Retours au vocabulaire générique et micro-typographie trop petite | P2 | 107 | 1 | 13 | 55 | 38 | 51 |
| G22 SEO et métadonnées par défaut du socle | P2 | 67 | 2 | 7 | 11 | 47 | 53 |

Un constat peut relever de 1 à 3 problèmes (rattachement par motif, sinon par aspect) : la colonne Constats ne s'additionne pas. 96 constats sont rattachés par leur aspect faute de motif reconnu ; le détail est dans synthese.json (`rattachements`).

## 3. Problèmes généraux

### G02 · Les notes de travail et le vocabulaire de vérification sont affichés au prospect (P0)

**Ampleur** : 180 constats (F0 9, F1 70, F2 75, F3 26), 59 gabarits nommés, collections : restaurants 63, installation-electrique 46, entreprise-generale 35, avocats 33, processus 3.

**Ce qu'on voit** : « à confirmer », « à compléter », « à préciser par le cabinet », « illustratif », « non publié », « Commune et année non publiées », « une façon KYW de présenter », « Texte de maquette, à valider par Dyvelec », « PHOTO À FOURNIR », « formulaire de démonstration », jusqu'à 42 et 57 badges « exemple » par page, souvent dans les h2 et h3. Le site se désavoue lui-même et a l'air inachevé ; dans d14 ou d13 les « aveux de manque » remplacent le contenu.

**Exemples et preuves** :
- `IE2-d09-001` (installation-electrique-d09, F1) : Fuite de l'agence dans le texte client : sous-titre du hero « Découpage en quatre lots : une façon KYW de présenter les travaux. Votre devis suit votre chantier. » Le…
- `IE3-d14-003` (installation-electrique-d14, F1) : Les aveux de manque s'empilent : « Commune et année non publiées sur le site de l'entreprise » répété en bleu sous 11 des 12 réalisations. « Ce que commandent K1 et K2…
- `EG3-d11-005` (entreprise-generale-d11-carnet-de-chantier, F1) : Une note interne est montrée au prospect : « Déroulé indicatif d'un chantier, sans délais : chaque projet a le sien. Étapes 02 et 04 : selon l'entreprise ; les autres…
- `AV3-c01` (tous (d11-d15), F1) : Mentions « à préciser par le cabinet » affichées telles quelles au prospect : le site a l'air inachevé.
- `RE3-VG-083` (verger, F1) : Placeholders visibles : FAQ « Les enfants sont-ils les bienvenus ? EXEMPLE » avec la réponse « Réponse à compléter par le restaurant » ; « producteurs à communiquer » ;…
- `IE3-d15-003` (installation-electrique-d15, F1) : Méta-textes visibles sur l'accueil : « Texte de maquette, à valider par Dyvelec. » (section chapelle), « Répartition illustrative : les prestations citées sont celles…

**Cause racine** : La règle de 06 impose « une marque visible là où elle s'affiche » pour chaque sous-donnée ; directions.json impose en clair « aucune certification connue : à confirmer » (IE-d01-006) ; le socle place le composant Exemple.astro dans les titres ; rien n'interdit le méta-discours. Le dépôt a pourtant un outil qui détecte ces libellés (scripts/scan-brouillon.py), mais il ne couvre que dist/<slug>/<variante>/ et l'agent portfolio ne l'appelle jamais.

**Où dans l'agent** : roles/06-gabarit.md (Une donnée, un drapeau ; Données d'exemple en rouleau), roles/04-directions.md (texte de conversion et de garanties), socle _socle-<slug> (Exemple.astro), roles/09-revue-collection.md (honnêteté sur 3 gabarits), scripts/scan-brouillon.py non branché.

**Modification** : 1) Dans 06 : « Aucun texte visible ne parle du site, de la maquette, de la vérification ou des données (lexique interdit : à confirmer, à compléter, à préciser, à valider, illustratif, exemple, non publié, non communiqué, publié, démonstration, maquette, KYW hors pied). La seule mention est celle du pied KYW. » 2) Exemple.astro supprimé du socle ; si un bloc vient d'exemples.json, une seule mention discrète par section, jamais dans un titre, 2 au plus par page. 3) Étendre scripts/scan-brouillon.py à `dist/gabarits/<slug>-<id>/` (paramètre --gabarit) et l'appeler depuis controle-gabarit.mjs : FAIL au premier libellé hors pied KYW. 4) 09 : contrôle d'honnêteté sur les 15 gabarits par script, plus sur un échantillon.

### G04 · Données client recopiées brutes : aucune passe de vérification ni de rédaction (P0)

**Ampleur** : 178 constats (F0 2, F1 39, F2 100, F3 37), 58 gabarits nommés, collections : avocats 73, installation-electrique 46, entreprise-generale 29, restaurants 26, processus 4.

**Ce qu'on voit** : Coquilles et casse du site source (« mise oeuvre », « Finacier », « Cour d'assise », « Victime d'un Accident »), phrases tronquées au deux-points ou sans antécédent (« Si tel est le cas… » dans les 15 gabarits avocats), phrase interdite par le dossier (« centre de Namur, à quelques pas du Palais » dans 5 gabarits), rôle « collaborateur » non accordé, FAQ à la troisième personne, « je » mêlé au « nous », engagements en doublon, légendes = titres, forfait à 55 € qui inclut un remplacement de tableau, dates d'équipe mal assemblées, même accroche copiée partout au lieu d'être réécrite dans la voix de la direction.

**Exemples et preuves** :
- `TAV-007` (transversal (d01, d04, d10, d13, d15), F1) : La phrase « idéalement située dans le centre de Namur à quelques pas du Palais de Justice », que dossier.md interdit explicitement (adresse réelle : Route de…
- `TAV-008` (transversal (15 gabarits), F2) : La phrase orpheline « Si tel est le cas, il vous suffit de communiquer à votre assureur le nom… » (suite d'une question absente) figure dans les 15 gabarits (11 pages…
- `AV-d01-003` (avocats-d01, F1) : La page Contact affiche « L'association HEGER est idéalement située dans le centre de Namur à quelques pas du Palais de Justice », phrase que le dossier client interdit…
- `AV3-c03` (tous (d11-d15), F1) : « collaborateur » au masculin pour des avocates, et lignes de parcours « Collaborateur au sein du cabinet depuis 1989 » (Bayet) ou « depuis 2024 » (van Helleputte).
- `IE2-d06-003` (installation-electrique-d06, F1) : Bloc « Les engagements » recopié brut : « Transparence des tarifs » puis « Transparence » (doublon), « Une approche 100 % personnalisée » → « Nous adaptons la puissance…
- `IE3-d12-008` (installation-electrique-d12, F2) : Le forfait « Réparation & rénovation, à partir de 55 € HTVA » liste « Remplacement tableau électrique » : le visiteur comprend qu'un remplacement de tableau coûte 55 €.…

**Cause racine** : L'étape 1 (sonnet medium) collecte sans relecture et personne ne vérifie donnees.json avant la construction (PR-011) ; le texte interdit reste dans un champ affichable (acces.texte_client) ; le socle copie les chaînes dans site.ts ; aucun rôle « rédacteur » entre données et construction ; la leçon du 23/12 (06) demande à chaque constructeur de corriger lui-même : 15 corrections divergentes au lieu d'une.

**Où dans l'agent** : roles/01-client-reference.md, workflow.js (pas d'étape 1b), étape 5 socle (prompt d'une ligne), roles/06-gabarit.md (leçon 23/12 sur les extraits), roles/09-revue-collection.md.

**Modification** : 1) Nouvelle étape 1b `roles/01b-verification-donnees.md` (opus high, une instance) entre client et collecte : relecture mot à mot contre site-actuel/, correction orthographique et de casse, phrases complétées sans rien inventer ou retirées, accord des rôles au genre, voix unifiée (« nous »), dédoublonnage des engagements et forfaits, vérification de la cohérence des forfaits, champs `*_texte_client` interdits retirés de donnees.json et copiés dans `client/interdits.txt`, écriture de `exemples.json` (G01) et de `a-demander-au-client.md`. Sortie : donnees.json normalisé + `client/VERIFICATION.md`. 2) Dans 06 : « Chaque texte affiché est réécrit dans la voix de la direction (accroche, chapôs, intertitres) ; seules les données factuelles sont reprises telles quelles. » 3) controle-gabarit.mjs : FAIL si une ligne d'interdits.txt apparaît dans dist/, si une phrase visible se termine par « : » sans liste, si une phrase de plus de 40 caractères est identique dans 3 gabarits ou plus de la collection (contrôle de collection).

### G01 · Les trous du dossier client sont comblés par des faits inventés (P0)

**Ampleur** : 146 constats (F0 7, F1 65, F2 65, F3 9), 57 gabarits nommés, collections : restaurants 62, entreprise-generale 34, avocats 26, installation-electrique 23, processus 1.

**Ce qu'on voit** : Quand un champ de donnees.json vaut null (commune, année, surface, durée, délai de réponse, visite gratuite, frais de déplacement, consignes, e-mail, avis, producteurs, géolocalisation, langues), le gabarit fabrique une valeur plausible et la marque « exemple ». Les valeurs sont inventées gabarit par gabarit, donc contradictoires (réponse sous 2, 3 ou 5 jours ; Abords 2 mois ou 3 semaines ; Annevoie 2023 ou 2024), et touchent aux promesses commerciales, aux personnes réelles (citations des chefs, dates d'équipe) et aux chiffres. Un prospect lit des faits faux sur sa propre entreprise.

**Exemples et preuves** :
- `EG3-d13-001` (entreprise-generale-d13-appareil-de-briques, F0) : Les fiches de réalisation affichent commune, année, surface, durée, budget, architecte et contrainte inventés : « Rénovation · Namur · 2023 · 60 m² · 3 semaines », «…
- `EG3-d12-003` (entreprise-generale-d12-maison-thermique, F1) : Délai de réponse inventé « Sous trois jours ouvrables » avec un badge « délai d'exemple », alors que devis.delai_reponse vaut null ; d13 affiche « cinq jours ouvrables »…
- `IE2-d10-001` (installation-electrique-d10, F1) : Engagement commercial inventé : « Déplacement : Compris dans le tarif de départ [illustratif] » (accueil, Services) alors que donnees.urgence.frais_deplacement = null et…
- `RE3-QM-049` (quatre-mains, F1) : Citations inventées attribuées à des personnes réelles : « On cuisine à deux parce qu'on a appris à deux… » (Damien), « Un menu unique, c'est une promesse… » (François)…
- `AV-d01-001` (avocats-d01, F1) : Carte d'équipe : « Avocat associé depuis 2013 » pour G. de Fauconval alors qu'il est associé depuis 2018 (inscrit en 2013) ; la fiche de la même personne dit « Avocat…
- `RE-affiche-009` (affiche, F1) : Adresse e-mail inventée « bonjour@lespotesaufeu.be (EXEMPLE) » dans le pied de chaque page, avec un lien mailto: actif, et bouton « ÉCRIRE » sur la page réservation : le…

**Cause racine** : Le processus pousse à inventer : roles/06-gabarit.md phase 1, point 4 exige un gabarit « pleinement illustré » et de compléter les `donnees_exemple_necessaires` du cahier ; roles/04-directions.md demande ce champ à chaque direction ; roles/01-client-reference.md dit que « les gabarits le compléteront par des données d'exemple marquées » ; la règle « Une donnée, un drapeau » de 06 autorise l'invention dès lors qu'elle porte une pastille. Aucun registre commun, aucune liste de ce qui ne s'invente jamais (sauf récompenses et chiffres clients), aucun contrôle qui confronte dist/ à donnees.json. Les jurys réclament même des données null (PR-012).

**Où dans l'agent** : roles/01-client-reference.md (Règles), roles/04-directions.md (cahier : donnees_exemple_necessaires), roles/06-gabarit.md (phase 1 point 4, « Règles apprises » : Une donnée, un drapeau ; Rien de daté, rien de promis), roles/07-jury.md (lecture métier), roles/08-revision.md, workflow.js (aucune étape de confrontation).

**Modification** : 1) Remplacer dans 06 la règle « Une donnée, un drapeau » par une charte de véracité : « Un champ null n'est jamais remplacé : le composant qui l'affiche disparaît ou se recompose sans lui. Ne s'inventent jamais : chiffres, dates, années, communes, surfaces, durées, budgets, délais de réponse, gratuités, frais, prix, garanties, certifications, avis, citations ou parcours de personnes réelles, noms de personnes ou de fournisseurs, e-mail, coordonnées géographiques, offres ou services absents du dossier. » 2) Supprimer `donnees_exemple_necessaires` du cahier (04) et le remplacer par `donnees_consommees` (liste des champs de donnees.json que la direction affiche) ; la critique (05) rejette une direction dont un champ consommé est null. 3) Seul contenu de démonstration autorisé : du texte rédactionnel générique du métier (ex. FAQ « comment se passe un premier rendez-vous ») tiré d'un registre unique `data/portfolio-<slug>/exemples.json` écrit une fois par l'étape 1b, identique dans les 15 gabarits, sans aucun fait. 4) Contrôle automatique dans `scripts/controle-gabarit.mjs` : extraire de dist/ tous les nombres, années, montants, durées, communes et adresses e-mail visibles et FAIL pour toute valeur absente de donnees.json et d'exemples.json (liste blanche). 5) 07 et 08 : « Ne jamais réclamer une donnée null ; la lister dans `a-demander-au-client.md` ».

### G08 · Photos choisies sans contrôle de sujet, de qualité ni de définition (P0)

**Ampleur** : 106 constats (F0 1, F1 29, F2 66, F3 10), 57 gabarits nommés, collections : installation-electrique 39, restaurants 27, entreprise-generale 22, avocats 18.

**Ce qu'on voit** : Toiture illustrée par une salle de bain, garage par un pignon, « une borne chez vous » par un parking souterrain, Meuse par une barque grecque, « Terminé » sur des chantiers sans menuiseries ; heros flous ou encombrés (câbles, seau, bâches, film plastique), captures vidéo agrandies en 1600 px, portraits de 172 px étirés, duotone et bichromie qui effacent la preuve, photos Michelin sans droits. Aucun gabarit n'adapte sa mise en page à la faible définition.

**Exemples et preuves** :
- `EG2-d08-001` (d08-piece-par-piece, F1) : Le service « Toiture, isolation et façade » est illustré par « La salle de bain sous toiture » et « La pièce à grande baie ». Dans l'enfilade, la salle de bain allume «…
- `EG2-d09-001` (d09-agrandir-a-la-main, F1) : Le volume « Garage » (« La voiture à l'abri, accolée au pignon ») est illustré par neuf-02, le pignon d'une maison neuve en brique avec une porte de garage intégrée, et…
- `RE3-MA-015` (maree, F1) : La photo du hero est une barque de pêche grecque (drapeau grec visible) sur une mer turquoise : rien à voir avec Namur ni la Meuse. Elle est reprise en hero de…
- `EG-d01-012` (entreprise-generale-d01-coupe-de-mur, F1) : La rubrique « Terminé » montre des volumes sans menuiseries, portes béantes et terre nue : le visiteur lit « terminé » sur un chantier manifestement en cours. Même…
- `EG2-d07-001` (d07-pierre-du-pays, F1) : Le premier écran plein cadre (exterieur-03) est une photo de téléphone floue et compressée, avec compresseur, bidon bleu, câbles et tasse sur le chantier. Pour un…
- `IE3-d14-001` (installation-electrique-d14, F1) : La photo du tableau, cœur du concept, est floue (mise au point molle, prise au téléphone). Les zooms par organe l'agrandissent 2 à 3 fois : texte des disjoncteurs…

**Cause racine** : photos/index.json ne décrit que fichier, sujet, source, droits (01) : ni phase (fini, en cours), ni netteté, ni propreté du cadre, ni définition utile, ni portrait ; il n'existe aucune étape d'imagerie ; 06 phase 1 dit seulement « celles du client d'abord » ; l'attribution photo → service se fait par mot-clé ou par disponibilité ; la règle « 2 ouvertures au plus par photo » (04) porte sur le fichier, pas sur le chantier.

**Où dans l'agent** : roles/01-client-reference.md (photos), workflow.js (pas d'étape imagerie), roles/04-directions.md (photo_ouverture, imagerie), roles/06-gabarit.md phase 1 point 4.

**Modification** : 1) Étape 1c `roles/01c-imagerie.md` (opus high pour le regard, sharp par script pour les mesures) : produit `client/actifs.json` avec, par photo : chantier (id commun aux photos d'un même lieu), sujet vérifié à la vue, services qu'elle peut illustrer, phase (fini / en cours), netteté (variance du laplacien), propreté du cadre (ok / à recadrer / à exclure du grand format), largeur source et largeur d'affichage maximale (source / 1,25), visage ou non, droits ; plus des recadrages propres (`photos/recadrages/`). 2) 06 : « Une photo n'illustre qu'un sujet listé dans actifs.json ; une photo en cours n'est jamais légendée fini ; aucune photo affichée plus large que sa largeur max ; filtre couleur interdit sur une preuve de réalisation (portraits compris) sauf décision du cahier validée par la critique. » 3) Le composant Photo du socle refuse (erreur de build) une largeur d'affichage supérieure à la largeur max. 4) Photos tierces (guides, presse) interdites sans droits écrits.

### G07 · Des défauts mesurables passent faute de contrôle automatique bloquant (P0)

**Ampleur** : 63 constats (F0 2, F1 16, F2 23, F3 22), 43 gabarits nommés, collections : restaurants 20, avocats 15, installation-electrique 15, entreprise-generale 9, processus 4.

**Ce qu'on voit** : Chevauchement garanties/coordonnées (d12, F0), pied KYW peint sous un fond fixe (quatre-mains, F0), débordements masqués par overflow-x: clip (affiche, verger, comptoir, journee), horaires rognés, en-têtes cassés à 768 px, 404 de gabarit jamais servies, crawl limité à 3 pages, Haiku qui déclare « ok » des captures voilées. Les contrôles existants mesurent le DOM et scrollWidth, pas le rendu.

**Exemples et preuves** :
- `EG3-d12-001` (entreprise-generale-d12-maison-thermique, F0) : La bande des garanties (« Entreprise inscrite à la BCE », « Accès à la profession », « 25 ans d'expérience ») recouvre les lignes Réponse et Zone de la liste de…
- `RE3-QM-047` (quatre-mains, F0) : En desktop, le pied KYW (logo + mention « Maquette KYW, certaines données sont illustratives ») est peint SOUS le fond fixe #fond : en bas de page, on voit le vert et la…
- `RE-affiche-004` (affiche, F1) : Section HORAIRES à 1440 : la grille repeat(4, 1fr) déborde (scrollWidth 1 648 px pour 1 440) et la quatrième carte « JEU » est rognée par overflow-x: clip ; les heures…
- `RE3-VG-080` (verger, F1) : Débordement horizontal de l'accueil à 768 (scrollWidth 904), 390 (442) et 360 (410) : la roue des saisons tournée (−330° en décembre, boîte englobante ×1,37) et ses…
- `PR-006` (workflow.js captures() l.77, F1) : L'agent captures (haiku low) lance `shoot.mjs --crawl`, qui ne prend qu'une page par premier segment d'URL. Sous la base /gabarits/<slug>-<id>/, il ne capture que…
- `PR-008` (roles/06-gabarit.md phase 3 / scripts/, F1) : Il n'existe aucun contrôle automatique de contenu ni de mise en page au build. Les défauts récurrents sont donc confiés à l'œil du jury puis consignés en micro-leçons…

**Cause racine** : La phase 3 (06) et le jury s'appuient sur shoot.mjs --crawl, qui ne lit pas les routes de dist/gabarits/<id>/ (PR-006) ; chaque défaut devient une phrase de prompt au lieu d'un script (PR-008, 54 lignes de micro-règles dans 06) ; scripts/controle-bords.mjs existe dans le dépôt mais n'est pas appelé ; les captures sont résumées par haiku low.

**Où dans l'agent** : workflow.js captures() l.74-80, roles/06-gabarit.md phase 3 et Leçons, roles/07-jury.md, roles/09-revue-collection.md (contrôle final par lecture), scripts/ (controle-bords.mjs, scan-brouillon.py non branchés).

**Modification** : 1) Créer `scripts/capture-gabarit.mjs` : lit toutes les routes HTML de dist/gabarits/<id>/ (plus <base>/404.html), capture à 1440, 1024, 768, 390 et 360, en mouvement normal et réduit, fenêtre et pleine page, à 3 positions de défilement. 2) Créer `scripts/controle-gabarit.mjs` (sortie JSON, FAIL/WARN), qui réutilise controle-bords.mjs et scan-brouillon.py et mesure : éléments de main hors écran à 360/390/768 même sous overflow clip ; intersections de boîtes de texte visibles ; pied KYW visible (elementFromPoint au centre du logo en bas de page, 1440 et 390) ; contraste calculé sur le fond réel, états compris ; cibles < 24 px ; texte < 12 px ; h1 = plus grand titre visible ; lexique interdit et interdits.txt ; valeurs absentes de donnees.json (G01) ; typographie (G05) ; srcset et ratio servi/affiché (G12) ; JS selon le code M (G11) ; longueur des épinglages (G15) ; téléphone dans l'en-tête et en-tête mobile collant (G14/G16) ; phrases répétées ; 404 servie. 3) workflow.js : l'agent captures n'est plus haiku : un script lance capture + contrôle ; la phase 3 doit rendre 0 FAIL, sinon reprise (2 essais) avant tout jury. 4) Retirer de 06 toute règle couverte par une mesure.

### G03 · Directions et segments que le client de référence ne peut pas démontrer (P0)

**Ampleur** : 52 constats (F0 2, F1 19, F2 27, F3 4), 43 gabarits nommés, collections : restaurants 31, avocats 11, entreprise-generale 5, installation-electrique 3, processus 2.

**Ce qu'on voit** : Les 15 directions sont démontrées sur un seul client. Celles qui visent un autre profil fabriquent une autre entreprise : pizzeria, brasserie à carte, comedy club, brunch, bar à cocktails, écailler, sushis sur un bistronomique à menu unique ; « clé sur porte » et « rénovation énergétique » annoncés par 4 gabarits EG chacun et livrés par aucun ; public-urbanisme chez les avocats ; concepts fondés sur une donnée absente (épaisseurs de d01, heures de d03 électricité, distances de d05 avocats, roue des saisons de verger, avant/après de d11).

**Exemples et preuves** :
- `RE-collage-001` (collage, F0) : Deux des sept sections de l'accueil (« Le soir où on rit » sur rose, « Le dimanche, on se lève tard » sur bleu), une page « Agenda » et une entrée de nav vendent des…
- `RE-ardoise-001` (ardoise, F0) : L'accueil est rempli de 40 lignes de carte inventées avec prix, badgées « exemple » (croquettes de crevettes 16 €, burger de la maison 19 €, glaces et sorbets 7 €, café…
- `EG-T-009` (entreprise-generale-d02 / d05 / d06 / d09, F1) : Segment « clé sur porte » déclaré par 4 directions (d02, d05, d06, d09) et affiché comme segment dans la galerie, mais livré nulle part : 0 occurrence de « clé sur porte…
- `EG-T-010` (entreprise-generale-d02 / d06 / d08 / d12, F1) : Segment « rénovation énergétique » déclaré par 4 directions, mais aucun gabarit ne parle de PEB, d'audit logement, de Rénopack ni du financement par prêt qui remplace…
- `RE3-MA-014` (maree, F1) : Le premier écran met en avant des offres que le client n'a pas : 2e CTA « La terrasse ILLUSTRATIF », univers « TERRASSE * · ÉCAILLER * », 2 entrées de nav sur 5 vers des…
- `TAV-016` (transversal (d04, d06, d13, d15), F2) : Le segment public-urbanisme est déclaré par quatre directions et montré par aucune : 0 page contient « urbanisme », « Conseil d'État » ou « marchés publics ». La galerie…

**Cause racine** : 00-cadrage fixe les segments avant de connaître le client (et en mode prospects, avant de le choisir : PR-025) ; ni 00 ni 04 n'ont de drapeau « démontrable » ; 04 n'oblige pas une direction à vérifier que les données qu'elle met en scène existent ; 05 vérifie la « plausibilité » des données d'exemple au lieu de leur existence ; le README assume « un seul client » sans garde-fou. Pour les restaurants (avant l'agent), directions.json associait d'autres restaurants aux directions, mais un seul client a été imposé.

**Où dans l'agent** : roles/00-cadrage.md, roles/01a-choix-client.md, roles/04-directions.md (méthode, point 2 et cahier), roles/05-critique-directions.md (point 4 Métier), README (choix conservés : un seul client), workflow.js (ordre cadrage → client).

**Modification** : 1) Après l'étape 1b, ajouter dans fiche-metier.json `segments[].demontrable` (true si le dossier client fournit la matière, liste des champs), calculé par script à partir de donnees.json. 2) 04 : « Une direction ne retient comme segment principal qu'un segment démontrable ; son concept ne repose que sur des champs non null (`donnees_consommees`) ; un segment non démontrable se couvre seulement par une structure prête, déclarée comme telle dans FICHE.md, jamais dans la galerie. » 3) 05 : verdict A_REMPLACER automatique si un champ consommé est null ou si le concept met en scène une offre absente du dossier. 4) Option `clients_appoint` (README + workflow) : pour un segment non démontrable mais nécessaire à la couverture, choisir un second client réel du lot (01a, partie B) au lieu d'inventer.

### G06 · Le jury ne filtre pas : auto-notation, barre mal calibrée, boucle qui s'arrête trop tôt (P0)

**Ampleur** : 36 constats (F0 2, F1 16, F2 14, F3 4), 18 gabarits nommés, collections : processus 17, installation-electrique 7, avocats 5, entreprise-generale 4, restaurants 3.

**Ce qu'on voit** : 107 JURY sur 114 sont des auto-notes (l'agent jury n'a pas l'outil Agent) ; l'estimation « stricte + 1,1 » laisse passer des stricts de 6,9 ; l'étalon est « proche » 98 fois sur 106 ; un ACCEPTE au premier jury ferme le gabarit avec ses F2 ; aucune boucle après le jury final (d12 a régressé). Résultat : notes internes 8,0 à 8,7, notes strictes de l'inspection 5,5 à 7,0 (moyenne 6,1).

**Exemples et preuves** :
- `PR-001` (workflow.js / roles/07-jury.md, F0) : Le « jury indépendant obligatoire », qui est la correction centrale du paquet, n'a presque jamais eu lieu. 107 JURY sur 114 se déclarent eux-mêmes auto-notés : l'agent…
- `PR-002` (roles/07-jury.md / workflow.js l.187, F0) : La barre est passée de « personne ne passe » à « tout le monde passe » sans que la qualité change. Au run 1, le seuil 8 était appliqué à la note stricte : 0/15 accepté.…
- `PR-003` (roles/07-jury.md (lecture étalon), F1) : La lecture étalon ne discrimine pas : « proche » dans 98 JURY, « egal » dans 2, « en_dessous » dans 6. Aux derniers jurys, elle est « proche » partout dans les trois…
- `PR-004` (workflow.js boucleJury l.187-188 / roles/08-revision.md, F1) : Une acceptation au premier jury ferme le gabarit : les F2 listés ne sont jamais traités. Aucune étape ne reprend les F2 des gabarits acceptés, et la revue de collection…
- `PR-005` (workflow.js étape 7 l.228-239, F1) : Le workflow s'arrête après le jury final de la revue de collection, quel que soit son verdict. Un JURY-final A_REVISER avec des F1 part à la clôture. La révision finale…
- `IE3-col-004` (collection (d11-d15), F1) : Le jury « indépendant » obligatoire a été une auto-notation dans les cinq cas (« pas d'outil Agent dans cette session »). Résultat : estimations de 8,3 à 8,7 alors que…

**Cause racine** : roles/07-jury.md suppose un sous-agent que le moteur ne fournit pas ; son repli devient la règle. L'offset + 1,1 vient de deux sites lauréats notés par un critique indépendant et a été appliqué à des auto-notes. La lecture étalon est qualitative, faite par un juge qui connaît le pitch. workflow.js boucleJury (l.187) promeut même un A_REVISER en ACCEPTE ; l'étape 7 n'a pas de garde F0/F1.

**Où dans l'agent** : roles/07-jury.md (point 1 et verdict), workflow.js boucleJury l.179-198 et étape 7 l.228-239, README (seuil_jury).

**Modification** : 1) workflow.js : scinder le jury en trois appels agent() distincts : `preuves` (sonnet medium : capture-gabarit + controle-gabarit + confrontation aux données, aucune note), `critique` (agent neuf, modèle différent du constructeur de la phase 2, par exemple sonnet high, qui ne reçoit que les chemins des planches et report.json, avec le critic brief, sans pitch ni cahier), `verdict` calculé par le script : ACCEPTE si note stricte ≥ `seuil_strict` (7,2 par défaut, nouveau paramètre ; supprimer l'offset + 1,1 et l.187), 0 F0/F1, au plus 2 F2 ouverts de nature design ou usabilité, controle-gabarit à 0 FAIL. 2) Étalon noté en aveugle sur la même grille ; « proche » = écart ≤ 0,5 en Design et Créativité. 3) Passe « finition F2 » obligatoire après ACCEPTE (sonnet medium). 4) Étape 7 : si le jury final rend un F0/F1 ou une note en baisse, révision puis rejury ; clôture bloquée tant qu'un F0/F1 reste ouvert.

### G16 · Premier écran et parcours de conversion mal servis (P1)

**Ampleur** : 153 constats (F0 2, F1 27, F2 94, F3 30), 56 gabarits nommés, collections : entreprise-generale 62, installation-electrique 47, avocats 31, restaurants 13.

**Ce qu'on voit** : h1 de 14 px ou caché, h1 = titre d'une réalisation ou question de FAQ, métier non identifié en 5 s (avocats d11, d13, d10), téléphone absent de l'en-tête dans un métier d'appel, V3 dépannage absent, CTA répétés quatre fois dans un écran, 6 accueils sans photo de réalisation, cliché « Devis gratuit » dans les 15 gabarits EG.

**Exemples et preuves** :
- `EG2-d10-001` (d10-deux-etats, F1) : Le h1 de l'accueil est « Maison en brique à grande baie cintrée », le titre d'une réalisation, identique au h1 de sa fiche. Le premier écran ne dit ni qui est…
- `EG2-d06-001` (d06-projet-en-quatre-questions, F1) : Le h1 de l'accueil est l'eyebrow en mono 14 px « PRÉPAREZ VOTRE DEMANDE DE DEVIS EN QUATRE RÉPONSES ». Le titre visible « 1 · Quels travaux préparez-vous ? » n'est pas…
- `AV3-d11-01` (avocats-d11, F1) : L'accueil ne dit pas qui parle : pas de « cabinet d'avocats à Namur », seul le petit logo HEGER ; le premier écran est le seul message « CITÉ DEVANT LE TRIBUNAL DE…
- `IE3-d11-007` (installation-electrique-d11, F1) : Le parcours essentiel V3 (dépannage) est absent de l'en-tête bureau : liens Domotique, Éclairage, Réalisations, Architectes, Conformité et bouton « Parler de mon projet…
- `EG-T-008` (transversal (15 gabarits), F2) : « Devis gratuit » répété dans les 15 gabarits (13 occurrences dans d07, 8 dans d13), en bloc terracotta dans d03 et en bloc noir dans d13 : c'est le cliché n° 8 de la…

**Cause racine** : 04 définit `conversion` librement par direction ; aucune règle commune de premier écran (identité + métier + ville + action) ; la consigne SEO « métier + ville dans le h1 » est satisfaite par un h1 caché ; la liste de clichés de la fiche n'est jamais vérifiée automatiquement ; les consignes de la critique n'atteignent pas le constructeur (PR-010).

**Où dans l'agent** : roles/04-directions.md (conversion), roles/05-critique-directions.md, roles/06-gabarit.md, roles/07-jury.md (lecture métier), fiche-metier.json (cliches).

**Modification** : 1) 04 et 06 : règle de premier écran commune à toutes les directions : en moins de 5 s à 1440 et 390, on lit qui (nom), quoi (métier), où (ville) et l'action principale ; le h1 visible est le plus grand titre et contient métier et ville ; si le parcours V3 ou V1 est essentiel dans la fiche, le numéro est dans l'en-tête de toutes les pages. 2) `consignes_construction` dans directions.json, alimentées par la critique, lues par 06 et vérifiées par le contrôle. 3) controle-gabarit.mjs : h1 visible ≥ 28 px et ≥ 80 % du plus grand texte ; tel: dans l'en-tête ; nombre de CTA identiques visibles dans un écran ≤ 2 ; grep des clichés de fiche-metier.cliches dans dist/ (FAIL).

### G10 · Pages intérieures pauvres, interchangeables ou copiées de l'accueil (P1)

**Ampleur** : 140 constats (F1 22, F2 94, F3 24), 59 gabarits nommés, collections : installation-electrique 45, avocats 36, entreprise-generale 33, restaurants 21, processus 5.

**Ce qu'on voit** : Signature recopiée comme en-tête de toutes les pages (feuille de prix, rack, établi, maison axonométrique, diptyque, levier, tampon, coupe), fiches de 90 mots, pages circuit de 110 à 150 mots, pages situation identiques, accueil qui concatène toutes les pages (14 547 px), arborescence de 4 à 12 pages selon le gabarit, page /realisations/ absente, 404 vides.

**Exemples et preuves** :
- `IE2-tr-005` (installation-electrique-d06…d10 (transversal), F2) : Quatre gabarits sur cinq réutilisent leur signature comme en-tête de toutes les pages (feuille de prix d06, rack d08, établi d09, maison d10) ; les pages secondaires…
- `IE2-d10-003` (installation-electrique-d10, F1) : La maison axonométrique et son curseur de journée servent de hero à toutes les pages, y compris Zone, Réalisations, Certifications, Services et 404 (« Ce kilowatt s'est…
- `IE3-d11-001` (installation-electrique-d11, F1) : Le diptyque « Caché / Montré » de l'accueil (deux photos, poignée, « Deux chantiers différents », « Parler de mon projet ») est recopié en tête de services,…
- `IE-d04-002` (installation-electrique-d04, F1) : Les 14 pages « circuit » sont des coquilles : h1 + un paragraphe + 2 à 4 puces + deux boutons (110 à 150 mots, ~1 300 px) ; circuits/depannage n'a même pas de photo.
- `EG3-d11-004` (entreprise-generale-d11-carnet-de-chantier, F2) : L'accueil fait 14 547 px à 1440 (10 777 px à 390) : il ré-empile les planches des 6 albums, puis le patron, les services, la méthode et le devis. Les pages d'albums…
- `IE-d01-002` (installation-electrique-d01, F1) : Les 10 pages intérieures et la 404 recopient la recette du hero : photo à droite + le même différentiel SVG collé par-dessus + bouton « Couper le courant ». Le gadget…

**Cause racine** : Le cahier (04) décrit le héros et la liste des pages, pas leur composition ; la phase 2 (06) doit faire signature et déclinaison en 40 réponses ; la leçon « la signature se lit sur chaque page intérieure » a été comprise comme « copier la signature » ; le socle n'impose ni arborescence minimale ni contenu minimal par type de page ; le jury cite le défaut dans 45 JURY sans qu'une étape le traite (PR-021).

**Où dans l'agent** : roles/04-directions.md (cahier : pages), roles/06-gabarit.md (phase 2, Leçons 22/12 et 23/12), workflow.js (une seule phase 2), socle.

**Modification** : 1) 04 : champ `pages_interieures` par type de page (index, fiche, service, contact/devis, zone, 404) : composition, variante de la signature (jamais une copie du héros), contenu propre, longueur cible. 2) workflow.js : phase 2b « pages intérieures » (opus high, 40 réponses) entre la phase 2 et les captures. 3) Socle : arborescence minimale lue dans fiche-metier.json (ex. EG : accueil, services, réalisations + fiches, entreprise, devis, 404) et regroupement des pages sans matière (une page Certifications sans certification se fond dans Entreprise). 4) controle-gabarit.mjs : par page, mots visibles ≥ seuil du type, phrases répétées entre l'accueil et la page < 3, hauteur du premier bloc identique à l'accueil = WARN ; 404 avec titre et lien.

### G15 · Signatures fragiles : états intermédiaires, scroll confisqué, image fixe illisible, mobile sacrifié (P1)

**Ampleur** : 122 constats (F1 33, F2 56, F3 33), 54 gabarits nommés, collections : avocats 36, installation-electrique 34, restaurants 26, entreprise-generale 25, processus 1.

**Ce qu'on voit** : Désynchronisation question/réponse (d02), couche invisible une fois épinglée (d01), texte coupé au milieu d'un mot à l'arrêt et ligne d'encre qui barre les titres (avocats d08), dessins à moitié tracés (d10), vignettes en vrac pendant une transition FLIP (IE d02), travelling de 3 700 px (d08), roue qui confisque 4 écrans pour une information sans effet (verger), câble qui n'atteint pas la borne (IE d13), HEGER illisible (d15), aperçu au survol affiché dès le chargement (d04), grands vides pendant les épinglages, signature absente en mobile.

**Exemples et preuves** :
- `AV2-d08-001` (avocats-d08, F1) : La ligne d'encre coupe la première ligne de chaque grand titre à mi-hauteur sur TOUTES les pages (« Qui vous reçoit », « Où se trouve le cabinet ? », « Combien coûte un…
- `EG2-d08-002` (d08-piece-par-piece, F1) : Le travelling horizontal confisque environ 3 700 px de défilement vertical pour 5 parties. Le compteur se décale par rapport à la partie visible (« 3/5 » affiché sur la…
- `RE3-VG-082` (verger, F1) : La roue épinglée confisque environ 4 hauteurs d'écran : le défilement fait tourner les mois, mais le texte latéral (le menu actuel) ne change pas, et la légende l'avoue…
- `EG-T-015` (entreprise-generale-d04-registre-des-chantiers, F1) : L'aperçu photo « au survol » est affiché d'office au chargement, sans survol (souris hors liste), et couvre les titres des lignes 01, 03 et 04 : « terrasse* », « baie…
- `AV3-d15-01` (avocats-d15, F1) : Le nom en pavés est sur une seule ligne (H E G E R côte à côte) au lieu de HEG / ER sur deux lignes comme le prévoit le cahier. Les pavés noirs et les tuiles grises…
- `IE3-d13-001` (installation-electrique-d13, F1) : Signature inachevée : le câble dessiné part du médaillon du tableau, porte les 3 étapes, puis s'arrête en l'air à côté du poteau Easee (x≈1180, y≈590) sans rejoindre la…

**Cause racine** : 06 phase 2 juge la signature en mouvement à côté de l'étalon, sans exiger qu'elle se lise en image fixe ni à chaque position ; aucune limite de longueur des sections épinglées ; la critique et le jury ne comparent pas le rendu au cahier ; les états intermédiaires ne sont pas capturés.

**Où dans l'agent** : roles/06-gabarit.md (phase 2), roles/04-directions.md (concept.signature, mobile_390), roles/07-jury.md, scripts de capture.

**Modification** : 1) 06 phase 2 : « La signature se lit sur une image fixe à 0 %, 50 % et 100 % de sa course et au repos ; aucun texte coupé, aucun titre barré, aucun état décoratif résiduel. Une section épinglée dure au plus 150 vh (250 vh si chaque 50 vh change visiblement le contenu). Pas de défilement détourné si l'information ne change pas. À 390 px, la signature a sa propre chorégraphie tactile. » 2) capture-gabarit.mjs : captures à 5 positions de chaque section épinglée ; controle-gabarit.mjs mesure la hauteur de chaque pin et l'opacité moyenne des textes à chaque position (WARN < 0,9). 3) Le critique reçoit le pitch de la signature seulement pour la question « la promesse visuelle est-elle tenue sur image fixe ? » posée par l'agent preuves (et non au critique noté).

### G14 · Mobile et tablette sans modèle d'en-tête ni de navigation (P1)

**Ampleur** : 113 constats (F1 19, F2 57, F3 37), 57 gabarits nommés, collections : avocats 32, restaurants 31, entreprise-generale 28, installation-electrique 21, processus 1.

**Ce qu'on voit** : Pas de menu mobile (IE d01, d04, d05, d13 ; restaurants), navigation tronquée à 360 px, en-têtes de 92 à 146 px non collants, barres fixes qui recouvrent le contenu ou le CTA, bouton flottant sur les champs, en-têtes cassés à 768 px, menus <details> sans Échap ni aria-expanded, jusqu'à 22 % de l'écran pris par des barres.

**Exemples et preuves** :
- `IE-d01-004` (installation-electrique-d01, F1) : Pas de menu mobile : à 768 et 390 px les 6 liens s'étalent en grille 3 × 2 justifiée, l'en-tête statique mesure 146 px et repousse le numéro de téléphone (parcours…
- `EG-d02-009` (entreprise-generale-d02-questions-franches, F1) : Mobile : la navigation (Questions, Services, Réalisations) est une ligne au-dessus du logo qui disparaît au défilement ; il n'y a pas de bouton menu, seul « Devis »…
- `EG-d05-007` (entreprise-generale-d05-parcelle-aux-cles, F1) : En-tête non collant sur mobile (position static, 101 px) et aucune barre d'action : après le premier écran, plus aucun accès au rendez-vous, au devis ni au téléphone…
- `RE-affiche-005` (affiche, F1) : À 768 px l'en-tête déborde : la nav va jusqu'à 850 px, le bouton « RÉSERVER » n'affiche que « R », les libellés passent sur deux lignes (« LA / CARTE »).
- `RE2-co-011` (comptoir, F1) : Débordement horizontal à 360 px : le lien « RÉSERVER » de la navigation dépasse la largeur (scrollWidth 366 pour 360).
- `AV2-d07-003` (avocats-d07, F1) : À 360 px, la navigation horizontale de l'en-tête est coupée : « Situations Matières Cabinet Honoraires Conta… » ; l'entrée Contact est tronquée sans indice de défilement.

**Cause racine** : Le socle ne fournit pas d'en-tête mobile de référence (EG-T-024, TIE-013) ; la leçon d'en-tête collant (06, 23/12) est textuelle ; les contrôles ne mesurent ni 768 ni la surface occupée par les éléments fixes.

**Où dans l'agent** : socle (Header.astro), roles/06-gabarit.md (Leçons 23/12), controle absent.

**Modification** : 1) Socle : `EnTete.astro` paramétrable, une rangée de 64 à 72 px sous 1024 px (logo, action principale, Appeler si V3/V1 essentiel, Menu), panneau accessible (aria-expanded, Échap, piège de focus, retour du focus), collant ; une barre basse au plus, jamais en plus d'un en-tête collant portant la même action. 2) 06 : un gabarit peut changer l'apparence de l'en-tête, pas ses garanties. 3) controle-gabarit.mjs à 360, 390, 768 et 1024 : liens de navigation hors écran, surface des éléments fixes ≤ 15 % de la hauteur, éléments fixes qui couvrent un champ ou un bouton, Échap ferme le menu.

### G05 · La typographie française n'est pas traitée au niveau du socle (P1)

**Ampleur** : 94 constats (F1 11, F2 40, F3 43), 57 gabarits nommés, collections : restaurants 38, avocats 19, entreprise-generale 19, installation-electrique 17, processus 1.

**Ce qu'on voit** : Apostrophes droites (jusqu'à 77 par gabarit), espaces ordinaires avant « : ; ? ! » (deux-points en début de ligne), nombre et € ou % séparés, élision absente (« de Entreprise Depasse » 27 fois, « des Les Potes au Feu »), text-transform: capitalize (« Lundi Et Mardi »), « Boeuf », « e-/mail », zéros barrés d'une police, prix qui perdent leurs espaces dans une display serrée.

**Exemples et preuves** :
- `EG-d01-009` (entreprise-generale-d01-coupe-de-mur, F2) : Élision manquante répétée : « de Entreprise Depasse » (27 occurrences dans les meta description, ex. « un chantier de Entreprise Depasse », « Chantiers de Entreprise…
- `RE-affiche-012` (affiche, F2) : Faute dans les meta descriptions : « La carte des Les Potes au Feu », « Les boîtes à emporter des Les Potes au Feu », « L'histoire des Les Potes au Feu ».
- `RE2-en-006` (encre, F2) : « Lundi Et Mardi » avec une majuscule à « Et » dans les horaires groupés, sur la section Venir et dans le pied de page de chaque page.
- `IE3-d12-001` (installation-electrique-d12, F1) : Les prix en Clash Display serré perdent leurs espaces : « àpartirde55€HTVA », « àpartirde150€HTVA ». L'interlettrage négatif avale les espaces et les prix se lisent…
- `EG3-d14-004` (entreprise-generale-d14-regles-de-chantier, F2) : La police de texte dessine des zéros barrés : « 5Ø20 Malonne », « Ø8:ØØ-19:ØØ », « BEØ886342250 », « Appeler Ø479 25 26 16 ». Adresse, horaires et numéro de TVA sont…

**Cause racine** : Chaque constructeur décide (ou non) d'un script typographique ; le socle n'a pas de fonction `fr()` ni d'aide d'élision ; les modèles de méta-description sont `de ${nom}` ; la leçon 23/12 sur U+00A0 est dans 06 et 08 mais pas dans le socle.

**Où dans l'agent** : socle _socle-<slug> (src/lib, SEO.astro), étape 5 du workflow (prompt du socle), roles/06-gabarit.md (Leçons 23/12).

**Modification** : 1) Socle : `src/lib/fr.ts` avec `fr(texte)` (apostrophes courbes, œ, U+00A0 avant : ; ? ! » et après «, entre nombre et unité, ellipse, trait d'union insécable dans e-mail) appliqué une fois à toutes les chaînes de site.ts au build, et `de(nom)` / `du(nom)` pour l'élision et la contraction. 2) Interdire `text-transform: capitalize` dans les feuilles des gabarits. 3) 06, phase 1 : tester la police de texte sur les chiffres (zéro barré) et les prix. 4) controle-gabarit.mjs : compter apostrophes droites visibles, espace ordinaire avant ponctuation haute, « de [AEIOUÉ] » et « des Les », « Et » capitalisé entre deux jours : FAIL au-delà de 0.

### G12 · Images non responsives et pages trop lourdes (P1)

**Ampleur** : 84 constats (F1 7, F2 52, F3 25), 58 gabarits nommés, collections : entreprise-generale 26, installation-electrique 23, restaurants 20, avocats 15.

**Ce qu'on voit** : Photos de 1600 px servies pour des vignettes de 80 à 358 px sans srcset, sizes faux, pages de 1,1 à 2,4 Mo (plus lourdes en mobile qu'en desktop sur d15 et braise), vignettes 7,7 Mo en PNG dans la galerie restaurants, logo KYW 720 px pour 110 px, LCP retardé par des animations d'entrée.

**Exemples et preuves** :
- `EG3-d15-002` (entreprise-generale-d15-maison-par-maison, F1) : Des photos de 1600 px sont servies pour des vignettes de 144 à 358 px, sans srcset : l'accueil pèse 1,46 Mo en bureau et 1,52 Mo en mobile (plus lourd en mobile), le N°…
- `IE-d04-001` (installation-electrique-d04, F1) : Réalisations pèse 2,44 Mo : les photos sont servies en 1 600 px pour des vignettes de 369 px (298 px en mobile), sans srcset ; Bornes 679 Ko…
- `EG-d05-006` (entreprise-generale-d05-parcelle-aux-cles, F1) : Pages lourdes : Réalisations 2,0 Mo (1440) / 1,69 Mo (390), 43 requêtes ; Les étapes 1,34 Mo ; sanitaire-08.webp 900×1060 servie pour 358×269 à 390 ; attributs sizes…
- `EG-d02-007` (entreprise-generale-d02-questions-franches, F1) : Page Réalisations à 1,78 Mo et 43 requêtes, identique à 390 px : des photos 900×1200 et 671×1200 sont servies pour des vignettes de 175×131 px (srcset/sizes absents ou…
- `RE-braise-019` (braise, F2) : Accueil mobile : 1 327 Ko dont 945 Ko d'images, plus que sur desktop (625 Ko) ; plat-boeuf-confit.webp 1 600 px (258 Ko) pour une vignette de 80 px ; quatre couches de 1…

**Cause racine** : Photo.astro du socle n'a pas de srcset (défaut connu, jamais remonté au socle : PR-009) ; la leçon images de 06 est textuelle ; aucun seuil de poids n'est contrôlé ; packages/kyw-footer n'a pas de variante réduite.

**Où dans l'agent** : socle (Photo.astro), packages/kyw-footer, roles/06-gabarit.md (Leçons 22/12 images), controle absent.

**Modification** : 1) Socle : Photo.astro génère par sharp les variantes 480/800/1200/1600 (jamais au-delà de la source ni de la largeur max d'actifs.json), exige une prop `sizes`, `loading=lazy` par défaut sauf `prioritaire`. 2) kyw-footer : logo 220 px en WebP. 3) controle-gabarit.mjs : ratio pixels servis / affichés ≤ 2 à 390 et 1440, poids de page ≤ 900 Ko en mobile (accueil) et ≤ 1,2 Mo (réalisations), image LCP sans animation d'entrée.

### G13 · Formulaires sans contrat commun : champs manquants, mailto muet, promesses impossibles (P1)

**Ampleur** : 83 constats (F0 1, F1 16, F2 46, F3 20), 59 gabarits nommés, collections : avocats 22, installation-electrique 21, restaurants 21, entreprise-generale 19.

**Ce qu'on voit** : Devis sans nom, téléphone ni e-mail (d08), formulaire avocats d09 sans contact, 9 gabarits avocats sans e-mail, champ fichier impossible à envoyer par mailto, validation native en anglais, aucun écran de succès, select prérempli, radio à option unique, réservation qui jette la saisie avant d'ouvrir Zenchef, date qui accepte les jours fermés, mini-formulaire sans champ requis.

**Exemples et preuves** :
- `EG2-d08-003` (d08-piece-par-piece, F1) : Le formulaire de devis ne demande ni nom, ni téléphone, ni e-mail. Seul « Message » est requis. Les 6 cases portent toutes le name « Partie », et les noms de champs…
- `EG3-tous-001` (tous (d11 à d15), F1) : Tous les formulaires aboutissent à un mailto (« Préparer l’e-mail »), sans action ni écran de confirmation. Ceux de d11, d12 et d13 proposent un champ de fichiers…
- `RE-affiche-019` (affiche, F1) : Le formulaire « de démonstration sans envoi » demande nom, date, heure, couverts puis ouvre Zenchef (bookings.zenchef.com/results?rid=379477) en GET : Zenchef ignore ces…
- `RE-cahier-005` (cahier, F1) : Le formulaire de réservation n'a pas de champ date : seulement nom, « service » hebdomadaire (« mercredi midi, 12 h »…), couverts, message ; impossible d'indiquer quel…
- `TAV-014` (transversal (15 gabarits), F2) : Formulaires : 9 gabarits sur 15 n'ont aucun champ e-mail (seuls d04, d08, d12, d13, d14 en ont), tous finissent en mailto sans état de succès ni repli, et…

**Cause racine** : Le socle de chaque métier fournit un formulaire « de démonstration » minimal ; la fiche métier liste les contenus mais pas un contrat de champs par parcours ; chaque gabarit réécrit son formulaire ; aucun contrôle ne soumet le formulaire.

**Où dans l'agent** : étape 5 socle (workflow.js l.174), roles/00-cadrage.md (modele_donnees, parcours), roles/06-gabarit.md.

**Modification** : 1) 00 : `parcours[].formulaire` = champs obligatoires et facultatifs par parcours (ex. devis EG : nom, téléphone, e-mail, commune, type de travaux sans présélection, message ; rendez-vous avocat : nom, téléphone, e-mail, matière, partie adverse, urgence). 2) Socle : composant `Formulaire.astro` unique, piloté par ce contrat : validation en français sous chaque champ (aria-invalid, aria-describedby), écran de succès simulé qui résume la demande et propose l'appel, aucun champ fichier (remplacé par « vous pourrez joindre des photos à notre réponse »), select avec option vide, date qui refuse les jours fermés, transmission des champs à l'outil externe quand il l'accepte, sinon un seul parcours (bouton direct, pas de formulaire). 3) controle-gabarit.mjs : envoi vide puis rempli, présence des champs du contrat, message de succès visible.

### G11 · Le socle impose le même moteur de mouvement, loader et rideau à toutes les directions (P1)

**Ampleur** : 69 constats (F0 1, F1 2, F2 32, F3 34), 50 gabarits nommés, collections : avocats 19, restaurants 19, installation-electrique 17, entreprise-generale 13, processus 1.

**Ce qu'on voit** : GSAP + ScrollTrigger + Lenis + ClientRouter (145 à 223 Ko de JS) sur chaque page, y compris mentions et 404, et pour les directions M0 « immobiles » (d12, d14) ; Lenis détourne la molette d'un site de dépannage ; loaders de 3 à 6 s en mobile ; rideau de 0,9 s à chaque navigation ; curseur personnalisé ; GSAP chargé deux fois ; polices téléchargées en double.

**Exemples et preuves** :
- `EG3-tous-004` (tous (d11 à d15), F2) : Le même moteur (Lenis, GSAP, ScrollTrigger, ClientRouter, rideau persistant, curseur sur d11, d13 et d14) est chargé sur les 5 gabarits, environ 160 à 175 Ko de JS par…
- `IE2-tr-004` (installation-electrique-d06…d10 (transversal), F2) : Le même moteur de 147-176 kB (GSAP, ScrollTrigger, Lenis, ClientRouter) est embarqué dans d07, d08, d09 et d10 quel que soit le code de mouvement (M1 pour d07) ; Lenis…
- `RE3-TR-006` (transversal (maree, nocturne, quatre-mains, velours, verger), F1) : Le loader masque le premier écran trop longtemps : 3,0 s (maree), 3,3 s (nocturne), 5,0 s (quatre-mains), 6,2 s (velours), 6,0 s (verger) sur mobile bridé (CPU ×4, 1,6…
- `AV2-d09-014` (avocats-d09, F2) : GSAP embarqué deux fois : couture.js (135 Ko) + Base.js (78 Ko, avec ScrollTrigger et Lenis) : 223 Ko de JS sur chaque page, le plus lourd des cinq.
- `EG3-d14-003` (entreprise-generale-d14-regles-de-chantier, F2) : Infidèle au code M0 (« manifeste brut et immobile ») : curseur personnalisé, rideau de transition, Lenis et GSAP sont chargés (161 Ko de JS par page).

**Cause racine** : L'étape 5 copie le moteur du restaurant (« garde le moteur, le layout ») dans un layout global ; rien ne relie le code M du cahier à ce qui est chargé ; la règle du loader est dans 06 mais le Loader.astro du socle reste branché.

**Où dans l'agent** : workflow.js étape 5 (prompt du socle l.174), gabarits/_socle-<slug>/ (Base.astro, Loader.astro, engine/), roles/06-gabarit.md.

**Modification** : 1) Socle : moteur chargé à la demande par page (`data-motion` sur les sections qui animent) ; table code M → modules autorisés : M0 aucun JS d'animation, M1 CSS + IntersectionObserver, Lenis seulement si le cahier le justifie et jamais pour V3 essentiel ; ClientRouter et rideau désactivés par défaut. 2) Loader.astro retiré du socle (réactivable par le cahier, ≤ 1,5 s, accueil, une fois par session). 3) Polices : une graisse par fichier, `font-display: swap`, contrôle des doublons. 4) controle-gabarit.mjs : JS par page ≤ 30 Ko pour M0/M1, GSAP absent des pages sans data-motion, un seul chargement de gsap, fichiers de police dupliqués = FAIL.

### G09 · La collection se lit comme un seul site décliné : actifs et codes visuels non répartis (P1)

**Ampleur** : 65 constats (F0 1, F1 13, F2 39, F3 12), 53 gabarits nommés, collections : restaurants 22, installation-electrique 21, entreprise-generale 15, avocats 7.

**Ce qu'on voit** : annexe-05 sur 9 accueils EG, tableau-electrique sur 7, salle aux ampoules sur 8 restaurants, mêmes 12 photos dans la même grille sur 5 gabarits ; 10 fonds clairs neutres sur 15 ; accent rouge-terre dans 6 gabarits EG, ambre/laiton dans 7 IE ; 7 heros sombres et chauds chez les restaurants ; 3 ouvertures « nom géant » ; même FAQ bornes sur 12 accueils ; même avis unique sur 8 ; 9 directions avocats = « parcourir les FAQ » ; paires confondables (d01/d07, d06/d12, d10/d15, ardoise/forno).

**Exemples et preuves** :
- `EG-T-001` (transversal (d01–d15), F1) : Sur-dépendance à trois photos du client. annexe-05 (annexe bardée bois et terrasse) figure parmi les photos les plus répétées de l'accueil dans 9 gabarits sur 15 (d01,…
- `TIE-001` (transversal (d01..d15 sauf d04, d08, d11 : 12 gabarits), F1) : La même FAQ, dans le même ordre, ouvre la section Questions de 12 accueils sur 15 : « Dois-je demander un renforcement compteur… », « Dois-je déclarer ma borne de…
- `RT-003` (transversal, F1) : Une seule banque de 24 à 37 photos des Potes au Feu, copiée telle quelle dans chacun des 15 gabarits (fichiers identiques au md5 près), alimente les 15 directions. Mêmes…
- `TAV-001` (transversal (d01, d02, d07, d08, d10, d11, d13, d14, d15), F1) : Neuf directions sur quinze sont en réalité le même concept : un dispositif pour parcourir l'inventaire des questions et situations publiées par le cabinet (tiroir de…
- `TIE-005` (d01 / d07, F2) : d01 « Différentiel relevé » et d07 « Quel symptôme ? » sont trop proches : même segment (dépannage), même parcours principal V3, fond quasi noir (#0E0F0C / #0A0C0B),…
- `RT-004` (braise, collage, encre, velours, nocturne (+ ardoise, forno), F1) : Cinq ouvertures partagent la même ambiance : salle sombre, ampoules à filament, photo chaude en plein cadre avec le titre par-dessus. Collage, encre et velours utilisent…

**Cause racine** : La diversité (taxonomie, 04, 05) se contrôle sur des codes formels P/T/S/M/I/C, pas sur ce qu'on voit : photo d'ouverture au niveau du chantier, fond perçu, accent, type de héros, sujet du premier écran, matière de données utilisée. La diversité vue n'est contrôlée qu'à l'étape 7, après 24 à 45 jurys (PR-016).

**Où dans l'agent** : roles/04-directions.md (méthode point 7, tableau de diversité), roles/05-critique-directions.md (point 1), taxonomie.md (règles de diversité), workflow.js (aucune barrière entre phase 2 et jury).

**Modification** : 1) 04 : ajouter au tableau de diversité une matrice générée par script et assertée : `chantier_ouverture` (2 directions au plus par chantier d'actifs.json), `fond_percu` (clair neutre ≤ 5 sur 15), `accent` (teinte à ±20° de hue ≤ 3), `type_heros` (nom géant, typo seule, photo pleine, objet, schéma… ≤ 3 chacun), `sujet_premier_ecran` (≤ 3 directions sur le même stock de contenu, ex. FAQ), `actifs_contenu` (FAQ, avis, forfaits : quels blocs chaque direction met en avant). 2) Les blocs pauvres (avis unique, FAQ d'un seul segment) ne s'affichent que dans 3 gabarits au plus et jamais en exergue. 3) workflow.js : barrière « planche des heros » après la phase 2 de tous les gabarits et avant tout jury (agent opus high, planches 1440 et 390 générées par script) qui désigne les paires à corriger.

### G20 · La mémoire et le contrat entre étapes ne bouclent pas (P1)

**Ampleur** : 39 constats (F1 13, F2 21, F3 5), 27 gabarits nommés, collections : entreprise-generale 12, processus 12, avocats 8, installation-electrique 6, restaurants 1.

**Ce qu'on voit** : Aucun rôle ne lit agents/lecons/ (59 leçons de jury redondantes) ; corrections demandées par une revue non appliquées ou appliquées gabarit par gabarit (15 fois le même défaut de socle) ; consignes de critique perdues ; rôle 06 de 113 lignes dont 54 de micro-règles CSS ; README désynchronisé (phase jury refusée, 4 tours de critique au lieu de 2) ; ports et scratchpad partagés ; aucun indicateur d'une collection à l'autre ; publication refusée au sous-agent.

**Exemples et preuves** :
- `PR-007` (workflow.js socle() / tous les rôles, F1) : Aucun prompt ne demande de lire agents/lecons/portfolio-<rôle>.md avant de travailler. Les leçons s'accumulent et se répètent d'un agent à l'autre. Le rôle 07 n'en…
- `PR-009` (workflow.js étape 5 (socle) l.174, F1) : Le socle du métier est un copier-coller du socle restaurant fait par sonnet medium en 35 réponses. Les défauts que les revues de collection imputent au socle n'y sont…
- `PR-010` (roles/06-gabarit.md (Entrées) / roles/05-critique-directions.md, F1) : Les consignes de construction et les réserves de la critique des directions n'atteignent pas le constructeur. Le rôle 06 ne lit que le cahier de directions.json, et la…
- `PR-020` (roles/06-gabarit.md, F2) : Le rôle 06 empile 9 règles restaurant et 23 « leçons intégrées » de micro-CSS (margin-left d'un .wrap, word-spacing, :is(.composant + script)). Elles sont lues par trois…
- `PR-027` (workflow.js (coût), F2) : La dépense se concentre sur des boucles qui bougent peu la note. EG : 45 jurys opus high, 30 révisions, puis 7 révisions et 7 jurys finaux pour un gain moyen de 0,5 à…

**Cause racine** : Les leçons sont écrites en fin de tâche, jamais relues ni converties en code ; pas de remontée des défauts communs au socle en cours de run ; contrat d'entrée de 06 limité au cahier.

**Où dans l'agent** : workflow.js (socle(), ORDRE l.35, PORT l.169), roles/06-gabarit.md, roles/10-cloture.md, README.

**Modification** : 1) socle() injecte « lis agents/lecons/portfolio-<rôle>.md » ; la clôture dédoublonne et convertit en règle de controle-gabarit.mjs toute leçon mesurable. 2) Après les 3 premiers jurys, un agent « défauts communs » (sonnet high) agrège les corrections, corrige le socle une fois et pousse le correctif dans les gabarits par script. 3) Réécrire 06 par phase, en retirant ce que le contrôle mesure. 4) Ajouter 'jury' à ORDRE ; `scripts/serve-gabarit.sh` (port libre, PID) ; `data/portfolio-indicateurs.json` (note stricte, F0/F1, poids, coût par collection) alimenté par la clôture ; clôture qui rend `pret_a_publier` sans lancer publier.sh.

### G19 · Galerie et hub : libellés faux, vignettes périmées, pitchs de cahier (P1)

**Ampleur** : 37 constats (F1 10, F2 23, F3 4), 18 gabarits nommés, collections : entreprise-generale 13, restaurants 10, installation-electrique 8, avocats 4, processus 2.

**Ce qu'on voit** : « Parcours : devis, réalisations, visite » sur les 15 cartes avocats, « inscription » pour un contrat de maintenance, vignettes de d14, d04, d06 qui montrent un état corrigé depuis, pitchs de 24 à 60 mots en jargon (« largeurs basculent de 9/12 à 3/12 »), ordre d01-d15 brut, galerie restaurants hors format (sans pied KYW, PNG de 7,7 Mo, « Les 20 restaurants »).

**Exemples et preuves** :
- `TAV-017` (galerie dist/portfolio/avocats/, F1) : Les cartes de la galerie annoncent des parcours au vocabulaire du bâtiment : « Parcours : devis, réalisations, rendez-vous », « rendez-vous, devis, visite ». Pour un…
- `TIE-015` (galerie, F2) : La galerie affiche « Parcours : devis, inscription » pour d08 et d13 : le code V7 (contrat de maintenance pour ce métier) est traduit par le libellé « inscription »…
- `EG-T-019` (entreprise-generale-d14-regles-de-chantier (vignette), F1) : La vignette de d14 dans la galerie montre encore la phrase fausse « Transparence du devis à la fin de chantier » que BILAN.md dit corrigée dans les gabarits. Les…
- `RT-011` (galerie /gabarits/, F1) : La galerie des restaurants ne suit pas le format des trois autres métiers. Le lien de /portfolio/ mène à /gabarits/ (et non /portfolio/restaurants/). La page n'a ni pied…
- `EG-T-020` (galerie, F2) : Les pitchs de la galerie sont les phrases de cahier de conception, en jargon interne : « largeurs basculent de 9/12 à 3/12 au défilement », « Le site est un plan plié…

**Cause racine** : scripts/portfolio.mjs a une table PARCOURS (l.14) et CATEGORIES (l.10) en dur ; la clôture (10) recopie apercu.png sans recapturer ; directions.json n'a ni pitch pour prospect ni libellé court de segment ; la galerie restaurant vient d'un ancien script.

**Où dans l'agent** : scripts/portfolio.mjs l.10-14 et l.56-72, roles/10-cloture.md (point 3), roles/04-directions.md (cahier), scripts/galerie.mjs.

**Modification** : 1) portfolio.mjs lit les libellés de parcours et de segments (`libelle_court`) et la catégorie dans fiche-metier.json ; tables en dur supprimées. 2) 04 : champs `pitch_galerie` (≤ 18 mots, bénéfice pour le prospect, sans jargon) et `profil` (pour qui) ; la galerie regroupe par profil. 3) 10 : recapture systématique des aperçus (capture-gabarit, 1440×900, WebP) et contrôle des dates avant `pnpm index`. 4) Migrer la galerie restaurants au même générateur.

### G23 · Les actifs manquants sont remplacés par des substituts visibles (P1)

**Ampleur** : 28 constats (F0 1, F1 4, F2 17, F3 6), 29 gabarits nommés, collections : avocats 12, restaurants 9, entreprise-generale 6, installation-electrique 1.

**Ce qu'on voit** : Pastilles « PC » / « IP » codées de sept façons, carrés « S » / « J » pour Sara et Jordan, « PHOTO À VENIR », cadres vides, pages « Le patron » sans patron (porte de garage à la place), arche-signature remplie d'un monogramme.

**Exemples et preuves** :
- `AV2-d06-011` (avocats-d06, F1) : Placeholders visibles : fiches Perrine Colot et Inès Pierard avec cadre « PC » / « IP » et légende « Portrait à fournir ».
- `RE-collage-003` (collage, F1) : Placeholders visibles « PHOTO À VENIR » sur deux grandes cartes jaunes (Sara, Jordan).
- `AV3-d13-02` (avocats-d13, F1) : Page Avocats : Perrine Colot et Inès Pierard sont représentées par les lettres minuscules « PC » et « IP » qui flottent dans une zone vide de 190×224 px. On croit à une…
- `EG-d03-004` (entreprise-generale-d03-nom-du-patron, F1) : « Le patron » / « Eric Depasse » sans portrait : la section patron montre une maison, la page « Le patron » une façade en cours d'isolation légendée « Même type de…
- `RE3-MA-022` (maree, F2) : /histoire/, équipe : Sara et Jordan sont représentés par une lettre géante « S » / « J » flottant dans le vide (pas de cadre, pas de photo), ce qui se lit comme une…

**Cause racine** : Le socle n'a pas de composant « personne sans photo » ; les directions (04) centrent un concept sur une personne ou un portrait sans vérifier que la photo existe ; la leçon du 23/12 dans 06 interdit les initiales dans la signature mais les autorise ailleurs.

**Où dans l'agent** : socle _socle-<slug> (composants), roles/04-directions.md (concept), roles/06-gabarit.md (Leçons, 23/12).

**Modification** : 1) Composant socle `Personne.astro` : avec photo, portrait recadré depuis actifs.json ; sans photo, une ligne de texte (nom, rôle accordé, matières) dans la liste, jamais une case, une initiale ou une icône. 2) 04 : une direction « patron » ou « équipe » exige au moins un portrait réel dans actifs.json. 3) controle-gabarit.mjs : FAIL sur un élément de 1 à 3 lettres majuscules seul dans une case d'image, ou sur « photo à venir / à fournir ».

### G21 · Composants de données du socle restaurant faux (horaires, statut d'ouverture) (P1)

**Ampleur** : 16 constats (F0 1, F1 8, F2 5, F3 2), 13 gabarits nommés, collections : restaurants 16.

**Ce qu'on voit** : 12 gabarits restaurants sur 15 calculent « ouvert / fermé » avec l'horloge du visiteur : trois disent « ouvert jusqu'à 21:00 » quand deux autres disent « fermé » ; Noël non géré ; saison et date figées.

**Exemples et preuves** :
- `RT-001` (transversal (12 gabarits sauf encre, maree, nocturne), F0) : Statut d'ouverture faux selon le fuseau du visiteur : 12 gabarits sur 15 calculent « ouvert / fermé » avec l'heure locale du navigateur (getHours) et pas…
- `RE2-fo-005` (forno, F1) : Le badge « C'est ouvert jusqu'à 21:00 » est calculé dans le fuseau du visiteur (new Date, getDay, setHours, sans Europe/Brussels). Test à 20:35 UTC, donc 21:35 à Namur,…
- `RE2-jo-008` (journee, F1) : L'horloge (« 20:33 »), le badge « ouvert jusqu'à 21:00 » et l'invitation « Il est 20h33 » utilisent l'heure locale du visiteur : à 21:33 à Namur, le restaurant fermé…

**Cause racine** : La première collection (avant l'agent) n'avait pas de socle commun ; l'agent hérite de gabarits/_socle sans fonction d'horaires partagée.

**Où dans l'agent** : gabarits/_socle (et _socle-<slug>), gabarits restaurants existants.

**Modification** : 1) Socle : `src/lib/horaires.ts` unique (fuseau Europe/Brussels, jours fériés belges, fermetures exceptionnelles de donnees.json), utilisé par tout badge d'état. 2) Rétro-application aux 12 gabarits restaurants (F0 visible du prospect). 3) controle-gabarit.mjs : le badge rendu avec TZ=UTC et TZ=Europe/Brussels à la même heure doit être identique.

### G17 · Accessibilité de détail non mesurée sur tous les états (P2)

**Ampleur** : 135 constats (F1 14, F2 62, F3 59), 54 gabarits nommés, collections : avocats 42, restaurants 37, entreprise-generale 29, installation-electrique 26, processus 1.

**Ce qu'on voit** : Contraste de couleurs d'accent sous 4,5:1 (rouge d12 4,19, numéros cuivre braise 2,8, années invisibles d01 avocats 1,3), focus invisible sur sections sombres ou SVG, cibles de 13 à 22 px, deux contentinfo par page, aria-label sur des <p> (SplitText), noms accessibles doublés, mix-blend-mode illisible, focus sur des faces cachées, reduced motion qui cache des images.

**Exemples et preuves** :
- `EG3-d12-002` (entreprise-generale-d12-maison-thermique, F1) : Texte blanc #FBF4F1 sur le rouge d'accent à 4,19:1, sous le seuil AA de 4,5:1, pour des textes de 15 à 20 px : sous-titre du hero, « Aucun poste choisi », bouton «…
- `AV-d01-004` (avocats-d01, F1) : Fiches avocat : la colonne des années du parcours (registre__cote) est quasi invisible, gris doux sur kraft (contraste ≈ 1,3:1) ; axe ne la détecte pas à cause du grain…
- `EG-d04-001` (entreprise-generale-d04-registre-des-chantiers, F1) : Les titres du registre (59 px) passent en mix-blend-mode: difference au-dessus de la photo d'aperçu : la fin des titres (« baie cintrée* », « en pierre* », « terrasse*…
- `AV3-d14-06` (avocats-d14, F1) : Les deux liens de choix de voie (« Par consentement mutuel », « Pour désunion irrémédiable »), interaction principale du site, n'ont aucun contour au focus.
- `AV3-d13-01` (avocats-d13, F1) : Au clavier, le focus atterrit sur les liens d'affiches non affichées : à la 12e tabulation, le focus est sur « Rendez-vous pour cette matière » de l'affiche 03 alors que…

**Cause racine** : axe ne voit pas les fonds en background-image ni les états interpolés ; le pied KYW est un <footer> à côté de celui du gabarit ; l'utilitaire SplitText du socle pose aria-label ; aucune mesure des cibles ni du focus sur fond réel.

**Où dans l'agent** : packages/kyw-footer, socle (engine SplitText, tokens de focus), controle absent.

**Modification** : 1) kyw-footer rendu en <div role="contentinfo"> fusionné au pied du gabarit (un seul repère). 2) SplitText du socle : texte entier en .sr-only + lignes aria-hidden. 3) Tokens de focus par fond (clair / sombre / accent) dans le socle. 4) controle-gabarit.mjs : contraste calculé sur capture (pixels sous le texte) à 3 positions de défilement, cibles < 24 px, anneau de focus visible (différence de pixels avant/après focus) sur 40 Tab, focus sur élément invisible, reduced motion sans élément d'opacité < 0,1.

### G18 · Retours au vocabulaire générique et micro-typographie trop petite (P2)

**Ampleur** : 107 constats (F0 1, F1 13, F2 55, F3 38), 51 gabarits nommés, collections : restaurants 40, avocats 27, installation-electrique 24, entreprise-generale 16.

**Ce qu'on voit** : Cartes blanches arrondies à ombre (kit SaaS), pilules, marqueurs ▶ natifs, puces par défaut, cartes à onglets « Excellence / Exigence », display utilisée en petit corps, mono en texte courant, capitales condensées sur des questions longues, letter-spacing négatif qui colle les lettres, 51 éléments sous 13 px.

**Exemples et preuves** :
- `IE3-d13-003` (installation-electrique-d13, F1) : « Effet IA générique » : cartes blanches à coins arrondis et ombre portée partout (étapes, « Pour qui », garanties, devis, mise en main), puces vertes, petits badges «…
- `AV3-d12-01` (avocats-d12, F1) : Effet de gabarit générique : cartes blanches à coins arrondis et ombre douce partout (matières, avocats, valeurs, formulaire), grand panneau gris arrondi. Hors du héros,…
- `IE3-d12-006` (installation-electrique-d12, F2) : La FAQ utilise des <details> avec le marqueur ▶ natif du navigateur, non stylé : rupture nette avec le système typographique soigné du reste.
- `RE-ardoise-007` (ardoise, F2) : 51 éléments textuels sous 13 px à 1440 (étiquettes 12 px, badges « exemple », « mer. et ven. ») et liens de nav mobiles à 11 px.
- `IE2-d09-004` (installation-electrique-d09, F2) : Titres Cabinet Grotesk 900 à letter-spacing −0,04 em (−3,7 px à 92 px) : les lettres se touchent (« électricien. », « Quatre lots ») ; même réglage sur tous les titres…

**Cause racine** : 06 ne contient pas de liste anti-générique ; les sections secondaires sont laissées au socle ; aucun seuil de taille.

**Où dans l'agent** : roles/06-gabarit.md (phase 2), socle (styles par défaut), roles/05-critique-directions.md (point 3).

**Modification** : 1) Socle : styles neutres sans rayon ni ombre par défaut, summary sans marqueur natif, listes sans puces par défaut. 2) 06 phase 2 : liste anti-générique (cartes arrondies ombrées, pilules partout, grille 3×3 de cartes, icônes génériques) interdite sauf justification du cahier ; display jamais sous 24 px ; mono jamais en paragraphe de plus de 2 lignes. 3) controle-gabarit.mjs : texte < 12 px (FAIL), < 13 px (WARN au-delà de 10 éléments), box-shadow + border-radius ≥ 12 px sur plus de 6 éléments (WARN), letter-spacing < -0,02em sur texte < 24 px (FAIL).

### G22 · SEO et métadonnées par défaut du socle (P2)

**Ampleur** : 67 constats (F0 2, F1 7, F2 11, F3 47), 53 gabarits nommés, collections : entreprise-generale 21, restaurants 21, installation-electrique 16, avocats 9.

**Ce qu'on voit** : Description de l'accueil réutilisée par la 404 et identique entre gabarits, canonical de la 404 vers /404/, og:image unique ou du socle, JSON-LD identique sur toutes les pages sans BreadcrumbList, FAQPage, priceRange ni openingHours, descriptions concaténées « Nom : Résumé » ou « (Namur) (Namur) », package.json « Socle Astro neutre ».

**Exemples et preuves** :
- `IE-d05-001` (installation-electrique-d05, F1) : Meta descriptions fautives sur 8 fiches : « … Dyvelec, électricien à Boninne (Namur) (Namur). » (doublon de « (Namur) »).
- `EG2-d06-006` (d06-projet-en-quatre-questions, F1) : og.jpg est l'image générique du socle (même empreinte md5). L'ETAT disait « og.jpg du socle à remplacer » : le partage du lien n'affiche pas le gabarit.
- `EG-d01-024` (entreprise-generale-d01-coupe-de-mur, F3) : La 404 reprend la meta description de l'accueil et déclare un canonical vers /404/ ; titre « Couche introuvable » bien dans le ton.
- `RE3-TR-007` (transversal (maree, nocturne, quatre-mains, velours, verger), F3) : JSON-LD Restaurant minimal : ni priceRange (67 €), ni hasMenu, ni aggregateRating (4,8/212 disponible), ni email ; méta descriptions fautives « de Les Potes au Feu »…
- `IE2-tr-008` (installation-electrique-d06…d10 (transversal), F3) : Obligations KYW tenues sur 85 pages : noindex, mention « Maquette KYW, certaines données sont illustratives », un seul logo kyw-footer ; lang=fr, canonical, og:image,…

**Cause racine** : SEO.astro du socle n'a qu'une description par défaut et un JSON-LD global ; les gabarits ne surchargent pas ; aucun contrôle.

**Où dans l'agent** : socle (SEO.astro, Base.astro), roles/06-gabarit.md, controle absent.

**Modification** : 1) Socle : SEO.astro exige `description` par page (erreur de build sinon), génère og:image par page à partir de la photo principale, canonical absent sur la 404, JSON-LD par type de page (LocalBusiness métier + openingHours + priceRange, Service, FAQPage, BreadcrumbList). 2) controle-gabarit.mjs : descriptions uniques dans le gabarit, 70 à 160 caractères, pas de répétition de mot de lieu, title spécifique de l'accueil, package.json renommé.

## 4. Plan de modifications ordonné

**1. Charte de véracité et lexique interdit (G01, G02, G03)** : Réécrire la section « Règles apprises » de `roles/06-gabarit.md` (null = bloc absent, liste de ce qui ne s'invente jamais, aucun méta-texte, mention unique du pied KYW) ; remplacer `donnees_exemple_necessaires` par `donnees_consommees` dans `roles/04-directions.md` ; règle A_REMPLACER dans `roles/05-critique-directions.md` ; `roles/01-client-reference.md` ne promet plus que « les gabarits compléteront » ; `roles/07-jury.md` et `08-revision.md` ne réclament plus de données null.

**2. Étape 1b vérification des données et étape 1c imagerie (G04, G08, G23, G03)** : Nouveaux rôles `roles/01b-verification-donnees.md` et `roles/01c-imagerie.md` (opus high), appelés par workflow.js après `client-reference` : donnees.json normalisé, `interdits.txt`, `exemples.json`, `a-demander-au-client.md`, `actifs.json` (chantier, sujet, phase, netteté, largeur max, visage), `segments[].demontrable` ajouté à fiche-metier.json.

**3. Outils de contrôle bloquants (G07 et volet mesurable de tous les autres)** : `scripts/capture-gabarit.mjs` (toutes les routes de dist/gabarits/<id>/, 5 largeurs, mouvement réduit, positions d'épinglage, 404 du gabarit) et `scripts/controle-gabarit.mjs` (rendu réel : débordements sous clip, chevauchements, pied KYW visible, contraste sur pixels, cibles, tailles, h1, tel dans l'en-tête, lexique interdit via scan-brouillon.py étendu, valeurs absentes des données, typographie, srcset et poids, JS selon M, longueur des pins, phrases répétées, formulaire soumis). workflow.js : l'étape captures devient un script, la phase 3 doit rendre 0 FAIL avant tout jury.

**4. Jury refondu (G06)** : workflow.js : `preuves` (sonnet medium) → `critique` (agent neuf, autre modèle que la phase 2, captures et mesures seulement) → verdict calculé (note stricte ≥ `seuil_strict` 7,2, 0 F0/F1, ≤ 2 F2 design/usabilité, controle à 0 FAIL) ; suppression de l'offset + 1,1 et de la promotion l.187 ; étalon noté en aveugle ; passe finition F2 ; garde F0/F1 après la revue de collection.

**5. Socle commun enrichi (G05, G11, G12, G13, G14, G17, G21, G22)** : Un `gabarits/_socle-portfolio/` (opus high, maintenu entre collections) dont dérive chaque `_socle-<slug>` : `fr()` et `de()`, Photo avec variantes et largeur max, EnTete mobile accessible, Formulaire piloté par `parcours[].formulaire`, Personne sans photo, horaires en Europe/Brussels, SEO par page, moteur chargé selon le code M, pas de loader ni de rideau par défaut, kyw-footer en un seul repère et logo réduit, SplitText accessible. Prompt de l'étape 5 réécrit en rôle `roles/05b-socle.md`.

**6. Directions : diversité vue, pages intérieures, premier écran (G09, G10, G15, G16, G19)** : Dans `roles/04-directions.md` : matrice assertée par script (chantier d'ouverture, fond perçu, accent, type de héros, sujet du premier écran, blocs de contenu), `pages_interieures`, `consignes_construction`, règle de premier écran, signature lisible en image fixe et pin ≤ 150 vh, `pitch_galerie` et `profil`. workflow.js : phase 2b pages intérieures et barrière « planche des heros » avant les jurys.

**7. Galerie et clôture (G19, G20)** : `scripts/portfolio.mjs` lit libellés et catégorie dans fiche-metier.json, recapture les aperçus en WebP, regroupe par profil ; galerie restaurants migrée ; clôture sans publication (rend `pret_a_publier`) ; `data/portfolio-indicateurs.json`.

**8. Mémoire et outillage (G20)** : Leçons lues au démarrage via socle(), converties en contrôles en clôture ; agent « défauts communs » après les 3 premiers jurys ; `roles/06-gabarit.md` réécrit par phase et allégé ; 'jury' ajouté à ORDRE ; `scripts/serve-gabarit.sh` ; README resynchronisé.

**9. Rétro-application aux collections publiées** : Corriger d'abord les F0 visibles : statut d'ouverture des 12 gabarits restaurants, pied KYW de quatre-mains, chevauchement de d12 EG ; puis passer controle-gabarit.mjs sur les 60 gabarits et retirer le méta-texte, les faits inventés et les phrases interdites.

## 5. Coût et modèles

Le run EG a coûté 45 jurys, 30 révisions, puis 7 révisions et 7 jurys finaux pour 0,5 à 0,8 point, parce que des défauts de socle ont été corrigés 15 fois par des réviseurs Opus et que la diversité n'était vue qu'en fin de chaîne. Les changements ci-dessus déplacent l'effort vers l'amont (1b, 1c, socle commun, barrière des heros) et vers des scripts : on attend moins de passes de jury, des réviseurs sonnet pour la finition, et Opus réservé aux directions, à la signature, aux pages intérieures, à l'imagerie et à la vérification des données. Haiku ne sert plus à juger des captures (il déclarait « ok » des captures voilées).

## 6. Critique de complétude

Relecture du 23/12/2026 sur les 17 fichiers sources, `synthese.json` et le dépôt. Méthode : matrice gabarit × aspect calculée sur les `inspection-*.json`, pages construites comparées aux pages mesurées (`.shots-revue-*/mesure*.json`), relecture des 16 F0 et des 96 rattachements par aspect, recherche dans les 23 modifications de chaque constat processus (PR-001 à PR-030), contrôle des causes racines dans `workflow.js` et `scan-brouillon.py`, confrontation à `CLAUDE.md`.

### 6.1 Ce qui tient

- **Couverture des gabarits** : 60 sur 60 inspectés (15 par collection, lots de 5), chaque gabarit a sa note et ses forces/faiblesses. Les 4 collections ont leur revue transversale.
- **Pages** : chaque page construite a été mesurée, sauf pour avocats-d01 où 4 mémos sur 43 ont été mesurés. Comblé ici : les 43 mémos ont été lus par script (texte de `<main>`) ; ils renvoient tous vers avocatsheger.be (« Lire la suite sur avocatsheger.be ») et comptent 99 à 187 mots. Cela confirme AV-d01-005 sans ajouter de défaut neuf. Les libellés de brouillon n'y apparaissent que dans « Un incendie, par exemple », un faux positif.
- **Causes racines** : celles qu'on a contrôlées sont prouvées. `workflow.js` l.187 promeut bien un verdict non accepté en `ACCEPTE` (G06, PR-002). `roles/07-jury.md` l.31 contient bien l'offset « + 1,1 ». `scripts/scan-brouillon.py` ne lit bien que `dist/<slug>/<variante>/` (G02). `workflow.js` l.78 et l.123 passent bien `--colonnes`/`--largeur` à planche.py (PR-019).
- **Sondage de 7 constats tirés au hasard** (graine 2312), tous confirmés dans `dist/` ou dans les captures :
  - RE-ardoise-010 : « EXEMPLE D'AVIS » présent dans `ardoise/histoire/`.
  - AV3-d15-06 : la phrase « Les montants et les règles sont à vérifier avec un avocat. » est bien dans `avocats-d15/questions/`.
  - AV3-c15 : « facebook/linkedin » en minuscules sur d11, d13, d14 et d15, avec la majuscule sur d12.
  - IE2-d10-013 : `panneaux-toit-plat.webp` pèse 304 116 o.
  - AV-d01-010 : capture `w768-home-top.png` relue (logo sur 2 lignes, téléphone coupé, « Constructio »).
  - IE-d04-006 : les captures `m-d04-*` existent.
  - RE2-gu-015 : 19 apostrophes droites comptées contre 16 annoncées, le constat tient.
- **Conformité à CLAUDE.md** : la mention obligatoire « Maquette KYW, certaines données sont illustratives » est portée par `packages/kyw-footer/KywFooter.astro` (prop `note`). L'exception « hors pied KYW » du lexique interdit (G02) la préserve donc. La clôture qui rend `pret_a_publier` sans lancer `publier.sh` (G20) respecte la règle « publier = scripts/publier.sh ». Le suivi (`REGLE-SUIVI`) est déjà prévu par `agents/portfolio-creation/README.md` (§ Suivi).

### 6.2 Manques trouvés

1. **Contradiction G01 ↔ G04.** G01-3 veut des textes `exemples.json` « identiques dans les 15 gabarits ». G04-3 met en FAIL toute phrase de plus de 40 caractères identique dans 3 gabarits ou plus. En l'état, le contrôle ferait échouer le registre que l'autre règle impose. **Ajout** : les phrases issues d'`exemples.json` (et du pied KYW) sont en liste blanche du contrôle de répétition. Mieux : `exemples.json` donne pour chaque entrée une matière, et chaque gabarit la réécrit dans sa voix (G04-2). Le contrôle de répétition s'applique alors aussi.
2. **Contradiction interne à G02.** Le lexique interdit contient « exemple » et « illustratif », avec un FAIL au premier libellé hors pied. Pourtant G02-2 autorise « une mention discrète par section » pour les blocs venus d'`exemples.json`, et cette mention contiendrait ces mots. **Ajout** : supprimer G02-2. Un texte d'`exemples.json` ne contient par construction aucun fait (G01-3), donc il ne demande aucune mention. La seule mention reste celle du pied KYW.
3. **G01-4 sans règle d'exclusion.** « FAIL pour toute valeur absente de donnees.json » attrapera aussi les numéros d'ordre (01, 02…), les compteurs de navigation (« 1/5 »), l'année du pied, les tailles d'interface et les codes de la direction (« BV 07 »). Sans exclusions, le contrôle sera vite désactivé. **Ajout** : les exclusions se déclarent dans `controle-gabarit.mjs` : entier ≤ 99 dans un élément `[data-ordre]`, contenu de `.kyw-footer`, année courante dans le pied, attributs `aria-*`. Toute autre exclusion s'écrit avec une justification dans le FICHE.md du gabarit.
4. **Rattachements par motif erronés sur des constats graves.** Les comptes par problème (tableau § 2) sont donc approximatifs. Exemples parmi les 16 F0 :
   - PR-001 (jury jamais indépendant) est rattaché à G02 et G11, au lieu de G06 seul.
   - RE3-QM-047 (pied KYW peint sous le fond) est rattaché à G02, au lieu de G07 et G15.
   - RE2-jo-001 (accroche « un café à 7h », offre inventée) est rattaché à G04 seul, au lieu de G01 et G03.
   - RT-001 (statut d'ouverture selon le fuseau) est rattaché à G09, au lieu de G21 seul.
   - IE-d03-001 est rattaché à G22 (SEO) sans rapport.

   Parmi les rattachements par aspect seul (11 F1), d'autres sont faux :
   - RE-ardoise-004 (pas de menu mobile) est classé G16, au lieu de G14.
   - RE3-MA-012 et IE3-d11-002 (états de signature) sont classés G16 et G09, au lieu de G15.
   - AV-d01-001 et AV-d01-002 (dates d'équipe fausses) sont classés G04 seul, au lieu de G04 et G01.
   - PR-014 (directions trop littérales) est classé G06 et G17, au lieu de G09.
   - PR-013 (client unique) est classé G20, au lieu de G03.

   **Ajout** : les corrections sont listées dans `synthese.json` → `critique_completude.rattachements_corriges`. Les priorités P0/P1 ne changent pas : les problèmes visés restent les mêmes. Seuls les décomptes bougent de quelques unités.
5. **Constats processus sans modification.** Cinq constats de `processus.json` ne trouvent aucune réponse dans les 23 modifications ni dans le plan. **Ajout** au plan (étape 8) :
   - PR-014, l'étalon recopié par les cahiers. Dans `roles/04-directions.md` : « une direction emprunte à sa référence un principe, jamais l'ouverture entière ». `05-critique-directions.md` vérifie ce point et le contrôle de copie quitte les leçons pour le rôle 04.
   - PR-015, la critique des directions documentée à 2 tours et menée à 4. Le budget passe à 3 tours dans le README et dans `workflow.js`, sans relance manuelle, et `tour_depart` est documenté.
   - PR-019, les options `--colonnes`/`--largeur` passées à planche.py. Elles sont retirées des l.78 et l.123 de `workflow.js`, ou planche.py est corrigé pour les accepter.
   - PR-025, le cadrage qui tourne avant le choix du client en mode `prospects`. Il passe après `01a-choix-client`, ou ses segments sont recalculés après `01b`.
   - PR-029, le calcul des familles en composantes connexes. Un S dominant ne lie plus deux familles (seuil : 3 codes sur 5 hors S), et une famille de plus de 25 % des sites est scindée par script.
6. **Captures des références encore confiées à haiku.** G07-3 retire haiku des captures de gabarits. L'agent de captures des sites de référence (`workflow.js` l.123, collecte) reste haiku low, alors qu'il juge lui-même ses planches (PR-017). **Ajout** : le contrôle « vue voilée ou vide » devient un script (variance de pixels, détection de modale) et le Read de planche passe à sonnet.
7. **Plan pensé pour le bâtiment ; le prochain CDM est la consultance de gestion.** Plusieurs modifications supposent des chantiers :
   - les champs `chantier`, `phase`, « en cours / fini » d'`actifs.json` (G08) ;
   - la contrainte `chantier_ouverture` de la matrice de diversité (G09) ;
   - « téléphone dans l'en-tête si V3 essentiel » (G14) ;
   - le JSON-LD « LocalBusiness métier + openingHours » (G22).

   Pour un cabinet de conseil (L16 à L18), la matière est surtout faite de personnes, de méthodes, de références clients souvent confidentielles et de chiffres d'impact non publiés. **Ajout** : `actifs.json` s'écrit par `type` (personne / lieu / réalisation / objet / document), et les champs propres au bâtiment deviennent optionnels. La matrice G09 compte les `sujet_ouverture`, quel que soit le type. La charte G01 ajoute à sa liste « noms de clients, logos de clients, chiffres d'impact, études de cas ». Le cadrage (00) déclare les parcours d'urgence (V3), sans les présumer.
8. **G17-1 touche un paquet partagé.** « kyw-footer fusionné au pied du gabarit » modifie `packages/kyw-footer`, que tous les sites de `sites/` utilisent aussi. CLAUDE.md impose ce composant sur chaque page. **Ajout** : on ajoute à `KywFooter.astro` une prop `repere` (`footer` par défaut, `div` pour les gabarits) qui ne change rien aux sites existants. Le composant reste rendu partout, et on ne le fond jamais dans un pied de gabarit qui le remplacerait. Sinon, il faudrait reconstruire et republier tous les sites.
9. **G22 doit rappeler que noindex reste obligatoire.** L'enrichissement SEO (JSON-LD par page, og:image, canonical) ne doit pas retirer `<meta name="robots" content="noindex">`. **Ajout** : `controle-gabarit.mjs` met en FAIL toute page sans `noindex` ou sans la mention du pied KYW (règle CLAUDE.md).
10. **Contre-expertise non tracée.** Le rapport annonce 13 constats « non retenus » après contre-expertise : 13 F1, dont IE2-d06-001 (prix de borne inventé), qu'on retrouve pourtant en exemple ailleurs. Leurs motifs de rejet ne figurent dans aucun fichier, et les scripts `.shots-revue-verif-*` n'ont pas de résultat écrit. **Ajout** : la liste figure dans `synthese.json` (`non_retenus`) ; le motif reste à documenter par la session qui a fait la contre-expertise. Jusque-là, ces 13 constats doivent être traités comme ouverts lors de la rétro-application (étape 9).
11. **Une case vide de la matrice gabarit × aspect ne distingue pas « vérifié, rien à signaler » de « non examiné ».** On compte environ 70 cases vides sur 660, les plus nombreuses sur EG-d13 et EG-d14 (5 aspects vides chacun). Les résumés d'inspection affirment des contrôles techniques sur tous les gabarits (noindex, débordement, console, 404), ce qui couvre une partie des cases SEO et technique, mais pas Typographie, Image ou Pages intérieures. **Comblé pour EG-d13 et EG-d14** à partir des mesures existantes (`.shots-revue-entreprise-generale-3/mesure.json`) et de `dist/` :
    - **EG-d13 · Accessibilité** : rien à signaler. Les briques-photos ont `alt=""` mais sont dans des liens nommés par leur légende (« Porte encadrée de pierre »).
    - **EG-d13 · Typographie** (F3, G05) : 1 à 6 espaces insécables manquantes par page (avant « : ; ? ! » ou autour des guillemets), sur les 13 pages.
    - **EG-d13 · SEO** (F3, G22) : 13 titres distincts pour 14 pages.
    - **EG-d14 · Image et photo** (F2, G08/G10) : 3 photos sur un accueil de 9 751 px à 1440 et 1 seule photo sur `/services/` (4 774 px). La direction « règles de chantier » se lit comme un long document sans preuve visuelle.
    - **EG-d14 · Typographie** (F3, G05) : 8 espaces insécables manquantes sur l'accueil, 6 sur `/devis/`.
    - **EG-d14 · SEO** (F3, G22) : la 404 reprend la description de l'accueil.
    - **EG-d14 · Accessibilité, Interaction** : aucun contraste faible ni texte trop petit mesuré (`lowcN` = 0, `smallTN` = 0), mouvement réduit pris en charge en CSS. Rien d'autre n'est mesurable sans nouvelle capture.

    **Ajout au format d'inspection** (pour la prochaine revue) : chaque `par_gabarit` porte `aspects_verifies: {aspect: "RAS" | [ids]}`, ce qui rend une case vide impossible.

### 6.3 Effet sur le plan

Le plan reste valable. Ces corrections le précisent sans en changer l'ordre :
- **Étape 1** : supprimer G02-2 et ajouter à la charte G01 les données propres au conseil.
- **Étape 2** : `actifs.json` décrit chaque actif par son type.
- **Étape 3** : contrôles avec liste blanche et exclusions déclarées, FAIL si `noindex` ou la mention KYW manque.
- **Étape 5** : prop `repere` de kyw-footer au lieu d'une fusion.
- **Étape 8** : PR-014, PR-015, PR-019, PR-025 et PR-029, plus le script de vue voilée.
- **Étape 9** : les 13 non retenus restent ouverts.
