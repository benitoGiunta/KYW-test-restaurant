# Revue awwwards · Avocats Huet-Duvivier · passe 1

Verdict : A_CORRIGER (F0 : 0 · F1 : 1 · F2 : 4 · F3 : 7)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un cabinet transmis de main en main, qu'un fil lilas
relie du nom au fondateur puis aux deux avocates.

## Scores /10
- Design : 6,5. Typographie et lilas tenus, premier écran net (`fs-1280`) ; le fil du cabinet se lit en trois traits
  séparés (`fil-1440-home`) et la moitié des pages intérieures sont des colonnes de texte avec de grands vides.
- Usabilité : 7. Téléphone et adresse au premier écran de 320 à 1366 px, Tab et Maj+Tab sans focus masqué à 390, 900 et
  1440 ; une avocate n'est pas nommée à l'accueil.
- Créativité : 5,5. Le fil est une vraie idée, mais il reste discret et incomplet à la lecture.
- Contenu : 6. Tout vient du cabinet ; les matières sont répétées trois fois à l'accueil et deux fois par bloc sur la
  page Matières.
- Technique : 8. 0 erreur console, 0 lien interne mort sur 18, liens avocats.be en 200, axe 0 violation (QA), CLS 0,
  LCP mobile 1,9 s ; débordement horizontal au chargement avant révélation.

## Déontologie et contrôles croisés (aucun F0)
- ALERTE préférentiel (cabinet) : justifiée. La fiche annuaire de Me Duvivier porte deux « Matière préférentielle »,
  reprises mot pour mot, sur sa seule fiche. Pas un F0.
- Grep § 9 : « préférenti » (ci-dessus), « expert / Expertises » (libellé de la matière Préjudice corporel). Rien d'autre.
- Avocat ↔ matière (accueil, Matières, Cabinet, méta) : les 5 matières sont attribuées aux deux, conformément à la
  présentation et à la méta description du site actuel ; voir F3-6 pour la responsabilité médicale.
- Honoraires : aucun montant ; les trois paragraphes sont ceux de la source. Aide juridique conforme au § 6.
- Mentions contre le § 7 : SRL, 2 BCE, 2 TVA, barreau, adresse, 2 `tel:`, e-mails en `mailto:`, rgpd, deux Ordres, lien
  `/deontologie`, protection des données. Complet (aucun assureur publié).
- Aucun formulaire ; mise en garde de confidentialité près de chaque « Écrire au cabinet ». Aucun avis, chiffre,
  promesse ni comparaison. Aucune note de travail. Pied KYW à 17 px et noindex sur les 7 pages. Photo à tiers (03) absente.
  Aucun `sessionStorage` ni cookie dans `src/`.

## Findings

### F1 majeur
- **F1-1 · Me Duvivier n'est pas nommée à l'accueil** (`src/pages/index.astro:21-23` et `:56-64`). Le portrait du hero
  n'a aucune légende visible ; la section « Les avocates », au pluriel, ne montre que Me Hélène Huet, légendée. Le
  visiteur voit un visage anonyme puis une seule avocate (preuve : captures pleine page 1440 et 390 de l'accueil,
  `.shots-huet-duvivier-awwwards-revue1/home/planche.png` m-05). L'image OG montre aussi ce seul portrait.
  Correction : `figcaption` « Me Nathalie Duvivier » sous le portrait du hero, ou les deux portraits légendés côte à
  côte dans « Les avocates » ; vérifier à 390 et 1440.

### F2 mineur
- **F2-1 · Défilement horizontal au chargement** (`data-reveal="scale"`, échelle 1,15 : `src/engine/reveal.ts:57`,
  `cabinet.astro:36`, `index.astro:21` et `:61`). Avant révélation, `scrollWidth` de `/cabinet/` : 931 pour 900 (la
  fenêtre défile réellement de 31 px), 873 pour 844, 660 pour 640, 400 pour 390 ; accueil 326 pour 320. Disparaît après
  révélation (900 pour 900). Correction : `overflow: clip` sur le conteneur de chaque image révélée (ou sur la section),
  puis mesurer au chargement, sans défiler, à 320, 390, 900.
