# Revue awwwards · Thaï Café Forest (sabai sabai) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un menu de brasserie thaïe en nuit noire, avec une marque « sabai / sabai » en deux temps (gras puis léger), des aplats orange pour le lunch et le rideau de transition, et des photos de plats sur ardoise qui se fondent dans le fond.

Méthode : planches de `.shots-sabai-sabai-awwwards-revue1/` (accueil, carte, 404 brute), captures `sites/sabai-sabai-awwwards/.shots/` (histoire, réservation, 404.html, antérieures de 6 min au dernier build de `dist/`, dont la source `src/` est inchangée : réutilisées), texte extrait de chaque page de `dist/` confronté à `donnees.json` et `dossier.md`, liens listés et vérifiés dans le HTML. Aucun nouveau shoot, aucun serveur lancé (rien à arrêter). La carte n'a eu ni histoire ni réservation dans la passe de l'agent captures : lues via `.shots/`.

Scores /10
- Design 7,5 : identité nette (deux temps du logotype, orange sur noir, mobile 390 bien pensé : `m-01-hero`, `m-05-scroll`) ; retenue par les vides de bureau et la liste de currys au prix mal placé (`d-04-scroll`).
- Usabilité 8 : 0 débordement, 12 arrêts de focus visibles, aucun piège (report.json), CTA Réserver et Appeler partout ; la carte de 100 plats a un sommaire à ancres.
- Créativité 7 : paire de mots en deux temps et rideau orange (`d-90-transition-b`) justes pour le concept ; le reste est une mise en page classique, sans GL (choix assumé).
- Contenu 7 : prix et noms 100 pour 100 conformes (100 prix de la carte contrôlés par script contre `donnees.json`, 0 écart), mais deux affirmations non prouvées et une juxtaposition incohérente (F1-1, F2-1, F2-2).
- Technique 8,5 : 0 erreur console, 0 requête en échec, 0 violation axe (404.html comprise), CLS 0, 60 FPS, LCP mobile 2280 ms (accueil), 2100 ms (carte), page la plus lourde ~962 Ko, JSON-LD `Restaurant` avec adresse et horaires.

Contrôles de recevabilité : build OK (dist du jour 12:47, source inchangée) ; mention « Maquette KYW, certaines données sont illustratives » et logo KYW sur les 5 pages ; `noindex, nofollow` sur les 5 pages (conforme au prompt § 3.3) ; `lang="fr"`, un seul h1 par page ; 0 lien mort (liens internes vers des pages existantes, externes conformes à `donnees.json` : thai.cafe/fr/reserver, menu.thai.cafe/fr/forest, Facebook, Instagram, TikTok) ; téléphone, e-mail, adresse, horaires conformes.

## Findings

### F0 (bloquant) : aucun

### F1 (majeur)
- **F1-1 · T-invente · `src/pages/histoire.astro:11`** : « « Sabai » se dit pour ce qui est tranquille, à l'aise. La maison en a fait son nom, deux fois. » Cette glose du mot thaï n'est ni dans `dossier.md` ni dans `donnees.json`, et rien ne la marque illustrative (leçon commune : une affirmation non prouvée par `data/restaurants/sabai-sabai/` est une invention). Preuve : grep « sabai » dans le dossier : seulement le nom de la société. Correction : la retirer, ou la rendre vérifiable (source citée dans le dossier) ou la marquer « illustratif » dans le texte. Le chapeau peut tenir sur le seul fait « Sabai Sabai SA, société mère des groupes Thaï Café et Tenshi ».

