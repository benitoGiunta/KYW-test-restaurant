# Revue legacy · Laurent Strepenne, avocat · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (avant lecture de DESIGN.md) : la colonne grise du logo LS pend du haut de la page et introduit la phrase du cabinet, puis une page unique (présentation, matières, secteurs, contact).

## Scores /10

- design : 6. La colonne du logo et la palette tirée du logo tiennent l'accueil ; la hiérarchie s'inverse ensuite (secteurs à 47,7 px, matières à 25,2 px) et un titre se casse entre 961 et 1050 px.
- usabilité : 8. Téléphone et adresse au premier écran à 320, 360, 390, 900, 1024, 1100, 1280x720, 1366x768 et 844x390 ; Tab et Maj+Tab sans focus masqué à 390, 900 et 1440.
- créativité : 6. La signature vient bien du logo, le reste est une suite de listes à filets.
- contenu : 7. Faits conformes aux sources et aucune invention ; le sous-titre « Celles de Laurent Strepenne. » ne dit rien et les coordonnées sont répétées.
- technique : 8. axe sans violation (3 pages x 390 et 1440), 0 erreur console, 0 requête externe, 0 débordement, CLS 0, sloplint 0 FAIL.

## Déontologie et contrôles croisés (aucun F0)

- ALERTE « préférentiel » : justifiée. La fiche de Laurent Strepenne à l'annuaire AVOCATS.BE (relue le 25/12/2026) porte « Matière préférentielle : » devant chacune des 5 matières.
- Couple avocat ↔ matière : une seule personne ; les 5 matières de l'accueil sont identiques, mot pour mot, à celles de la fiche, dans les deux sens. Barreau affiché identique à la fiche. Jamais « barreau de Namur ».
- Secteurs : les 4 du site actuel, présentés comme secteurs et non comme matières.
- Tarifs : aucun montant, rien de publié. Aide juridique : ni le site ni la fiche ne la mentionnent, absente de la maquette. Aucun formulaire.
- Mentions (§ 7) : dénomination et forme, avocat et barreau, adresse, BCE, TVA, `tel:` x2, `mailto:`, Ordre, code (`https://avocats.be/deontologie`, 200), responsable du traitement et contact. Aucun assureur publié.
- Grep § 9 : seul « préférentiel » (les « % » sont du CSS).
- noindex, mention maquette et logo KYW sur les 3 pages ; pied KYW à 17 px.
- Ancres : clic depuis la page et depuis les Mentions, retour et avance, à 390, 900 et 1440 : position juste, retour à la position d'origine.

## Findings

### F1-1 · Titre « préférentielles » coupé en plein mot entre 961 et 1050 px
`src/styles/page.css:79` (`.matieres__tete { grid-column: 1 / 5 }`) et `:17` (`overflow-wrap: break-word`).
Preuve : mesure par `Range.getClientRects` tous les 3 px de 641 à 1920 : mot coupé de 961 à 1050 px. Capture à 1024x700 : « Matières / préférentielle / s ». Cela touche la tablette en paysage ; ni `scrollWidth` ni axe ne le voient.
Correction : passer `.matieres__tete` et `.matieres ul` en pleine largeur jusqu'à 68rem (ou tête en `1 / 6` et liste en `6 / 13`) ; vérifier à 961, 1024, 1050 et 1100.

### F2-1 · Les secteurs écrasent les matières
`src/styles/page.css:86` et `:82`.
Preuve : `.secteurs li` 47,68 px = taille de son propre h2 « Secteurs d'activité » (47,68 px) ; `.matieres li` 25,2 px. Planche accueil d-05 et m-04 : quatre secteurs sans texte sont plus forts que les matières de l'avocat, et le titre de section ne se distingue plus de ses éléments.
Correction : `.secteurs li` au corps `var(--text-title)`, au plus égal aux matières.

### F2-2 · Sous-titre vide et voix qui change
`src/pages/index.astro:30`.
Preuve : « Celles de Laurent Strepenne. » sous « Matières préférentielles » (cabinet d'une seule personne), à la troisième personne entre « Je mets mon réseau… » et « contactez-moi ». La note ne donne aucune information.
Correction : supprimer le paragraphe.

### F2-3 · Cibles de 25 à 34 px pour les téléphones et l'e-mail des Mentions
`src/pages/mentions-legales.astro:11`.
Preuve : liens « +32 81 24 19 94 », « +32 477 98 03 58 » et « ls@strepenne.be » : 122 x 25 px à 320-390, 171 x 34 px à 1440, empilés ligne sur ligne (déontologie § 8 : 44 px).
Correction : dans `.identite`, une ligne par coordonnée et `a { display: inline-flex; align-items: center; min-height: 44px }`.

### F3-1 · Citation raccourcie mais présentée comme citation signée
`src/pages/index.astro:19-22`. La source dit « mon expertise et mon réseau » ; le `<blockquote>` signé ne garde que « mon réseau » (retrait voulu, § 3). Correction : remplacer `<blockquote>` par un paragraphe de présentation, avec le même style et la même ligne d'identité.

### F3-2 · Finalité des données affirmée sans source
`src/pages/mentions-legales.astro:30`. « … servent à répondre à votre demande » limite le traitement, alors que le cabinet ne publie aucune politique de vie privée. Correction : « sont notamment utilisées pour répondre à votre demande ».

### F3-3 · Coordonnées répétées sur le même écran
Planche accueil d-07 : adresse, deux téléphones et e-mail dans « Contact », puis à nouveau dans la clôture juste dessous. Correction : sur l'accueil, réduire la clôture à la signature, aux Mentions légales et à la ligne barreau et BCE.

### F3-4 · La pilule flottante coupe titres et texte au défilement
Dès 641 px, le contenu passe sous et autour de la pilule (accueil d-02 et d-06, Mentions d-02 « Mentions lég… »). Correction possible : fond plein `var(--color-paper)` sur toute la largeur de `.barre` une fois la page défilée, ou barre dans le flux.

### F3-5 · 640x400 : adresse sous le premier écran et logo coupé
À 640 px exactement, les règles `max-width: 40rem` et le paysage bas `min-width: 40rem` s'appliquent ensemble ; les boutons passent sur deux lignes. Correction : réduire les marges de `.accroche` sous `max-height: 32rem`.

### F3-6 · Détails
Lien « Réalisé par » du pied KYW haut de 25 px (surcharge possible : `body .kyw-footer a { min-height: 44px }`) ; pas de `<link rel="canonical">` (2 WARN de l'audit).

## Ce qui est bien

1. La signature : la colonne grise et le monogramme viennent du logo du cabinet, et le premier écran donne nom, métier, téléphone, e-mail et adresse à presque toutes les tailles.
2. La rigueur des faits : matières exactes de l'annuaire, barreau exact, aucun texte de matière inventé, Mentions complètes.
3. La tenue technique : axe propre, clavier et ancres justes, polices locales, aucune requête externe, rien ne dépend de JavaScript.
