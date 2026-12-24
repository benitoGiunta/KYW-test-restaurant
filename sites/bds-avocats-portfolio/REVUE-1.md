# Revue portfolio · BDS – Avocats · passe 1

Verdict : BLOQUANT (1 F0 déontologique, correction d'une ligne ; aucun défaut technique bloquant)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : deux portes, « particulier » et « entreprise », séparées par une couture où l'on fait passer une matière d'un côté à l'autre, avec une seule équipe derrière.

Mesures (QA-revue1.md et contrôle ciblé sur les 16 pages) : 289 liens internes et ancres, 0 mort ; 0 erreur console ; 0 débordement à 320, 390, 768, 1024, 1440 px ; corps 19 px au bureau et 17,1 px au mobile ; contraste du texte courant au moins 5,5:1 sur les pages mesurées ; CLS 0, LCP mobile 1,0 s ; photos chargées après défilement ; noindex, mention et pied KYW partout ; honoraires conformes à `site-actuel/textes/honoraires-frais.txt`. Aucun avis, chiffre inventé, « spécialiste » ni formulaire sans mise en garde.

## Scores /10
- Design : 7. Système à deux faces cohérent et net (`bds-p1-pl-d1`), mais grands aplats vides dans les seuils (Honoraires, Mentions, fiches matière) et titres du héros collés au bandeau noir.
- Usabilité : 6. Téléphone et adresse dès le premier écran, mais les matières ne se voient pas comme des liens et le formulaire cache le champ en erreur.
- Créativité : 7,5. La couture particulier / entreprise est une idée propre au contenu ; son mode d'emploi reste obscur.
- Contenu : 6,5. Fidèle au cabinet (avocats, parcours, honoraires complets), mais fiches matière très maigres et libellés de remplissage.
- Technique : 9. 0 lien mort, 0 erreur, 0 débordement, 1,8 Mo pour tout le site ; une seule règle axe (modérée).

## Findings

### F0 (bloquant)
- **F0-1 · deontologie · Mentions incomplètes.** `src/pages/mentions.astro:19` ne publie que « BE 0446 030 249 ». Le BCE de Damien Philippot (0765.526.176, `donnees.json` → `mentions.bce` et `data/avocats.json`) manque ; déontologie § 7 : « numéro d'entreprise (BCE) de chaque structure ou avocat (tiré de la base KYN ou du site) ». Correction : ajouter une ligne « Numéro d'entreprise de Damien Philippot : BE 0765.526.176 » (sans reprendre l'adresse de la base).

### F1 (majeur)
- **F1-1 · Les liens vers les fiches matière sont invisibles.** `src/styles/base.css:89` : `.rangee h3 a` a un soulignement `transparent`, visible au seul survol. Sur l'accueil, Particuliers et Entreprises, « Droit de la famille », « Responsabilité », etc. ressemblent à de simples titres, sans flèche ni soulignement (`bds-p1-pl-d1`, `bds-p1-pl-m1`) ; au toucher, rien ne les signale. Aucune autre entrée de menu ne mène aux matières, et la page Avocats ne les lie pas. Correction : affordance permanente (soulignement visible ou flèche, ou ligne entière cliquable).

### F2 (mineur)
- **F2-1 · « Voir le côté entreprise / particulier » sur une matière qui n'a qu'un côté.** `src/pages/matieres/[id].astro:40`. Sur Droit de la famille et Droit pénal (et l'inverse sur Médiation commerciale, Insolvabilité), le lien suggère que la matière existe de l'autre côté, puis mène à la page générale. Correction : libeller « L'autre porte : entreprise » (comme sur `/particuliers/`) ou retirer le lien.
- **F2-2 · Formulaire : le champ obligatoire en erreur passe sous l'en-tête fixe.** À 390 px, envoyer sans cocher « Vous êtes » : la bulle native pointe sur l'en-tête, les deux radios sont cachées (`bds-p1-form-rempli.png`). `base.css:168` ne pose `scroll-margin-top` que sur `section[id]`. Correction : `scroll-margin-top: calc(var(--h-header) + 3rem)` sur les champs du formulaire (ou `scroll-padding-top` sur `html`), y compris sur l'accueil.
- **F2-3 · Héros sans identité lisible.** Le h1 « BDS – Avocats, avocats à Namur et Embourg… » est masqué visuellement ; au premier écran on ne lit que le petit logo « BDS », les deux portes et le bandeau téléphone / adresse (`bds-p1-hero-1440_.png`, `-390_.png`). Embourg et le mot « avocats » (au-delà du logo, réduit à « BDS » au mobile) n'apparaissent pas. Correction : une ligne visible « BDS – Avocats, à Namur et Embourg » (bandeau ou au-dessus des portes).
- **F2-4 · Couture peu compréhensible au bureau.** `components/Couture.astro` : consigne en 13 px à cheval sur la couture, boutons « ← Contrats → » dont les flèches ne disent pas « particulier / entreprise », « Droit des biens » déjà ouvert d'un seul côté ; à 1366 × 700 les pastilles de matière sont coupées par le pli (`bds-p1-hero-1366.png`). Correction : consigne en 16 px au moins nommant les deux côtés, rien d'ouvert ou un état initial expliqué, couture entière au-dessus du pli.
- **F2-5 · Libellés de remplissage et doublons.** Pastille au-dessus de chaque titre de page ; sur les fiches à deux faces (Contrats, Biens, Responsabilité) elle répète mot pour mot le h1 (`[id].astro:19`, `bds-p1-pl-m1` dernière colonne) ; `mentions.astro:9` « Elles valent des deux côtés. » n'a pas de sens ; « Les deux côtés » sur Honoraires, « Une seule équipe » sur Avocats. Correction : retirer l'étiquette quand elle répète le titre ou n'informe pas ; supprimer la phrase des Mentions.
- **F2-6 · Fiches matière presque vides** (le point faible relevé sur le site actuel). Une liste de 1 à 5 mots et des portraits : ni honoraires, ni téléphone, ni suite dans le contenu (`bds-p1-pl-d2`, pénal et médiation). Correction sans rien inventer : téléphone, lien vers Honoraires, paragraphe factuel du § 5 ou § 8 de la déontologie, matières préférentielles publiées par les avocats cités.
- **F2-7 · Texte « Le cabinet » bancal.** `src/data/site.ts:14` : l'accueil commence par « Outre les avocats associés » sans les avoir présentés, et la coupe de la phrase source donne une phrase unique d'environ 75 mots en grand corps (un écran entier à 390 px). Correction : deux ou trois phrases (« L'association réunit des avocats associés et des collaborateurs. Leurs domaines principaux : … »), sans ajouter de fait.

### F3 (finition)
- **F3-1** Cibles sous 44 px : « Exposer » de l'en-tête mobile 85 × 42, liens du menu 43 px, « Voir » de la couture 34 px de large.
- **F3-2** axe `landmark-no-duplicate-contentinfo` (modéré) sur les 16 pages : `.footer` du site plus pied KYW.
- **F3-3** Pastilles portraits (44 px, gris) illisibles, surtout celle de J.-L. David, blanche sur blanc ; aucun nom visible à côté (`bds-p1-pl-d1`, `/particuliers/`).
- **F3-4** Mentions : « (barreau de Namur) » répété six fois dans une phrase ; Murielle Delforge est aussi au barreau de Liège (publié sur `/avocats/`). Correction : liste, un avocat par ligne.
- **F3-5** Héros : titres à environ 18 px sous le bandeau noir au bureau, grand vide en dessous ; au mobile 90 px vides au-dessus de « Vous êtes un particulier » et à 360 × 640 le bouton entreprise est sous le pli.
- **F3-6** « Sociétés et ASBL » rangé sous Droit des contrats côté entreprise, alors que la fiche source le place sous « Droit commercial » ; préférer le libellé « Droit commercial : sociétés, ASBL ».

## Ce qui est bien (à ne pas casser)
1. Honoraires et frais repris en entier et fidèlement, tableau lisible au mobile, sans montant en accroche.
2. Téléphone et adresse au premier écran mobile, formulaire avec mise en garde au-dessus du bouton, sans champ sensible, message préparé sans envoi réel.
3. Fiches avocats sourcées et complètes (barreau seulement quand publié, parcours exact), avec les photos réelles du cabinet et les ancres depuis les matières.