### F2 (mineur)
- **F2-1 · T-invente · `src/pages/reservation.astro:10`** : « Une table en quelques secondes » : promesse de rapidité non prouvée (le dossier dit seulement : réservation en ligne sur thai.cafe). Correction : « Réservez en ligne, par téléphone ou par e-mail. »
- **F2-2 · Incohérence prix · accueil (`index.astro:52-55`, capture `d-03-scroll`, `m-03-scroll`)** : sous la photo, la légende dit « Assortiment Dim Sum, 12 pièces 21,80 € », et à côté le texte annonce « Huit pièces en quatre parfums … 24,80 € l'assortiment, 13,80 € le quatuor ». Deux « assortiments » à deux prix et deux nombres de pièces côte à côte. Dans `donnees.json` : « Assortiment Dim Sum » = 12 pièces 21,80 €, « Assortiment Dim Sum Wong » = 8 pièces 24,80 €, « Quatuor du Chef » = 4 parfums 13,80 €. « Huit pièces en quatre parfums » associe en outre deux plats distincts. Correction : légender la photo par le plat dont on donne le prix (Assortiment Dim Sum Wong, 8 pièces, 24,80 €) et retirer « en quatre parfums » de l'assortiment (réserver « quatre parfums » au quatuor).
- **F2-3 · Virgule en début de ligne, mobile · `src/pages/index.astro:44`** : `m-02-scroll` montre « Lunch à 20 € » puis « , tous les jours. » à la ligne : la virgule est séparée du « 20 € » par le découpage en lignes (`data-split="lines"`) et le `nw`. Correction : placer la virgule dans le `<span class="nw">` (« 20 €, ») ou retirer la virgule.
- **F2-4 · Cocktail sans prix ni carte · accueil, mur « À la carte » (`index.astro:18`, `d-06-scroll`, `m-05-scroll`)** : « Thai Basil Smash » est mis en avant sans prix, alors que les boissons ne sont pas reprises (`donnees.json` → `boissons`, et la page carte ne le liste pas : 0 occurrence). Le visiteur voit un produit « à la carte » introuvable sur la carte. Correction : remplacer par un plat de la carte avec photo (Kai Satay, Pad Thai, Kanom Jasmin…) ou ajouter la mention « Carte des boissons sur thai.cafe ».
- **F2-5 · Typographie : espaces insécables absentes sur Histoire et Réservation** : 0 U+00A0 dans `histoire/index.html` et `reservation/index.html` (100 sur la carte, 17 sur l'accueil) : « « Sabai » », « : », « 20 € », « 15 h 30 » peuvent se couper en fin de ligne (mobile `m-01-hero` de réservation : « : en / ligne » coupé juste après les deux-points). Correction : insécables avant « : », « ; », « ? », « ! » et « € », à l'intérieur des « » et dans « 15 h 30 », « 22 h 30 », comme sur l'accueil.

### F3 (finition)
- **F3-1 · « oeuf » ×15 dans `src/data/carte.json`** (« oeuf », « boeuf ») : l'orthographe française est œuf, bœuf ; la source `donnees.json` les écrit ainsi, mais la page publie la faute. Lister les mots touchés avant remplacement (leçon commune sur `oe`→`œ`).
- **F3-2 · Typographie de données · `carte.json:260 et 265`** : « currys: Kang Karee, Masaman, Panang , Kio Wan » (deux-points sans espace, espace avant la virgule). Corriger à la copie.
- **F3-3 · Accueil, hero · `index.astro:28`** : « au 59, Rue Marguerite Bervoets » : virgule et majuscule parasites. Écrire « au 59, rue Marguerite Bervoets » ou « 59, rue Marguerite Bervoets ».
- **F3-4 · Tom Yam Koong 17,90 € (accueil)** est la taille L (`Tom Yam Koong (L)`), la carte propose aussi la S à 12,20 € ; la légende ne le dit pas. Ajouter « (grand) » ou afficher « dès 12,20 € ».
- **F3-5 · Liste « Quatre currys » en bureau (`d-04-scroll`)** : le prix « 20,40 € » tombe sous la vignette, à gauche, au lieu de s'aligner à droite avec la description ; la vignette de 64 px est trop petite pour servir de photo. Aligner prix et nom sur la même ligne.
- **F3-6 · Vides de bureau** (`d-03-scroll`, `d-04-scroll`, `d-06-scroll`) : plusieurs centaines de pixels de noir entre « Quatre currys » et sa liste, entre « À la carte » et ses photos. Peut venir des révélations au défilement (non tranché sans capture en continu) ; vérifier que le rythme n'est pas creux.
- **F3-7 · Contrastes non relus à l'œil** : `contrastNeedsReview` 6 sur l'accueil, 2 sur la carte (texte `--c-muted` sur fond foncé) ; mesurer le ratio de `--c-muted` sur `--c-bg` (cible 4,5:1 sous 18 px).
- **F3-8 · Perf** : LCP mobile de l'accueil 2280 ms, marge de 220 ms sous le seuil de 2,5 s ; une photo de hero plus légère ou préchargée en sécurise la marge.
- **F3-9 · Survols** : 1 `colorOnly` (accueil, carte) et 1 cible sans changement (carte), selon `report.json` ; liens utilitaires, acceptés par l'auteur, à doubler d'un soulignement épais au survol si le temps le permet.
- **F3-10 · `robots.txt` absent de `dist/sabai-sabai/awwwards/`** (WARN audit) : faux positif connu sous `base`, non retenu. Le `skipLinkFirst: false` est aussi un faux positif connu (`keyboard.stops[0]` = « Aller au contenu »).

## Ce qui est bien (à ne pas casser)
1. Le logotype en deux temps « sabai / sabai » repris par le titre d'accueil, le rideau orange (`d-90-transition-b`), le 404 (« sabai, sabai. ») et le pied de page : une idée unique et tenue sur tout le site.
2. Fidélité des données : 100 prix, nom, adresse, horaires, téléphone, e-mail et réseaux conformes à `donnees.json`, numéro central marqué « à confirmer pour Forest » et presse marquée « À confirmer ».
3. Mobile 390 px réellement pensé (menu et Réserver dans l'en-tête, boutons pleine largeur, carte lisible `m-02`, `m-04`) ; 0 débordement, 0 erreur, 0 violation axe, focus visible.

## Non vérifié
Rendu de la carte en bureau à la molette (une seule page capturée par l'agent, `--crawl`) ; reduced-motion visuel (le rapport donne `hiddenText 0`, `moving false`) ; CLS et LCP de Histoire et Réservation repris de `RAPPORT.md` (mesures de l'auteur), non remesurés.
