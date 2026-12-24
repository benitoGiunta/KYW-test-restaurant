# Revue awwwards · SVS Avocats · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 5 · F2 : 7 · F3 : 7)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le trait rouge du logo devient un fil qui mène de la question du visiteur à l'avocat qui traite la matière.

Scores /10 :
- Design 7 : typographie nette et palette tirée du logo ; l'image de partage est cassée (trait sur le titre) et le trait du hero mange la moitié de l'écran mobile.
- Usabilité 7 : téléphone partout, 0 lien mort, aucun débordement de 320 à 1440 px ; adresse absente du premier écran mobile, rideau d'environ 1,3 s à chaque page, e-mail pré-rempli illisible.
- Créativité 7 : le schéma matières / avocats est propre à ce cabinet et sert le parcours ; il repose sur des fils gris très pâles.
- Contenu 5 : faits conformes au dossier, mais le site parle comme une fiche de recherche (« à l'annuaire », « Aucune matière déclarée ») et accorde « Avocat » au masculin pour deux femmes.
- Technique 7 : 0 erreur console, axe 0 violation sur les 6 pages (404.html comprise), CLS 0, LCP mobile 860 à 880 ms ; formulaire `mailto:` mal encodé.

Contrôles faits : grep du § 9 (seules occurrences : « spécialiste » prouvé par `donnees.json`, et « %20 » d'URL), liens et ancres internes (0 cassé), 320 / 390 / 768 / 1024 / 1440 px, menu mobile (ouverture, Échap, retour du focus), sans JavaScript, motion réduite, mention + logo KYW + noindex + `lang="fr"`.

## Findings

Chemins relatifs à `sites/avocats-svs-awwwards/`. Captures `svs-aw-*` : dans `/tmp/claude-0/s/649001934958/scratchpad/` (temporaires) ; `home/…` : dans `.shots-avocats-svs-awwwards-revue1/`.

### F1 (majeur)

**F1-1 · Voix de chercheur au lieu de celle du cabinet** (contenu)
- Fichiers : `src/pages/index.astro:52` environ (« le trait mène à l'avocat qui déclare la matière »), `index.astro:87`, `matieres.astro:9` et `:24`, `cabinet.astro:18` et `:32-34` (section « Vérifier à la source »).
- Preuve : « chacun des trois avocats est renseigné ainsi à l'annuaire AVOCATS.BE », « Les inscriptions au barreau, les matières et les titres repris ici proviennent de l'annuaire officiel » (`home/m-05-scroll.png`, `svs-aw-d-cabinet.png`). Un cabinet ne publie pas la provenance de ses propres informations.
- Correction : écrire à la voix du cabinet (« Le cabinet intervient dans le cadre de l'aide juridique. », « le trait mène à l'avocat qui la pratique », « Ces matières sont celles que les avocats du cabinet pratiquent habituellement. »). Supprimer les « (annuaire AVOCATS.BE) » et la section « Vérifier à la source » (garder au plus un lien discret dans Mentions). La source reste dans `donnees.json`. Garder la phrase « informations générales, pas un avis sur votre situation ».

**F1-2 · « Aucune matière déclarée à l'annuaire » affiché pour Me Manon Willems** (contenu, dignité)
- Fichiers : `src/pages/index.astro:75`, `src/pages/cabinet.astro:25`.
- Preuve : `svs-aw-d-cabinet.png`, `home/d-03-scroll.png`. Le site met en avant un manque à propos d'une avocate nommée.
- Correction : supprimer les deux phrases, sans rien inventer à la place (nom, barreau, langue, aide juridique suffisent ; la colonne des matières reste vide).

**F1-3 · « Avocat au barreau » au masculin pour Me Aurélie Caruso et Me Manon Willems** (français)
- Fichier : `src/pages/cabinet.astro:17` (et `jobTitle` du JSON-LD, `src/layouts/Base.astro:23`).
- Preuve : `svs-aw-d-cabinet.png`, fiches AC et MW.
- Correction : « Avocate au barreau de Namur-Dinant » pour les deux (champ par avocat dans `src/data/site.ts`).

**F1-4 · Adresse absente du premier écran mobile** (déontologie § 8, parcours « venir au cabinet »)
- Fichier : `src/pages/index.astro` (hero).
- Preuve : `home/m-01-hero.png` (390×844) : téléphone, titre, texte et deux boutons, pas de « Rue Saint-Jacques 32 » (elle n'est que dans le menu et plus bas). Le trait décoratif occupe environ 440 px au-dessus du titre.
- Correction : ajouter « Rue Saint-Jacques 32, 5000 Namur » dans le hero (sous le texte d'accroche) et réduire fortement le trait sur mobile et tablette (à 768 px il repousse aussi le titre, `svs-aw-w768.png`).

**F1-5 · E-mail pré-rempli par le formulaire illisible** (fonctionnel)
- Fichier : `src/pages/rendez-vous.astro:37` (`<form action="mailto:…" method="post" enctype="text/plain">`, sans script).
- Preuve (Chromium, clic sur « Ouvrir mon e-mail », nom « Zoé », objet « Congé & préavis ») : corps produit `Nom=ZoÃ© / TÃ©lÃ©phone= / Objet=CongÃ© / préavis` : accents en mojibake et « & » remplacé par un saut de ligne.
- Correction : intercepter `submit` et ouvrir `mailto:…?subject=…&body=` composé avec `encodeURIComponent` (lignes « Nom : … »), sans envoi réel ; re-tester avec accents et « & ». Sans JavaScript, garder l'adresse e-mail cliquable.

### F2 (mineur)

**F2-1 · Image de partage : le trait rouge traverse le titre.** `public/og.png` : le trait coupe « pour » et le « ? » ; la police n'est pas celle du site (preuve : lecture de `dist/avocats-svs/awwwards/og.png`). Correction : régénérer avec le trait à droite du texte, sans recouvrement, en Switzer. À traiter avant tout partage du lien.

**F2-2 · Fils du schéma trop pâles et confondus.** `src/styles/site.css:50` : `#97a2a8`, 1 px sur fond gris clair, soit environ 2,3:1 (< 3:1, WCAG 1.4.11). Sur bureau, seul le fil relie une matière à un avocat et les cinq fils de Me Versailles se superposent à l'arrivée (`home/d-03-scroll.png`). Correction : trait plus foncé et plus épais (≥ 3:1) ; vérifier que le survol et le focus d'une matière mettent aussi le nom de l'avocat en évidence.

**F2-3 · Titres et formules imagés pour un public en difficulté.** « Suivez le trait. » (`index.astro:51`) et « Ce trait ne mène nulle part. » (`404.astro:8`) ne disent pas ce que l'on trouve. Correction : « Trouvez l'avocat selon la matière. » et « Page introuvable. » (le trait reste en image).

**F2-4 · Rideau sombre plein écran à chaque navigation.** `src/motion/setup.ts:13-16` : au clic sur « Cabinet », l'URL n'a pas changé à 600 ms et le rideau ne disparaît qu'entre 1,0 et 1,4 s, avant la révélation du titre (`home/d-90-transition-b.png`, écran entièrement noir). Correction : total ≤ 0,6 s (0,25 + 0,3) ou volet partiel ; rien en motion réduite.

**F2-5 · Liens « avocats.be » vers la page d'accueil.** `mentions.astro` (« code de déontologie consultable sur avocats.be ») et `rendez-vous.astro:21` (« Conditions sur avocats.be ») pointent tous deux sur `https://avocats.be/`. Le § 7 demande un lien vers le code. Correction : liens profonds vérifiés (code de déontologie ; page aide juridique) ; à défaut, libellé honnête « Site d'AVOCATS.BE ».

**F2-6 · Mentions « BAJ » incomplètes.** `rendez-vous.astro:20` : le § 6 impose « Bureau d'aide juridique (BAJ) de Namur » et « gratuite ou partiellement gratuite selon les revenus » ; le site écrit « (BAJ), gratuitement ou partiellement gratuitement ». Correction : reprendre la formulation exacte.

**F2-7 · En-tête mobile réduit à « SVS ».** `home/m-01-hero.png` : ni « Avocats » ni « Avocats à Namur » à côté du sigle, alors que le logo du cabinet porte « AVOCATS » (`data/avocats/avocats-svs/photos/01-logo.png`). Correction : garder « Avocats » sous ou à côté du sigle à 390 px.

### F3 (finition)

- **F3-1** Filet gris d'environ 1 px en haut à gauche sur bureau : le lien d'évitement masqué dépasse de 0,4 px (`top: 51.2px`, `translateY(-200%)`, `src/styles/engine.css:38` ; `home/d-01-hero.png`). Utiliser `translateY(calc(-100% - var(--gutter) - 1rem))`.
- **F3-2** Le trait du hero finit par une coupe horizontale nette en bas, ce qui fait « image tronquée » (`home/d-01-hero.png`). Effiler ou arrondir l'extrémité comme sur le logo.
- **F3-3** Mobile : « Le cabinet / Rue Saint-Jacques 32 » et « Palais de Justice » en 14 px sur l'accueil (corps demandé ≥ 17 px).
- **F3-4** Cibles sous 44 px : « 081 22 33 26 » de la page Rendez-vous mobile (41 px), « Appelez le cabinet » sur l'accueil (25 px).
- **F3-5** Formulaire : les champs obligatoires (nom, objet) ne sont pas signalés visuellement.
- **F3-6** « Me Philippe Versailles / Titre de spécialiste en droit du travail » puis la phrase du tribunal répétée presque à l'identique sur Matières (WARN d'audit « sentence repeated ») : alléger la seconde (« Même juridiction : le tribunal du travail. »).
- **F3-7** Accueil, section « À 500 m » : paragraphe et bouton décalés à droite avec un grand vide à gauche (`svs-aw-reduce.png`) ; les aligner sur le titre.

## Ce qui est bien (à ne pas casser)

1. Le principe matières → avocat : lisible, propre à ce cabinet, et remplacé sur mobile par une liste « matière + nom » très claire.
2. Aucun contenu inventé : coordonnées, matières, titre de spécialiste (une seule personne, deux matières), BCE et compte de tiers concordent avec `donnees.json` ; formulaire avec la mise en garde exacte et sans envoi.
3. Socle solide : téléphone visible partout, grande typographie, contraste du texte, clavier et menu mobile corrects, contenu complet en motion réduite et sans JavaScript.
