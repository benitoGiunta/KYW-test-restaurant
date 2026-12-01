# Revue awwwards · Brasserie François · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une « coupe » verticale de la brasserie (étage, salle, terrasse) en grands aplats noir, bordeaux et crème, titres Bodoni, repère « SALLE » fixe à droite, carte lisible rubrique par rubrique.

Méthode : QA-revue1.md (3 pages : accueil, carte, 404 brute) réutilisé (captures 23:03, postérieures au dist 22:55 et à src) ; pages a-propos, reservation et vraie 404.html mesurées par script maison (axe-core complet de node_modules, débordement, console, requêtes, 5 pages x 1440/390, fullPage après défilement par 300 px) ; texte extrait du dist et confronté à dossier.md, donnees.json et photos/index.json ; 56 plats confrontés à donnees.json (0 écart de prix ni de nom, hors apostrophes typographiques) ; 95 liens internes contrôlés sur dist (0 mort). Serveur propre sur 4811, tué (PID noté).

Scores /10
- Design 8 : palette noir/bordeaux/or cohérente, Bodoni et typographie maîtrisées, photos pro bien cadrées (captures home 1440 et d-01-hero).
- Usabilité 6,5 : réservation et téléphone toujours à portée, mais calendrier mobile tronqué et nom du logo muet au lecteur d'écran à 390 px.
- Créativité 7,5 : métaphore « coupe » + repère d'altitude + plan 9 x 20 m, 404 « palier sans porte » ; hors du modèle brasserie générique.
- Contenu 7 : faits justes, carte exacte ; quelques déductions non prouvées (voir T-invente) et une photo répétée.
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 débordement, CLS 0,001, LCP mobile 2,18 s, JSON-LD avec adresse et horaires, noindex, mention et un seul logo KYW sur chaque page.

## Findings

Aucun F0 (build OK, 0 fait faux de prix, adresse, téléphone, horaires, 0 débordement, 0 erreur console, mention + logo + noindex présents sur les 5 pages).

### F1 majeurs
- **F1-1 · axe `link-name` serious à 390 px sur les 5 pages** (mesuré par script ; absent à 1440 px, donc invisible du QA). Le lien-logo `.top__marque` (`src/components/Header.astro:12-17`) n'a que le SVG `aria-hidden` et un `<span class="top__nom">` masqué par `display: none` sous 26 rem (`src/styles/site.css:47`) : le lien n'a plus de nom accessible. Correction : `aria-label="Brasserie François, accueil"` sur le lien, ou masquer le nom visuellement (classe sr-only) au lieu de `display: none`.
- **F1-2 · calendrier « Ce que l'année met à la carte » inutilisable à 390 px** (captures M-home : seuls jan., fév., mars visibles ; les barres des gibiers (sept. à nov.) et des choucroutes (déc.) sont hors écran). Cause : `.cal__tete, .cal__ligne { min-width: 44rem }` dans un `.cal { overflow-x: auto }` (`site.css:243-244`), sans indice de défilement ; axe `scrollable-region-focusable` serious sur l'accueil (clavier impossible). Correction : sur mobile, remplacer la grille par une liste (nom + mois actifs en texte : « Gibiers de saison : sept. à nov. »), ou rendre le conteneur focusable (`tabindex="0"`, `role="region"`, `aria-label`) avec un indice visuel ; la liste textuelle est préférable.

