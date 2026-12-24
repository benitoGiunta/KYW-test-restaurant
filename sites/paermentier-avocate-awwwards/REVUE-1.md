# Revue awwwards · Christine Paermentier & Aline Comps · passe 1

Verdict : **BLOQUANT** (un seul F0, correction d'une ligne : lien mort vers le code de déontologie)

Idée lue sur les captures, avant DESIGN.md : deux avocates, deux couleurs, une esperluette sur la couture ; on repère à qui parler selon sa question.

## Scores /10
- Design 7 : duo turquoise / prune et « & » forts et propres au cabinet ; pages intérieures sobres, liste des matières répétée sur l'accueil.
- Usabilité 7 : téléphone dès le premier écran, menu mobile et Échap corrects ; « Venir au cabinet » n'amène pas à l'adresse.
- Créativité 7 : signature typographique et rideau en deux pans ; le reste est une suite de listes à filets.
- Contenu 6 : aucun fait inventé ; peu de matière, redites, typographie française sans insécables.
- Technique 8 : 0 violation axe et 0 débordement (6 pages × 1440, 1024, 768, 390, 360 ; 1920 en plus), 0 erreur console, LCP mobile bridé 876 à 884 ms, CLS 0 (accueil, 2 passes), 149 liens internes sans mort.

## Contrôles
- Build : exit 0, 6 pages (QA-revue1.md). `noindex, nofollow`, mention KYW et logo sur les 6 pages.
- Grep déontologie § 9 : aucune occurrence texte (deux « 20% » viennent de l'encodage de l'URL du plan).
- Faits confrontés à `donnees.json` et au site actuel : noms, années 1999 et 2014, six matières (5 et 1), adresse, téléphone, fax, deux BCE, siège de la SRL Comps : aucun écart. Pas de « spécialiste », d'avis, de chiffre, de tarif ni de formulaire.
- Faux positifs écartés : « clavier bloqué » sur /matieres/ (la tabulation continue après les six « Avec … ») ; contraste 4,36:1 de la 404 du QA (page générique servie à la racine ; `404.html` du site : 0 violation) ; « Aller au contenu » visible dans les captures pleine page (lien fixe masqué, artefact).

## Findings

### F0
1. **R1 · deontologie · lien mort vers le code de déontologie** · `src/data/site.ts:42` (page Mentions).
   - Preuve : `https://avocats.be/fr/deontologie` répond 404 (« Page non trouvée | AVOCATS.BE ») ; `https://avocats.be/deontologie` répond 200 et lie le code en vigueur au 30/04/2026 (journal `.logs/paerm-liens2.log`).
   - Le renvoi aux règles professionnelles est obligatoire (déontologie § 7) : il n'est pas rempli.
   - Correction : `deontologie: 'https://avocats.be/deontologie'`.

### F1
2. **R2 · les six matières sont listées deux fois de suite sur l'accueil** · `src/pages/index.astro:17-27`.
   - Preuve : `home/planche.png` (d-03 à d-05, m-02 à m-04) : le duo donne les six matières par avocate, puis « Votre question, et l'avocate qui la suit » redonne les mêmes six avec les mêmes noms. Au téléphone, cela fait environ un écran et demi de redite avant « Prendre rendez-vous ».
   - Correction : garder le duo (signature) et retirer le registre de l'accueil (il reste sur la 404), ou le remplacer par une information non redite déjà sourcée (sur rendez-vous, adresse, accès).

### F2
3. **R3 · aucune espace insécable avant « : » et « ; »** · toutes les pages, visible sur `mentions.astro:14` et `:27`.
   - Preuve : 26 espaces sécables, 0 insécable dans `dist/` ; à 390 px, la page Mentions commence une ligne par « : 081/44 40 51 » et une autre par « ; pour toute question ».
   - Correction : U+00A0 avant « : ; ? ! » et dans « « » » (textes, descriptions).
4. **R4 · « Venir au cabinet » n'amène pas à la section « Venir »** · `src/components/Appel.astro:11`.
   - Preuve : clic à 1440 × 900 : arrivée en haut de /rendez-vous/ (scrollY 0), titre « Venir » à 966 px, hors écran ; l'adresse n'est pas affichée à l'arrivée.
   - Correction : `rendez-vous/#venir` et `id="venir"` sur le bloc (vérifier avec ClientRouter et Lenis).
5. **R5 · mise en garde bancale sous le téléphone** · `src/pages/rendez-vous.astro:13`.
   - Preuve (`rdv-390`) : « N'envoyez pas d'informations confidentielles par un canal non protégé » sous « Téléphone du cabinet », sur un site sans formulaire ni e-mail ; « canal non protégé » est du jargon et rien ne s'« envoie » par téléphone.
   - Correction : par exemple « Au téléphone, décrivez brièvement l'objet de votre demande : le reste se dit en rendez-vous. »
6. **R6 · « Deux noms, deux domaines distincts »** · `src/pages/cabinet.astro:10`.
   - Preuve : la page montre six matières, réparties cinq et une, et le site dit ailleurs « Six matières ». « Repérez le vôtre » ne dit pas quoi repérer.
   - Correction : « Chaque matière est suivie par l'une des deux avocates. Repérez la vôtre, puis appelez le cabinet. »
7. **R7 · lieu flou sur l'accueil** · `src/pages/index.astro:11`.
   - Preuve (`m-01-hero`) : « à Malonne » dans le titre puis « place du Malpas, à Namur » juste dessous, sans le numéro ni le code postal au premier écran mobile (déontologie § 8 : adresse lisible dès le premier écran).
   - Correction : « … reçoivent au 21, place du Malpas, 5020 Malonne (Namur), uniquement sur rendez-vous. »
8. **R8 · le nom de l'avocate, réponse du registre, est petit et détaché** · `src/styles/base.css:41`.
   - Preuve : `.qui` à 15 px (§ 8 : corps ≥ 17 px) ; à 1440 (`d-04-scroll`, `404-1440`) il est collé à droite, à environ 900 à 1100 px de l'intitulé, avec une pastille minuscule.
   - Correction : au moins 17 px et le nom dans une colonne proche (à partir de la colonne 7). Vaut pour la 404 même si R2 retire le registre de l'accueil.
9. **R9 · page Les avocates : fiche Comps désarticulée et copie du duo** · `src/styles/base.css:57`, `src/pages/cabinet.astro`.
   - Preuve (`cabinet-1440`) : « Droit pénal » est seul en haut à gauche, avant et à distance du nom « Aline Comps » ; le bloc a l'air d'un défaut de grille. La page n'ajoute rien au duo de l'accueil.
   - Correction : aligner la matière sous ou à côté du nom (même ordre visuel que le DOM) ; ajouter si utile la société et son BCE, déjà sourcés.

### F3
10. **R10** · `home` à 1440 : le titre coupe après « à » (« Deux avocates à / Malonne. ») ; lier « à Malonne » par U+00A0.
11. **R11** · `rendez-vous.astro:20` : adresse en grand italique (style par défaut de `<address>`), seul italique de texte du site ; `font-style: normal`.
12. **R12** · `site.ts:25-28`, précisions de droit : le règlement collectif de dettes vise les particuliers (les entreprises, indépendants compris, en sont exclues) ; l'administration de biens suppose une raison de santé (ou la prodigalité). Faire aussi confirmer par le cabinet le sens d'« administrateur de biens ».
13. **R13** · `public/og.png` est une capture de l'accueil, navigation et boutons compris ; le canonical de la 404 pointe vers `/404/`, qui n'existe pas.
14. **R14** · rideau plein écran à chaque navigation (`d-90-transition-b`, URL changée après environ 0,8 s) : à raccourcir pour un public pressé.

## À confirmer avec le cabinet (pas des défauts)
E-mail (aucun publié, donc pas de canal écrit sur la maquette, alors que le site actuel a un formulaire) ; barreau d'inscription ; présence d'Aline Comps à Malonne (siège de sa SRL à La Bruyère) ; responsable du traitement des données pour les deux SRL (le texte dit seulement « le cabinet »).

## Ce qui est bien (à ne pas casser)
1. Le duo turquoise / prune avec l'esperluette sur la couture, et sa version empilée au téléphone.
2. La retenue factuelle : aucun contenu inventé, « avocate » seul, matières dans les mots du cabinet, information générale annoncée comme telle.
3. La technique : axe à zéro partout, aucun débordement, contenu complet sans JavaScript et en mouvement réduit (accueil), menu mobile accessible.
