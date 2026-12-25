# REVISION-final3 · entreprise-generale-v2-d11 « Fiche à filets » (25/12)

Verdict : `JURY-final3.md` (A_REVISER, note stricte 6.75). Preuves : captures ciblées port 6340 (1440 et 390,
scratchpad `entreprise-generale-v2-d11/`), mesures Playwright, `qa/controle-revision.json`.

Mesures après révision (accueil) : h1 « Eric Depasse, sur le chantier chaque jour » sur 3 lignes à 1440 (207 px, 276 px
avant la mise en 6/6), photo d'ouverture 600×316 à 1440 (avant : annexe-02 en 4:3 dans 5 colonnes), volet 500×788,
5 coches (rubriques 01-04 et clôture), 1 tampon au premier écran, scrollWidth = largeur à 1440 et 390, 0 erreur JS.

| # | Niv. | Correction | Statut | Preuve / pourquoi |
|---|---|---|---|---|
| 6 | F1 | Six cases administratives entre hero et chantiers | fait | Accueil : ouverture, puis comparaison, puis registre, puis rubriques 01 services, 02 sur chantier, 03 horaires, 04 zone (cochées) ; numéro, TVA, ONSS et début d'activité retirés de l'accueil (lien « Numéro d'entreprise, TVA et ONSS : fiche d'identité » vers /entreprise/). Capture accueil-1440-pleine. |
| 7 | F1 | Premier écran : chantier fini en grand | fait (autre photo) | `garage-piscine-08` (phase `fini` : piscine et plage, muret en pierre) sur 6 colonnes à 1440, tampon « Photo travaux finis » sur la photo. L'annexe bardée (annexe-05) est interdite en grand sur l'accueil par le cahier (elle ouvre d04) et la grange (avant/après) ouvre déjà deux directions (d07, d10) : `directions.json` d11 → `photo_ouverture` garage-piscine-08, `chantier_ouverture` garage-et-piscine ; `matrice-diversite.py` : 0 FAIL, 1 WARN. |
| 8 | F1 | Questions identiques ; « Qui suit nos chantiers » répété | fait | Bloc « Questions » retiré des six services (aucune question propre à un service au dossier : ajouté à `a-demander-au-client.md`) ; rubrique « Qui suit nos chantiers » retirée des fiches. |
| 9 | F1 | Fiches sans récit (demande, travaux, difficulté, résultat) | non fait | Aucune de ces données au dossier (une ligne `texte` par réalisation) ; charte de véracité : rien d'inventé. Demande ajoutée à `a-demander-au-client.md`. La fiche montre ce qui est sûr : états photographiés, services liés, chantiers voisins par service. |
| 10 | F1 | /entreprise/ sans image | fait | `garage-piscine-04` (deux ouvriers sur les fondations, visages non reconnaissables, actifs.json) en tête de page, 600 px, légende à côté. Aucun portrait d'Eric Depasse au dossier. |
| 1 | F2 | Signature partielle sur image fixe | fait | Premier écran : tampon d'état sur la photo d'ouverture ; 100 % : rubriques 01-04 et clôture « Devis et téléphone » cochées (`Rubrique coche`, coche tracée par Pose.astro à l'entrée) ; capture accueil-1440-bas. |
| 2 | F2 | /devis/ : fichier visible après envoi, absent du récapitulatif | fait | Le champ fichier rejoint le formulaire (avant le bouton) au chargement : il se masque avec lui à l'envoi ; noms des fichiers ajoutés au récapitulatif (« Photos ou plans »). Mesure : `dansForm: true` à 1440 et 390. |
| 11 | F2 | Photos portrait étroites, vides à droite, tailles aléatoires | fait (partiel) | Fiches : planche-contact en flex à largeur proportionnelle au format (base = ratio × 22rem, plafonnée à largeur_max) au lieu des pièces 1/3 larges ; photo de tête avec légende à côté (plus de vide à droite). Les portraits d'intérieur restent à 200 px (largeur_max du dossier). |
| 12 | F2 | Registre : hauts des photos décalés | fait | Photo en tête de case (rangée 1), titre et description dessous : hauts alignés dans chaque rangée. |
| 13 | F2 | Devis : cases décalées, vide sous « Type de travaux » | fait | Options alignées sur la colonne des champs, deux colonnes dès 768 px, 44 px de haut. Capture devis-1440. |
| 14 | F2 | Devis : photos en tête, règle après | fait | Ordre : règle « Tous les champs sont obligatoires… », type de travaux, commune, nom, téléphone, message, photos (facultatif), envoi. |
| 15 | F2 | Champ fichier natif en anglais | fait | Input masqué (focus reporté sur le bouton), bouton « Choisir des fichiers », état « Aucun fichier choisi » puis noms (aria-live). |
| 16 | F2 | Comparaison du même pignon en grand | fait | `components/Volet.astro` : premier et dernier état superposés, curseur (input range, clavier), tampon de l'état dominant mis en avant quand le curseur dépasse 35/65 % ; état du milieu à côté avec son tampon ; accueil et fiche bâtiment en pierre. Mouvement réduit : pas de transition. |
| 17 | F2 | H1 en six lignes | fait | « Eric Depasse, sur le chantier chaque jour » (nom insécable), surtitre « Entreprise générale à Malonne » ; 3 lignes à 1440. WARN h1-metier-ville attendu (métier et commune en surtitre, à la demande du jury). |
| 18 | F2 | Toiture et façade ouvre sur une annexe inachevée | fait | `photoService` : à défaut de photo finie parmi les chantiers, la plus aboutie des photos du dossier attribuées au service : `transformation-08` (longère rénovée, toiture neuve, état finitions). |
| 19 | F2 | « Même type de travaux » propose des pavages | fait | Rubrique « Chantiers aux mêmes services » : fiches qui partagent au moins un service, au plus trois, tri par services communs puis type. |
| 20 | F2 | /zone/ : plan de secteur | non fait | Aucune coordonnée ni liste de communes au dossier (« Malonne et environs » + trois provinces) : un plan placerait des lieux inventés. Demande ajoutée à `a-demander-au-client.md`. |
| 21 | F2 | « Services » sans index | fait | `pages/services/index.astro` (six rubriques cochées, résumé, compris, photo, lien) ; navigation, fil d'Ariane et 404 pointent vers /services/. |
| 3 | F3 | « Travaux assurés » | fait | « Travaux réalisés » (/zone/). |
| 4 | F3 | Photo de tête répétée dans « Chantiers liés » ; vignette 04 = comparaison | fait / partiel | Service : la vignette d'un chantier lié n'est jamais la photo de tête. Accueil : la fiche bâtiment en pierre n'a que les trois photos de la série, toutes montrées par la comparaison : sa vignette du registre reste une reprise (aucune autre photo). |
| 5 | F3 | « Eric / Depasse » coupé ; chapeau = h1 | fait | Nom insécable ; chapeau = phrase « devis » des données (la clôture de l'accueil ne la répète plus). |
| 22 | F3 | Tampon à trois places | fait | Une seule place : coin bas droit de la photo (ouverture, registre, états), fond papier, `mix-blend-mode: normal`. |
| 23 | F3 | Agrafe en crochet | fait | Agrafe métallique (dégradé, deux pattes) qui chevauche le bord haut. |
| 24 | F3 | Petits textes gris | non fait | `--t-petit` vaut déjà 15 px ; non repris faute de mesure (une ligne). |
| 25 | F3 | « / » du fil d'Ariane en tête de ligne | fait | La barre suit le mot précédent (`li:not(:last-child)::after`). |
| 26 | F3 | Devis à 360 : nom et horaires cassés | partiel | Boutons d'en-tête resserrés sous 400 px ; non remesuré à 360. |

## Contrôle
Final : 0 FAIL, 25 WARN (page-pauvre 17, image-surdimensionnee 4, cliche-metier 2, h1-metier-ville 1, formulaire-champ-fichier 1). Premier passage : 9 FAIL (texte-trop-petit des tampons
posés sur photo à 118 px, une espace avant « : ») ; tampons à 160 px au moins, `fr()` sur le lien.
