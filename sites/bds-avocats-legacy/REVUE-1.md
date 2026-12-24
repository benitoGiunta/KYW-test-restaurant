# Revue legacy · BDS - Avocats · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un cabinet-association sobre, rail noir avec téléphone toujours visible, peintures du cabinet en ouverture, portraits et liste de matières.

Scores /10 :
- design 6 : rail, portraits et filets épais sont tenus ; le pied mesure 802 px à 1440 (liens empilés dans une colonne, trois quarts vides).
- usabilité 7 : téléphone visible sur chaque écran, menu mobile et formulaire fonctionnent ; le bouton « Écrire au cabinet » de la page contact recharge la même page.
- créativité 5 : bonne reprise des peintures et du dessin de façade, mais chaque page finit par les mêmes deux blocs (contact puis pied).
- contenu 7 : fidèle au site du cabinet, aucun avis, chiffre ou promesse ; un barreau non prouvé et un rapprochement matière/avocat présenté comme cité sur la fiche.
- technique 7 : 0 erreur console, 0 lien mort sur 69, 0 débordement (28 pages x 1440, 1024, 768, 390, 360) ; ni OG ni JSON-LD, LCP mobile de l'équipe à 2,75 s.

Mesures : script maison (axe, console, débordement, liens) sur les 28 pages, puis mesures ciblées (formulaire, menu, Tab, CLS 0,001 à 0,01). Build et audit : `QA-revue1.md` (0 FAIL). Grep déontologie § 9 : seules occurrences = pourcentages de CSS et d'URL. `sloplint --render` non exploitable (il ne charge pas les feuilles sous `base`) : ses constats ne sont pas repris.

## Findings

### F0
- **F0-1 · deontologie · « barreau de Namur » non prouvé pour Didier D'HARVENG.** `src/data/donnees.json:104`, rendu sur `/avocat/didier-dharveng/` et `/mentions-legales/`. La fiche du cabinet dit seulement « Inscrit au Barreau depuis 2000 » (`site-actuel/textes/avocat_didier-dharveng.txt`) ; l'ancien mandat au Conseil de l'Ordre et la suppléance au tribunal de police ne prouvent pas l'inscription actuelle. Le § 3 impose « avocat » seul. Correction : `barreau: null`, comme pour Jean-Louis DAVID.

### F1
- **F1-1 · contenu · matière attribuée à une fiche qui ne la cite pas.** `src/pages/matieres.astro:10` (et `description`, ligne 7) : « les avocats qui les citent sur leur fiche ». Marie LEBRUN est listée sous « Responsabilité », alors que sa fiche cite « Réparation du dommage », « Droit de la circulation routière » et « Droit des assurances ». Le dossier signale que ces listes sont un rapprochement. Correction : ne garder sous chaque matière que ce que la fiche dit littéralement ou presque, ou écrire « les avocats dont la fiche cite une matière proche ».
- **F1-2 · design · pied cassé et répétition sur les 28 pages.** `src/styles/page.css:118-120` : le `nav` occupe une seule cellule de `.pied-cols`, ses 8 liens s'empilent sous la première colonne ; pied = 802 px à 1440x900. Il répète adresses, téléphone et e-mail déjà donnés par le bloc « Nous contacter » juste au-dessus. Sur `/matiere/droit-economique/`, le contenu propre tient en 165 px environ, le reste est contact et pied. Correction : `nav` sur toute la largeur (`grid-column: 1 / -1`, liens en ligne), et retirer du pied ou du bloc contact les coordonnées en double.
- **F1-3 · usabilité · page contact.** `src/components/Contact.astro:10` : sur `/contact/`, « Écrire au cabinet » pointe vers `/bds-avocats/legacy/contact/` (mesuré), donc recharge la page. La page ouvre sur le bloc générique, avec un `h1` masqué (`src/pages/contact.astro:9`), et le formulaire est repoussé sous ce bloc. Correction : `h1` visible, et sur cette page le bouton vise le formulaire (`#t-form`) ou disparaît.

### F2
- **F2-1 · pages matière vides.** « Protection des personnes » et « Droit économique » n'ont ni texte ni avocat (rangs vides sur `/matieres/`, pages d'une phrase). Aucun texte n'est à inventer. Correction : garder ces noms dans les listes en les reliant à `/contact/`, ou donner à leur page un appel direct (téléphone) sans bloc contact redondant.
- **F2-2 · performance.** LCP mobile (CPU x4, 4G lente, une passe) : `/avocats/` 2 752 ms, `/nos-priorites/` 2 552 ms (accueil 824 ms). Correction : `srcset`/`sizes` plus petits et `fetchpriority="high"` sur la première image.
- **F2-3 · SEO.** Aucune balise `og:*`, aucun JSON-LD (`grep -c` = 0), aucune canonique (`src/layouts/Base.astro`). Correction : OG avec image, JSON-LD `LegalService` avec les deux adresses, le téléphone et l'e-mail, sans horaires.
- **F2-4 · confidentialité.** Polices chargées depuis Google (`src/layouts/Base.astro:16-18`) sans que la politique le dise ; la politique ne donne ni les droits (accès, rectification, effacement) ni le recours à l'Autorité de protection des données. Correction : héberger les polices dans le site ; ajouter l'information générale sur les droits, sans durée ni délégué inventés.
- **F2-5 · français, article.** `src/data/article.json`, fautes reprises du site du cabinet : « a, par ce fait, confirmer » (confirmé), « de Anvers » (d'Anvers), « au juge de fond » (au juge du fond), « A cet égard », « A l'inverse » (À). Correction : les corriger et le signaler dans le rapport au cabinet.

### F3
- **F3-1** « 081 73 30 40 » dans le rail (`src/components/Nav.astro:12`) contre « +32 81 73 30 40 » ailleurs.
- **F3-2** « chaussée de Dinant » à l'accueil (`src/pages/index.astro:14`), « Chaussée » partout ailleurs ; « entreprises en difficultés » (accueil) à mettre au singulier.
- **F3-3** « BDS - Avocats » avec trait d'union espacé (titres, pied) ; le nom du dossier est « BDS – Avocats » (demi-cadratin).
- **F3-4** Accueil, liste des matières : les 9 lignes sont des liens sans soulignement ni flèche, alors qu'ils sont soulignés sur `/matieres/`.
- **F3-5** À 768 px, le texte d'ouverture de l'accueil est décalé d'environ 115 px par rapport aux sections suivantes.
- **F3-6** axe `landmark-no-duplicate-contentinfo` (modéré) sur les 28 pages : pied du site et `kyw-footer` sont deux `contentinfo`.
- **F3-7** Alt du dessin : « publié par le cabinet » (`src/pages/contact.astro:51`) n'apporte rien au lecteur.

## Ce qui est bien
1. Téléphone, adresse et actions visibles dès le premier écran, à 390 comme à 1440 ; rail lisible jusqu'à 1280x600.
2. Honoraires repris en entier avec méthodes, taux, frais et facturation ; formulaire avec la mise en garde exacte, erreurs par champ et message honnête « rien n'a été envoyé ».
3. Portraits et peintures du cabinet, corps à 18 px, pas d'avis, de chiffre d'appel ni de cliché du métier ; mention KYW, logo et `noindex` présents.