- **F2-2 · « Prendre rendez-vous » du hero ouvre la messagerie** (`index.astro:16-19`, `src/data/site.ts:89`). Le bouton
  est un `mailto:` vers les deux avocates, sans rien à l'écran : sans messagerie configurée, il ne se passe rien, et la
  permanence téléphonique est sautée alors qu'une page Rendez-vous existe. Correction : pointer vers `rendez-vous/`
  (« Écrire au cabinet » garde le `mailto:`).
- **F2-3 · Page Matières : chaque liste répète la phrase qui la précède** (`matieres.astro:21`, `site.ts:72-76`). « Infractions,
  accidents, permis, assurances et conséquences civiles ou pénales. » puis cinq cases avec les mêmes mots, sur 4 matières
  sur 5 ; les cases encadrées ressemblent à des boutons et ne font rien (planche `huet-duvivier-item`, m-02 à m-05).
  Correction : retirer les cases (ou la phrase) ; garder la page plus courte plutôt que doublée.
- **F2-4 · Le fil du cabinet ne fait pas un fil** (`src/styles/site.css:59-77`, `src/motion/fil.ts:76`). Au bureau, trois
  traits décalés de 3 rem sans liaison verticale (`fil-1440-home`). En vertical (cabinet, et accueil à 390), Me Hélène
  Huet reste sans point ni trait quand la liste est centrée à l'écran (bas de liste à 71 % de la fenêtre) : le troisième
  point n'apparaît qu'à `--fil` > 0,92, la fin étant fixée à `bottom 55%` (`fil-390-home`, `fil-390-cab`, `fil-1440-cab`).
  Correction : relier les paliers (montant vertical au bureau) et finir le tracé quand la liste est entièrement visible
  (`end: 'bottom 80%'`), pour que les trois personnes soient marquées à la lecture.

### F3 finition
- **F3-1** Accueil : les matières sont dites trois fois (`index.astro:15`, registre `:46-54`, paragraphe « Les avocates »
  `:58`). Raccourcir le paragraphe (se règle avec F1-1).
- **F3-2** `rendez-vous.astro:33` : le lien « Honoraires et aide juridique », dans une phrase, écarte l'interligne
  (captures 390 et 1440). Mettre le lien sur sa propre ligne.
- **F3-3** `cabinet.astro:42` : « Langue : Français. » ; écrire « français » après les deux-points.
- **F3-4** `rendez-vous.astro:37-39` : la photo du palais de justice, sous « Venir au cabinet », peut passer pour le
  bâtiment du cabinet malgré la légende. Correction : la sortir du bloc d’accès, ou la retirer.
- **F3-5** Hero : le nœud foncé posé sur le trait lilas se lit comme une barre de chargement (`fs-320`, `fs-1024`).
- **F3-6** Responsabilité médicale de Me Huet : prouvée par la seule méta description du site actuel ; l'annuaire ne la
  cite que pour Me Duvivier. Déjà en `a_verifier` : à confirmer avec le cabinet, pas de changement de code.
- **F3-7** Pas de `og:image:alt` (`src/layouts/Base.astro`).

## Ce qui est bien
1. Premier écran : nom, téléphone, adresse et les deux actions lisibles de 320 à 1366 px, sur chaque route.
2. Accessibilité solide : sans JS et en mouvement réduit tout le texte est visible, menu avec Échap et retour du focus,
   ancres depuis l'accueil exactes (87 px bureau, 16 px à 390), retour arrière qui garde la position, contraste ≥ 5,4:1.
3. Contenu fidèle et sobre : Honoraires, Mentions et aide juridique exacts, aucun remplissage inventé.
