# Revue awwwards · Lydie Potelle · passe 1

Verdict : **BLOQUANT** (1 F0, 1 F1, 6 F2, 5 F3). Le F0 tient en une ligne à réécrire.

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : « le trait », un double filet bleu qui se tire à côté de chaque titre et à la transition de page, repris du monogramme « LP ».

Scores /10 :
- design 7 : composition calme, photos vraies et arche cohérente (`cibles/planche-1440.png`), mais chapô collé au h1 sur Matières.
- usabilité 8 : téléphone et adresse au premier écran à 9 tailles (320x568 à 1366x768), sur 4 pages ; 0 focus masqué à 390, 900 et 1440 ; « Comment se passe la consultation » n'atteint pas la section.
- créativité 6 : la signature est tenue mais reste un filet décoratif répété.
- contenu 6 : faits sourcés, mais deux barreaux côte à côte et une liste d'Assurances faite de propositions sans verbe.
- technique 9 : 0 erreur console, 0 violation axe (6 pages, 390 et 1440), 0 débordement, 117 liens internes vivants, retour arrière et ancres justes.

Mesures : `.logs/lydie-potelle-awwwards-revue1-{nav,premier,p390,p1440,tab390,tab900,tab1440,liens}.log` ; captures ciblées dans `.shots-lydie-potelle-awwwards-revue1/cibles/`.

## Contrôle métier et contrôles croisés (§ 9)

- ALERTE du contrôle métier : aucune. Les trois « à juger » sont conformes : « finalité spécialisée » (intitulés de diplômes, confirmés sur la page équipe de Derenne, 200) et « choix des experts » (expertise médicale).
- Grep § 9 sur `dist/` : les autres occurrences de « % » sont des encodages d'URL.
- Couples avocat ↔ matière : une seule avocate, 4 matières identiques sur accueil, Matières, fiche, 404 et méta, dans les deux sens ; conforme.
- Tarifs : aucun montant publié, aucun montant sur le site ; conforme.
- Mentions contre § 7 : nom, barreau, SRL, BCE, adresses, `tel:`, `mailto:`, Ordres, code (200), protection des données : présents. TVA déduite de la BCE, déjà en `a_verifier`. Pas d'assureur publié.
- Maj+Tab à 390, 900 et 1440 (accueil, Matières, Rendez-vous) : conforme. Clic d'ancre puis retour arrière : conforme (retour à y = 600). Pied KYW : 17 px partout.
- Formulaire : mise en garde au-dessus du bouton ; sans JavaScript le bouton reste désactivé et Entrée n'envoie rien ; après navigation, `mailto:` correct avec « Zoé & fils ».
- Photos : 06 et 08 ouvertes ; personne de dos ou floue non reconnaissable, aucun document lisible.

## Findings

### F0

**R1 · deontologie · deux barreaux pour la même inscription** · `src/pages/cabinet.astro:16`
Preuve : « Avocate, Barreau de Namur-Dinant. » puis, à la ligne suivante, « Au barreau de Namur depuis 2020. » (`cibles/cabinet-390.png`, `cabinet-1440.png`). La seconde ligne vient de la page équipe de Derenne & Associés. Déontologie § 3 (v3) : l'inscription actuelle reprend le libellé de l'annuaire ; « barreau de Namur » est réservé à un fait daté du site du cabinet (serment).
Correction attendue : « Avocate depuis 2020. Langue : français. » (ou « Inscrite depuis 2020. »). Même correction à vérifier dans les autres variantes.

### F1

**R2 · T-faux / texte cassé · « Ce que comprend le travail » des Assurances** · `src/data/site.ts:62`, rendu sur `/matieres/#assurances`
Preuve : sous ce titre, « Lorsque la responsabilité n'est pas claire », « Lorsque les compagnies d'assurance refusent de payer », « Victime ou responsable, de la déclaration de sinistre à l'indemnisation » (`lydie-potelle-item/planche.png`, m-05). Ce ne sont pas des tâches et les phrases n'ont pas de proposition principale. La source (`expertise_droit-assurances.txt`, l. 19 à 33) dit « il est recommandé de faire appel à un avocat dans les situations suivantes » (RC auto) puis « je vous guide tout au long du processus ».
Correction attendue : des phrases complètes avec les verbes de la source, par exemple « J'interviens lorsque la responsabilité est contestée ou partagée » (RC auto), « J'interviens lorsque la compagnie d'assurance rejette la demande ou propose un montant insuffisant » (RC auto), « Victime ou responsable, je vous guide de la déclaration de sinistre à l'indemnisation ».

