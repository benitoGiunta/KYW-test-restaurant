# Revue legacy · Derenne & Associés · passe 1

Verdict : A_CORRIGER (F0 : 0 · F1 : 1 · F2 : 8 · F3 : 7)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un document éditorial sobre, vert profond sur blanc,
qui s'ouvre sur une phrase du cabinet posée sur un bandeau d'adresse à trois filets, puis des listes à filets (matières,
équipe, honoraires, publications).

## Scores /10

- Design 6,5 : hiérarchie nette et cohérente, mais à 1440 les pages Équipe, Honoraires, Mission et Assurance laissent
  près de la moitié droite vide (planches de captures 1440).
- Usabilité 8 : téléphone et adresse au premier écran sur les 16 pages aux 9 fenêtres mesurées (320x640 à 1440x900) ;
  les pages matière ne renvoient pas vers les fiches des avocats.
- Créativité 5 : le bandeau à filets est la seule signature ; les pages intérieures sont des listes standard.
- Contenu 7,5 : faits conformes aux sources et à l'annuaire ; listes de l'accueil coupées, pages matière courtes.
- Technique 9 : 0 violation axe (16 pages, 390 et 1440), 0 erreur console, 38 liens internes et 8 liens d'articles en
  200, aucun débordement, aucun texte sous 17 px.

## Contrôles de déontologie (§ 9) : aucun F0

- ALERTE « préférentiel » (2) : justifiées. Annuaire relu le 24/12 : les fiches de Me Potelle et de Me Vanhooland portent
  « Matière préférentielle », avec les mêmes libellés que le site.
- « Spécialiste » : la rubrique « Spécialisation : Responsabilité, assurances, circulation routière » figure sur les fiches
  de Me Lefèvre et de Me Cataldo. Conforme.
- Avocat ↔ matière, dans les deux sens, sur les pages matière, l'index, l'équipe et les méta : aucune attribution non
  prouvée, aucune matière de fiche perdue. Me Tooth, Me Beine et Me Derenne n'ont aucune matière.
- Aide juridique : les six personnes citées l'affichent à l'annuaire ; première et deuxième lignes exactes.
- Montants : tous sur la seule page Honoraires, identiques au texte source (taux, HTVA, TVA 21 %, frais). Le pourcentage
  n'apparaît qu'en complément de l'honoraire de base (`donnees.json` : a_verifier maintenu).
- Mentions contre § 7 : SRL, BCE des trois structures, TVA, adresse, `tel:`, `mailto:`, sept avocats, Ordres, lien
  `https://avocats.be/deontologie`, protection des données. Complet.
- Grep § 9 : « gagner du temps », « garantie » (d'assurance), « succès » (frais récupérables) et « spécialisation de
  l'avocat » sont des reprises du cabinet, sans promesse de résultat.
- Formulaire : mise en garde au-dessus du bouton ; JS coupé, bouton désactivé, Entrée n'envoie rien, repli téléphone et
  e-mail visible. Aucun stockage navigateur.
- Maj+Tab depuis le pied (390, 900, 1280, 1440) : aucun focus masqué. Ancre `/equipe/#lydie-potelle` : cible à 92 px sous
  un en-tête de 81 px, retour arrière à la position exacte. Pied KYW à 17 px, mention et `noindex` partout.

## Findings

### F1

**F1-1 · Statut de Me Michel Derenne non prouvé** (`src/data/site.ts:47`, `src/pages/mentions-legales.astro:14`,
`src/pages/equipe.astro`)
Preuve : la recherche « Derenne » à l'annuaire AVOCATS.BE (barreau de Namur, relue le 24/12) ne le trouve pas, et il
n'est pas administrateur BCE de la SRL (`donnees.json`, note). Le site le liste pourtant parmi les « Avocats » des
Mentions (« avocat au Barreau de Namur depuis 1974 »), suivi de « Les avocats relèvent de l'Ordre… ». Un avocat
honoraire ne doit jamais être présenté comme « avocat » (déontologie § 3). La page actuelle du cabinet le classe sous
« Avocats associés » : d'où F1 et non F0.
Correction : dans les Mentions, ne pas affirmer d'inscription actuelle (le sortir de la liste « Avocats » ou n'y laisser
que « Me Michel Derenne, cofondateur de la société ») ; sur la page Équipe, garder les faits datés du cabinet sans les
étendre. Faire confirmer le statut par le cabinet (a_verifier). Appliquer la même règle aux trois variantes.

### F2

**F2-1 · Points-virgules rejetés en début de ligne** (`src/pages/equipe.astro:25`, `join(' ; ')`)
Preuve : à 1440, la ligne de Me Vanhooland passe à « ; Circulation routière ; Droit de la jeunesse » ; à 390, celle de
Me Potelle à « ; Réparation du dommage ». Correction : `join('\u00a0; ')`.

