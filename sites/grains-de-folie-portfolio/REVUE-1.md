# Revue portfolio · Grains de Folie · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un collage de flyers et d'étiquettes collées (cases blanches sur aplats orange, jaune, rose, bleu, mono + serif italique) pour un traiteur événementiel qui se vend par formule et par devis.

Preuves : build existant (dist 08:29, aucun `src/` ni `public/` plus récent), QA-revue1.md (3 pages sur 7) + mesures maison de cette revue (axe-core de node_modules à 3 positions de défilement, console, requêtes, débordement, balises ; 7 pages × 1440 et 390 px), captures de fenêtre des 4 pages non couvertes (salles, concepts, maison, devis, desktop et mobile), reduced-motion, Tab ×45, LCP/CLS sous CPU ×4 + 4G (2 passes). La « 404 » du QA est la réponse brute de `serve.mjs` : le vrai `404.html` a été mesuré à part.

Scores /10
- Design 7 : identité nette et cohérente (cases-étiquettes, aplats, photos d'événement de qualité, mobile vraiment composé : `m-*` de home et formules), mais pages concepts et maison creuses (vignettes 88 px, deux grands cartons « PHOTO À VENIR »).
- Usabilité 7 : navigation claire, CTA « devis » partout, formulaire de démonstration honnête ; loader de 2,9 s à chaque page, deux numéros de téléphone et deux adresses à arbitrer.
- Créativité 7 : signature « coupe » et cases qui se décollent au survol, 404 « Décollé » ; mais italique sur un mot de presque chaque titre et chiffres 01/02 décoratifs.
- Contenu 6 : fidèle aux faits du dossier (11 salles, 5 formules, équipe, concepts, « à confirmer » partout où le dossier doute), mais quelques phrases d'ambiance non prouvées (voir T-1).
- Technique 7 : 0 erreur console, 0 requête en échec, 0 débordement, LCP mobile ×4+4G 1,04 s, CLS 0, 731 Ko sur l'accueil ; mais axe `aria-prohibited-attr` (serious) sur 4 pages.

## Findings

Aucun F0 : build OK (7 pages), 0 erreur console, 0 lien mort (liens internes, `tel:`, `mailto:` et lien du formulaire du site actuel contrôlés sur les 7 pages), 0 débordement horizontal à 390 et 1440 px, mention « Maquette KYW, certaines données sont illustratives », logo KYW unique (`.kyw-footer__logo` = 1) et `noindex, nofollow` présents sur les 7 pages (conforme au prompt de production). Aucune violation axe critique.

### F1 majeurs
- **F1-1 · T-invente · descriptifs non prouvés par le dossier** (`src/data/site.ts`, ligne 60 pour le premier ; les autres dans les blocs `formules` et « Et aussi »). Le dossier ne donne que : formules sans détail, « personnel qualifié », « location de matériel », « produits locaux ». Textes ajoutés :
  - maison : « De cette saison à trois est venue l'envie de monter un traiteur qui ressemble à ce qu'ils aiment organiser : des tables généreuses… » (récit et « tables généreuses » inventés ; le site actuel ne dit que « né de la rencontre ») ;
  - formules et accueil : « Du service au bar, une équipe formée pour votre événement » (le bar n'est pas dans le dossier) ; food truck « pour une soirée décontractée », « Service au comptoir du camion », « Cuisine de rue » ; garden party « pour recevoir dehors quand la saison s'y prête » ; walking dinner « Bouchées servies au plateau », « Verrines et amuse-bouche » (tirés des photos, pas du texte client).
  Correction attendue : réécrire ces lignes avec les seuls faits du dossier (ex. maison : « Ils se sont croisés lors du restaurant éphémère Les Serres d'Hiver, au Domaine de Béronsart. Le traiteur propose du personnel qualifié et des produits locaux de qualité. » ; formules : garder la description du dossier et marquer le reste « à confirmer » ou le supprimer) ; supprimer « tables généreuses » et « service au bar ».
- **F1-2 · axe `aria-prohibited-attr` (serious)** sur accueil (6 nœuds : `.manifeste__phrase`, `#t-table > .etiquette--ink[data-split="lines"]`…), formules, salles (`span[data-split="lines"]`), maison (`span[aria-label="Qui vous répond"]`, `span[aria-label="En images"]`), 1440 et 390 px. Le QA ne le voit pas (shoot.mjs lance axe plus court). Cause : SplitText pose `aria-label` sur des `<span>` ou `<p>`. Correction : option `aria: 'none'` de SplitText (ou `aria-label` sur un élément avec rôle, ou `aria-hidden` sur les fragments et texte complet en `sr-only`), puis relancer axe sur les 4 pages.

### F2 mineurs
- **F2-1 · Typographie française : espace insécable absente avant « : » et « ? »**. `grep` du dist : 0 U+00A0, `" :"` en espace simple. Résultat visible : lignes qui commencent par « : » (devis hero « Racontez-nous votre événement / : formule… » ; maison « organiser / : des tables… » ; accueil manifeste « : on met la même envie » ; planches `salles` et `maison` à 1440). Correction : U+00A0 avant `: ; ? !` et à l'intérieur de « » dans `site.ts` et les `.astro`.
- **F2-2 · `landmark-no-duplicate-contentinfo` (moderate)** sur les 7 pages : pied du site (`.footer`) et `kyw-footer` sont deux `<footer>` de premier niveau. Correction : `<div>` ou `role="presentation"` sur le pied du site (le composant `kyw-footer` reste inchangé).
- **F2-3 · Loader trop long** : `html.is-loaded` à 2 876 ms sur /formules/ (bureau, sans throttle) ; 4,5 s sous CPU ×4 + 4G ; seuil du prompt 2,6 s, et le loader revient sur chaque page. Correction : plafonner à ~1,5 s ou ne l'afficher qu'à la première visite de la session.
- **F2-4 · Tic de titre** : un mot en italique dans presque chaque titre (Les *formules*, Les *salles*, Nos lieux *partenaires*, Concepts d'*hiver*, La *maison*, Un *devis*, Qui vous *répond*, Ce qui *compte*, En *images*, Pour *quelle* ambiance) ; plus des étiquettes au-dessus de chaque titre de formule (« À TABLE », « DEBOUT », « EN ROUTE ») et les chiffres 01/02 décoratifs de /concepts/ (planche `concepts-1440`). C'est le motif « un mot coloré dans un titre » + « chiffres décoratifs » du prompt. Correction : garder l'italique sur 3 titres au plus (accueil, devis, 404), retirer 01/02 (deux éléments seulement).
- **F2-5 · /concepts/ et /maison/ creuses** : concepts = deux lignes de 88 px de large avec vignettes minuscules et plus de la moitié de la page vide (`concepts-1440-1`) ; maison = deux cartes jaunes « PHOTO À VENIR » de 150 px de haut sans contenu (`maison-1440-1`). Correction : vignettes concepts à 40 % de la largeur ; remplacer les cartes équipe par une ligne texte (nom, fonction) sans carte vide.
- **F2-6 · Photo attribuée sans preuve** : la photo « Serre vitrée avec table dressée (lieu partenaire) » illustre « Les Serres d'Hiver, Domaine de Béronsart » (`site.ts:111`, `placeholder: false`) ; le sujet de `photos/index.json` dit « lieu partenaire », sans nom. La note affichée ne couvre que le Cocon d'Hiver. Correction : `placeholder: true` + note « photo d'ambiance » pour les deux, ou retirer la vignette.
- **F2-7 · Téléphone et adresse non homogènes** : accueil, en-tête et pied de page affichent +32 490 11 25 52 et Namur sans réserve ; le dossier signale l'incohérence (donnees.json : +32 497 02 13 46 ; site actuel : Ciney). Seule /devis/ montre « À CONFIRMER » (et l'accueil pour l'adresse). Le JSON-LD reprend le 0490 et Namur. Correction : une mention « à confirmer » courte dans le pied de page, ou l'arbitrage de la session mère consigné.
- **F2-8 · Contrastes « à vérifier » d'axe** (accueil `.hero__case` ×3, concepts `abbr` et `.agenda__jour small` ×4, devis `select`) : tous « partiellement masqué » ou « image de fond » ; les captures montrent du noir sur crème, blanc ou aplat clair, donc faux positifs probables (non mesurés au pixel faute de preuve contraire ; à rejouer en passe 2 si le constructeur change ces éléments).

### F3 finition
- **F3-1** : `404.html` a pour canonical `…/portfolio/404/` (page inexistante).
- **F3-2** : `og.jpg` (1200×630) est une photo de table sans nom ni logo ; ajouter « Grains de Folie » en texte.
- **F3-3** : « Beez », « Bioul », « Mirwart », « Feluy », « Bruxelles » : communes ajoutées à la liste des salles alors que le dossier ne les donne pas pour ces lieux (Beez, Bioul, Mirwart, Feluy déduites du nom). Les marquer ou ne garder que les communes du dossier (Gesves, Rochefort, Courrière, Gembloux, Mettet, Marche-en-Famenne).
- **F3-4** : texte courant en mono ~12 px dans les listes de formules à 1440 px, petit sur les cartes (`d-03-scroll`).

### Faux positifs du QA, à ne pas corriger
- « Clavier : focus bloqué » sur /formules/ : 45 Tab = 18 arrêts distincts, retour au début, focus visible (contour jaune 3 px). Premier arrêt « Aller au contenu ».
- « no robots.txt / no sitemap » : `robots.txt` (Disallow: /) et `sitemap-0.xml` / `sitemap-index.xml` existent dans `dist/`.
- Axe 404 `color-contrast` (`.kyw-footer__note`) : portait sur la réponse brute du serveur ; le vrai `404.html` n'a aucune violation de contraste (seulement F2-2).
- Reduced-motion : 0 élément de texte ou image sous opacité 0,2 sur accueil, formules, maison.

## Ce qui est bien (à ne pas casser)
1. Honnêteté des données : « à confirmer », formulaire marqué « démonstration, il n'envoie rien », note sur les photos de salles, aucune fausse carte, aucun faux avis, aucun prix inventé (« sur devis »).
2. Mobile pensé : hero plein écran, menu plein écran, cases-étiquettes lisibles, 0 débordement, cibles ≥ 24 px ; accueil 731 Ko, LCP 1,04 s ×4 + 4G, CLS 0.
3. Cohérence de la mécanique « étiquette de section » dans l'en-tête sur chaque page, 404 « Décollé » dans le ton, 30 photos avec alt qui reprennent le champ `sujet`.
