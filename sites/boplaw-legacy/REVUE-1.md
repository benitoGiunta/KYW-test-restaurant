# Revue legacy · Boplaw Avocats · passe 1

Verdict : A_CORRIGER (0 F0, 0 F1, 8 F2, 9 F3)

Lecture en une ligne de l'idée du site (formée sur les captures) : le bleu du logo en bandeau, puis les quatre associés debout sur blanc, et un site sobre qui mène à une matière, un avocat, un appel.

Scores /10 :
- design 6 : charte tenue et lisible, mais photo du hero étroite à 1440 px et en-tête mobile sur deux rangées (`rel/P1.png`, `rel/P3.png`).
- usabilité 7,5 : téléphone et rendez-vous au premier écran à sept tailles mesurées, 0 lien mort ; cibles de 25 px sur plusieurs listes.
- créativité 5 : la coupe haute bleue / basse blanche est la seule idée ; les pages intérieures sont identiques entre elles.
- contenu 6,5 : faits exacts et sourcés ; accueil et page cabinet se répètent, chapôs de matières redondants.
- technique 8,5 : axe 0 violation (16 pages, 390 et 1440), 0 erreur console, 0 débordement de 320 à 1440, sloplint 0 FAIL ; pas de JSON-LD.

## Contrôles faits

- Grep du § 9 sur `dist/boplaw/legacy/` : 0 occurrence. Aucun cookie, `sessionStorage`, iframe ni police tierce.
- Contrôle métier (`QA-revue1.md`) : aucune ligne ALERTE ni « à juger ». Les montants (65, 90, 110 à 150, 50 euros) ne paraissent que sur la page Honoraires et concordent avec la source entière (`textes/les-honoraires-…txt`). Le libellé « première consultation sans frais » de la synthèse QA est faux : la page dit « sans ouverture de dossier », comme la source. Le « résultat obtenu » reste un critère parmi cinq, dans le bloc du mode de calcul.
- Couples avocat ↔ matière (10 matières, texte du dist contre fiches, pages de matières et annuaire) : tous prouvés. Dassonville en droit des biens et en responsabilité : sa fiche. Dassonville en droit pénal : annuaire.
- Annuaire AVOCATS.BE relu en direct le 24/12/2026 : barreau de Namur-Dinant pour les quatre, « Accepte l'aide juridique » pour Me Étienne seul, « Droit pénal » chez Me Dassonville.
- Mentions contre le § 7 : dénomination, forme, BCE, TVA, adresse, téléphone `tel:`, cinq `mailto:`, quatre barreaux, Ordre, AVOCATS.BE, `https://avocats.be/deontologie`, renvoi vie privée : complet. Assureur non publié.
- Formulaire : mise en garde présente ; JS coupé, rien ne part ; JS actif, `mailto:` encodé correctement (« Zoé & fils », « # »), erreurs annoncées et focus sur le premier champ fautif.
- Photos : toutes « publiables » selon l'index. Aucun nom de dossier lisible (`rel/c1.png` à `c4.png`). `og.jpg` à jour. Le mot « BOPLAW » incrusté dans le montage du cabinet est accepté (marque, dit dans l'alt).
- Mention KYW, `noindex`, `lang="fr"`, un seul `h1`, lien d'évitement, menu (Échap, navigation) : conformes.

## Findings

Chemins relatifs à `sites/boplaw-legacy/`. Captures dans `/home/user/KYW-test-restaurant/.shots-boplaw-legacy-revue1/rel/`.

### F2 (mineurs)