### F2 mineurs
- **F2-1 · T-invente : « En semaine, elle se loue pour réceptions et réunions »** (`site.ts:46`, rendu sur l'accueil). Le dossier dit seulement « salle de réceptions et réunions » ; « en semaine » et « se loue » sont déduits. Correction : « Elle accueille aussi réceptions et réunions. ».
- **F2-2 · T-invente léger : calendrier des gibiers en mois précis** (`site.ts:64`, hypothèse « automne = sept. à nov. » déclarée en commentaire). Le dossier donne « gibiers de l'automne 2026 » sans mois. Correction : retirer la ligne du graphique, ou la marquer « mois indicatifs » ; conserver « saison automnale » en texte.
- **F2-3 · Même photo (saumon sur table) 2 fois sur l'accueil** (hero puis « La salle », `d-01-hero` et planche home) ; elle revient aussi dans « Le décor » de a-propos (3e occurrence sur le site, les photos de la brasserie sont peu nombreuses : 10 exploitables). Correction : hero ou « La salle » prend une autre photo du dossier (gambas, poisson aux tomates, passe de cuisine).
- **F2-4 · Page Réservation, incohérences d'horaires** : le chapeau dit « Ouvert 7 jours sur 7, de 10 h à 23 h » alors que le tableau juste dessous donne 23 h 30 les vendredis et samedis ; le dimanche affiche « Repas : brunch 11 h à 15 h, 12 h à 15 h, 18 h à 23 h » (deux plages qui se chevauchent, formulation lourde). Correction : « de 10 h à 23 h (23 h 30 les vendredis et samedis) » ; dimanche : « brunch 11 h à 15 h, puis repas 18 h à 23 h » à confirmer avec le dossier (le site actuel ne dit pas que le brunch remplace le service de midi).
- **F2-5 · Descriptions de photos et de lieu non prouvées** : « Un jardin de tables en bois entre un mur de pierre et des haies » (`site.ts:56`) alors que `photos/index.json` dit « mur de pierre, tables en bois, parasols » ; « une terrasse en retrait » (`a-propos.astro`, chapeau) n'est pas dans le dossier. Correction : « Tables en bois et parasols le long d'un mur de pierre » ; retirer « en retrait ».

### F3 finitions
- **F3-1** « 10 h à 23 h30 » (réservation, sans espace) contre « 23 h 30 » ailleurs : harmoniser (espace insécable).
- **F3-2** E-mail `info@brasseriefrancois.be` présenté sans réserve sur la page Réservation alors que le dossier le marque « à confirmer » (source restaurants.json, le site client le masque) ; la mention maquette couvre en partie, ajouter « (à confirmer) » ou le marquer illustratif.
- **F3-3** Pas de `robots.txt` dans `dist/brasserie-francois/awwwards/` (WARN audit réel ici ; sitemap présent). Acceptable pour une maquette noindex ; à ajouter si le gabarit le prévoit.
- **F3-4** Page 404 : sous-libellés des liens (« L'accueil · Place Saint-Aubain 3 », « La salle · La carte ») déroutants ; préférer le libellé de destination seul. Le contraste « 4,36:1 » de `.kyw-footer__note` signalé par le QA vient de la fausse 404 de l'outil (la vraie `404.html` mesurée : 0 violation à 1440).
- **F3-5** Stabilisation du hero mobile 4,3 s (QA) : au-dessus du seuil de confort bien que le LCP soit à 2,18 s ; vérifier que le contenu est lisible dès le chargement (non constaté comme défaut).
- **F3-6** Gibiers : « 29,5 € » dans l'accueil (prix « dès ») alors que la carte écrit « 29,50 € » ; harmoniser.

Faux positifs écartés : `skipLinkFirst: false` (le premier arrêt clavier est « Aller au contenu »), WARN sitemap/robots de l'audit sous `base`, « 404 » de la planche QA (réponse brute de l'outil), noindex sur portfolio/awwwards (conforme au prompt de production).

## Ce qui est bien (à ne pas casser à la révision)
1. La carte : 56 plats exacts, rubriques lisibles à toutes largeurs, « prix du jour » préservé pour les homards, boissons en extraits, aucune invention de plat.
2. La métaphore « coupe » (étage, salle, terrasse) et le repère d'altitude fixe : identité propre, cohérente sur les 5 pages, 404 « Un palier sans porte » incluse.
3. Technique propre : 0 console, 0 débordement, CLS ≈ 0, JSON-LD Restaurant complet (adresse, horaires), un seul `h1` par page, `lang="fr"`, lien d'évitement, pied de page KYW à logo unique avec la mention maquette.