**F2-2 · Majuscules au milieu des énumérations** (`src/pages/index.astro:30`, `domaines-dactivite/index.astro:15`,
`[slug].astro:9`)
Preuve : « Accidents, Responsabilité pour faute ou sans faute, Responsabilité en matière de construction. », « Dommage
corporel, Dommage matériel, Demande… », « Défense pénale, Infractions… », aussi dans les méta. Correction : minuscule à
l'initiale à partir du deuxième élément (en gardant « RC », « Tribunal de Police »), ou liste en lignes.

**F2-3 · Listes de matières coupées à trois sur l'accueil** (`src/pages/index.astro:30`, `slice(0, 3)`)
Preuve : le point final fait croire la liste complète ; « créances », « construction », « Tribunal de Police »,
« protection juridique », « responsabilité médicale » et « accidents du travail » disparaissent. Correction : liste
complète, comme sur `/domaines-dactivite/`.

**F2-4 · Matières de Me Lefèvre sans « également »** (`src/data/site.ts:31`)
Preuve : la fiche affiche « Matières : Droit de la famille ; Droit social », comme si c'étaient ses seules matières. La
source dit : « À côté des matières habituellement couvertes par le cabinet, il est également compétent en droit de la
famille et en droit social », phrase retirée de la biographie. Correction : reprendre cette phrase, ou libellé
« Également ».

**F2-5 · Libre choix de l'avocat réduit à une hypothèse**
(`src/pages/informations/votre-assurance-defense-en-justice.astro:17-18`)
Preuve : sous « Le choix de l'avocat », seule reste « Lorsque l'assureur vous accorde le droit de consulter un avocat… ».
La source ajoute que « la loi prévoit plusieurs hypothèses qui permettent la consultation d'un avocat outre celle où une
procédure devient nécessaire », notamment la clause d'objectivité. Le lecteur peut croire que tout dépend de l'accord de
l'assureur. Correction : reprendre cette phrase avec les mots du cabinet, sans chiffre.

**F2-6 · Le Blog parle du site actuel** (`src/pages/blog.astro:8`)
Preuve : « Chaque lien ouvre le texte complet sur derenne.law. » Le site livré au cabinet est derenne.law : la phrase
trahit la maquette (déontologie § 1, notes de travail). Correction : « Les articles récents du cabinet. » seul.

**F2-7 · Pages matière sans lien vers les fiches** (`src/pages/domaines-dactivite/[slug].astro:26`)
Preuve : sur `/circulation-routiere/`, les quatre noms sont du texte simple (un seul lien vers `/equipe/`, celui du
menu), alors que les portraits de l'accueil pointent vers les ancres. Correction : lier chaque nom à `/equipe/#<slug>`.

**F2-8 · Pages intérieures à moitié vides au bureau**
Preuve : captures 1440 d'Équipe, Honoraires, Mission et Assurance : tout tient dans 35 à 50 % de la largeur, alors que
l'accueil et les pages matière utilisent la grille 5/7. Le sloplint de construction a d'ailleurs rejeté les deux waivers
44c et 77 (`.logs/derenne-associes-legacy-sloplint.log`, 0 FAIL). Correction : appliquer la grille `.duo` (titre à
gauche, texte à droite) à ces pages, et justifier ou retirer les deux waivers.

### F3

- **F3-1** `equipe.astro:20` : « Portrait de Andrea Cataldo », « Portrait de Adrien Beine » : « d'Andrea », « d'Adrien ».
- **F3-2** Diplômes et titres : « de l'UCL - options », « Liber amicorum » précédé de « - » : trait d'union espacé en
  guise de tiret ; remplacer par une virgule ou un deux-points.
- **F3-3** `site.ts:33` : la dernière matière de Me Potelle, « Responsabilité, assurances, circulation routière » (mot
  pour mot à l'annuaire), répète les précédentes et se lit comme le titre de spécialiste qu'elle n'a pas. La mettre en
  liste à puces, ou la retirer puisque ses trois éléments figurent déjà.
- **F3-4** `index.astro:25`, `domaines-dactivite/index.astro:8` : la source dit « … de toute taille dans la plupart des
  domaines » ; rétablir la fin.
- **F3-5** `contact.astro:43-48` : « Objet de la demande » vaut « Assurances » par défaut ; ajouter une première option
  vide « Choisissez un objet ».
- **F3-6** `informations/mission-de-lavocat.astro:11-16` : la liste des quatre points arrive sans titre ni phrase
  d'introduction et paraît détachée.
- **F3-7** Les dates « depuis 1974 » et « juge suppléant au Tribunal de Police » de Me Derenne sont au présent sans date
  de relevé : à confirmer avec F1-1.

## Ce qui est bien (à ne pas casser)

1. Déontologie tenue : chaque attribution, titre, montant et article daté se retrouve dans la source ou à l'annuaire.
2. Accès direct : nom, adresse et téléphone au premier écran de chaque page, à toutes les largeurs, menu utilisable sans
   JS, formulaire qui n'envoie rien tout seul.
3. Socle technique : police auto-hébergée, images légères (11 à 29 Ko), mouvement d'entrée unique et coupé en mouvement
   réduit, focus visible partout.