1. **F2-01 · Tableau des tarifs sans unité.** `src/pages/les-honoraires-du-cabinet-davocats-boplaw-namur.astro:28`. Le tableau « Tarif des prestations » affiche « Stagiaire 65 euros », « Avocat associé entre 110 et 150 euros » sans dire que c'est un taux horaire ; seul le paragraphe voisin parle de « coût horaire » (`P1.png`, `P4.png`). Jugé non bloquant, car le bloc le dit. Correction : légende « Coût horaire des prestations, selon l'avocat » (mots de la source), sans ajouter TVA ni frais, non publiés.
2. **F2-02 · Répétitions entre accueil et page cabinet.** `src/pages/index.astro:37` et `:40`, `src/data/site.ts:116`, `src/pages/le-cabinet-davocats-boplaw-namur.astro:9` et `:25`. « réparti en plusieurs départements » est écrit deux fois de suite sur l'accueil et deux fois sur la page cabinet ; les quatre blocs d'engagements sont copiés mot pour mot sur les deux pages (`P1.png`). Correction : retirer la première phrase du bloc « Une approche pragmatique », et ne garder sur l'accueil que la présentation courte et le lien.
3. **F2-03 · Titre « Un cabinet accessible » sans rapport avec son texte.** `src/pages/index.astro:36`. Le paragraphe parle du fondateur et des départements. C'est un mot du cabinet, mais ici il reste une affirmation vide. Correction : titre « Le cabinet ».
4. **F2-04 · Chapô des pages matière qui recopie la liste.** `src/pages/[slug].astro:42`. Roulage : « Excès de vitesse, alcool au volant, délit de fuite. » puis la même liste ; social, pénal, famille et biens de même (texte du dist). Correction : pas de chapô sur les pages matière (`m.court` reste sur l'accueil et la page compétences).
5. **F2-05 · En-tête mobile de 123 px sur deux rangées.** `src/styles/page.css:183-188`. Menu en haut à droite, téléphone à gauche et « Rendez-vous » à droite en dessous : 19 % d'un écran 320x640, sur toutes les pages (`P3.png`, `P4.png`). Correction : une rangée (logo, rendez-vous, menu) et le téléphone dans le bandeau, ou une seconde rangée compacte sous 100 px au total.
6. **F2-06 · Cibles de 25 px (le § 8 en demande 44).** Liens « Ses pages de compétences » (`src/pages/[slug].astro:34`), e-mails des Mentions (`src/pages/mentions-legales.astro:18`), lien annuaire (`src/pages/les-membres-du-cabinet-davocats-boplaw-namur.astro:12`). Mesure à 320 px. Correction : classe `simple` (déjà à 44 px) sur les listes, `lien` sur le lien isolé.
7. **F2-07 · Prénom coupé « Jean- / François ».** `h1` de la fiche Dassonville, à 1440, 390 et 320 px (`P2.png`, `P3.png`, `P4.png`). Correction : envelopper « Jean-François » dans un `white-space: nowrap` et vérifier à 320 px.
8. **F2-08 · Aucun JSON-LD.** 0 `application/ld+json` sur les 16 pages mesurées. Correction : `LegalService` dans le layout avec nom, adresse, téléphone, e-mail et géo de `donnees.json`, sans horaires ni note.

### F3 (finitions)

1. **F3-01** `src/pages/index.astro` (hero) : à 1440 px, les quatre associés occupent environ 600 px avec de larges bords blancs (`d-01-hero.png` ; écart déjà noté dans DESIGN.md). Recadrer les marges blanches du fichier pour grandir les personnes, sans couper les pieds à 1440x900.
2. **F3-02** `src/data/site.ts:81` et `:96` : « Les pratiques du commerce » (ancienne loi) et « garde des enfants » (on dit « hébergement ») viennent de la page ancienne du cabinet. Retirer la première ligne en cas de doute et la signaler `a_verifier` ; « garde » peut rester, mot du cabinet.
3. **F3-03** Pages intérieures hors contact : l'adresse n'est pas au premier écran mobile (320, 360, 390 px). L'ajouter au bandeau ou à l'en-tête compact de F2-05.
4. **F3-04** Typographie : 18 contextes distincts avec une espace sécable avant « : », dans les guillemets « » ou entre un nombre et « euros ». Mettre des U+00A0.
5. **F3-05** `src/pages/contact.astro:19` et `:68` : le champ e-mail obligatoire est redondant (le message part de la messagerie du visiteur), et le corps du `mailto:` dit « Remarque » quand le champ s'appelle « Objet de votre demande ». Renommer au moins le champ.
6. **F3-06** Page cabinet, « Notre méthode de travail » : « sous-fardes, immatriculé selon un système codé, encodé, localisé et archivé » est un texte de procédure interne, sans utilité pour le visiteur. Réduire à une phrase ou retirer.
7. **F3-07** Page « Les avocats » : aucune matière sous les portraits, et le lien « L'annuaire des avocats sur avocats.be » n'est pas expliqué. Ajouter les matières de chaque fiche (données déjà là) ou retirer le lien.
8. **F3-08** Politique de confidentialité, « Vos droits » : seuls l'accès et la rectification sont cités (repris du site). Ajouter en information générale exacte l'effacement, l'opposition et la plainte à l'Autorité de protection des données.
9. **F3-09** `public/photos/telephone-1998.webp` n'est appelée par aucune page mais part dans `dist/` (documents sur le bureau, illisibles). La supprimer.

## À confirmer auprès du cabinet (aucune correction du site)

- Mandats non datés écrits au présent (curateur de faillites, administrateur provisoire, médiateur de dettes) ; TVA, frais et date du barème ; photos du site actuel montrant des dossiers nominatifs.

## Ce qui est bien (à ne pas casser)

1. Aucun contenu inventé : ni chiffre, ni « spécialiste », ni horaire ; les « spécialisés » et « meilleurs spécialistes » du site actuel ont disparu.
2. Le tableau des compétences avec les noms des avocats : on va de la matière à la personne en un coup d'œil, à toutes les largeurs.
3. Le formulaire : mise en garde au-dessus du bouton, rien ne part sans JavaScript, erreurs claires, téléphone et e-mail en repli.