### F2

**R3 · design · chapô collé au h1 de Matières** · `src/pages/matieres.astro:10`
Preuve : `cibles/matieres-premier-390.png` ; les boîtes se chevauchent de 8 px à 390 et de 23 px à 1440 (les autres pages ont 11 à 23 px d'écart). `p.lead` n'a pas la marge des autres pages.
Correction attendue : `style="margin-top:1.5rem"` comme sur les autres pages.

**R4 · parcours · « Comment se passe la consultation » arrive en haut de Rendez-vous** · `src/components/Appel.astro:11`
Preuve : après clic réel, `scrollY = 0` et la section « La première consultation » est à 1369 px à 390 (écran de 844) et à 689 px à 1440 (écran de 900).
Correction attendue : lien vers `/rendez-vous/#premiere`, `id` posé sur la section ou le titre, puis vérification par clic réel (le saut après navigation fonctionne déjà pour `/matieres/#…`).

**R5 · texte · « La liste des avocats est publiée par l'Ordre : annuaire AVOCATS.BE. »** · `src/pages/cabinet.astro:45`
Preuve : phrase isolée et centrée entre la bande photo et le bandeau bleu (`cibles/planche-1440.png`). Elle ne dit rien de ce cabinet d'une seule avocate et se lit comme une note de vérification ; son axe ne suit pas celui de la page.
Correction attendue : supprimer la section.

**R6 · texte · la 404 titre « Le trait s'arrête ici »** · `src/pages/404.astro:9`
Preuve : `404-site/planche.png`. « Le trait » est le nom interne de la signature graphique ; un visiteur ne le comprend pas.
Correction attendue : « Page introuvable ».

**R7 · exactitude juridique · l'assurance incendie rangée dans la responsabilité civile** · `src/data/site.ts:60`
Preuve : « divers types de responsabilité civile, tels que la RC auto, […] ou encore l'assurance incendie ». Phrase fidèle au site actuel, mais inexacte : l'assurance incendie est une assurance de biens (déontologie § 1, textes sur une matière exacts en droit belge).
Correction attendue : « … à comprendre et à gérer la RC auto, la RC exploitation pour les entreprises, la RC vie privée et familiale ou encore l'assurance incendie. » ; signaler au cabinet (`a_verifier`).

**R8 · formation et année 2020 tirées d'un site tiers, hors `a_verifier`** · `data/avocats/lydie-potelle/donnees.json`
Preuve : les trois diplômes et « depuis 2020 » viennent de `derenne-depauw.be/equipe/` (vérifié ce jour : 200, contenu identique), ni le site du cabinet ni une source officielle citée au § 1. Le site actuel confirme le double diplôme mais pas le certificat UCL ni les années.
Correction attendue : rien sur le site ; ajouter « formation et année 2020 : page équipe de Derenne & Associés, à confirmer » à `a_verifier`.

### F3

- R9 · « Le coût peut varier en fonction […] des honoraires » est circulaire (`src/pages/rendez-vous.astro:39`) : garder « complexité » et « temps nécessaire ».
- R10 · JSON-LD `jobTitle: 'Avocat'` pour une avocate (`src/layouts/Base.astro:22`) : « Avocate ».
- R11 · Formulaire : « Votre nom » et « Objet » sont obligatoires, « téléphone » ne l'est pas, rien ne le dit (`rendez-vous.astro:49-51`) : ajouter « (facultatif) » au téléphone.
- R12 · Mentions à 1440 : le h1 tient sur 3 lignes dans la colonne de prose (`cibles/mentions-1440.png`) : laisser le titre prendre toute la largeur.
- R13 · Circulation routière : « J'examine attentivement le dossier répressif » (chapô) répète « Analyser le dossier répressif » (première ligne du travail).

## Ce qui est bien (à ne pas casser)

1. Ancres et navigation : `/matieres/#…` depuis l'accueil, sommaire, retour arrière et lien direct posent la cible sous l'en-tête, à 390 et 1440.
2. Premier écran : nom, téléphone et adresse visibles partout, de 320x568 à 1366x768, y compris 844x390 ; mouvement réduit sans aucun contenu masqué.
3. Formulaire et mentions : rien ne part sans JavaScript, mise en garde claire, aide juridique formulée exactement, Mentions complètes.
