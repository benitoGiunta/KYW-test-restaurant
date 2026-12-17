# Revue legacy · Bord’O (Wépion) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l’idée du site (sans avoir lu DESIGN.md) : une brasserie de quai chaleureuse, fiches crème à double filet posées sur de grandes photos de façade et de terrasse, carte en rangées lisibles (plat à gauche, prix à droite), avec une annonce saisonnière (Comptoir de l’Écailler) mise en avant.

Preuves utilisées : `QA-revue1.md` et ses planches (accueil, carte), puis mesures ciblées de cette passe sur les 5 pages réelles (dist 16:15, postérieur à `src/`) servies sur le port 4611 (serveur arrêté) : axe-core à 1440 et 390 px après 2,8 s de repos, console, requêtes, débordement, `h1`, `lang`, `robots`, mention KYW ; liens internes par script sur `dist/` ; captures pleine page de `ecailler/`, `reservation/`, `404.html` (non couvertes par la QA) ; menu mobile ouvert/fermé ; carte confrontée à `donnees.json`.

## Scores /10
- Design : 7. Palette brune, crème et rouge de l’enseigne, typographie Yeseva One + Archivo cohérente, fiches encadrées sobres (planche accueil, `reservation/` 1440 et 390) ; pas de slop net (ni eyebrow, ni dégradé, ni trois cartes). Ensemble sage, peu mémorable.
- Usabilité : 7. Menu mobile fonctionnel (popover, libellé « Fermer », Échap ferme), réservation à trois chemins, jour courant surligné dans les horaires ; mais la carte mobile casse sur Glaces et Sorbet (F1) et quelques cibles sont sous 24 px.
- Créativité : 6. Cartouche encadré sur photo et rangées de carte bien tenues, mais composition standard de brasserie ; peu de geste propre à Bord’O.
- Contenu : 8. Faits conformes au dossier (adresse n° 29, tél. `081 81 22 29` = `081/812 229`, horaires, e-mail, prix), 60 plats identiques à `donnees.json` (0 écart par script), plateaux et huîtres conformes à l’affiche d’origine (`carte2.txt`), aucune invention ; reste de la typographie à reprendre.
- Technique : 8. Build OK (5 pages), 0 erreur console, 0 requête en échec, 0 violation axe sur les 5 pages réelles aux 2 largeurs, 0 débordement, 92 liens internes dont 0 mort, LCP mobile 0,95 à 1,2 s, CLS 0, 1,1 Mo de `dist` au total, aucune image > 300 Ko.

## Findings (par gravité)

### F0 bloquants
Aucun.

### F1 majeurs
- **F1-1 · Carte mobile : les lignes Glaces et Sorbet s’effondrent.** Preuve : `bord-o-wepion-item/m-03-scroll.png` (390 px) : le nom « Sorbet » s’empile lettre par lettre (S, o, r, b, e, t), « Choix : citron, framboise… » se casse mot par mot sur une colonne d’environ 130 px, et le prix « 4 € la boule / 8 € les deux boules » occupe seul le reste. Même défaut sur « Glaces » (haut de la même capture). Cause : `.row__prix { white-space: nowrap }` (`src/styles/page.css:134`) appliqué à la chaîne longue de `src/data/carte.json:503` et `:511` (`"prix": "4 € la boule / 8 € les deux boules"`), dans la grille `.rows--carte .row` à `1fr auto` (`page.css:181-184`). Correction attendue : scinder la donnée (prix « 4 € » avec suffixe « la boule, 8 € les deux », comme « 8 € la pièce » du tartare) ou, pour `.rows--carte` sous 40 rem, passer le prix sous le nom (`grid-column: 1`, `text-align: left`, `white-space: normal`) ; vérifier ensuite à 390 et 320 px. Desktop (`d-04-scroll.png`) correct mais le prix y a la taille d’un titre : le ramener à un corps plus discret.

### F2 mineurs
- **F2-1 · JSON-LD `Restaurant` sans horaires.** `src/layouts/Base.astro:13-17` : adresse, téléphone, e-mail, cuisine, mais ni `openingHoursSpecification`, ni `url`, ni `image`. Le prompt attend adresse et horaires. Correction : générer `openingHoursSpecification` depuis `horaires` de `src/data/site.ts` (lundi à samedi 12:00-14:30 et 18:30-22:30, dimanche 12:00-22:30).
- **F2-2 · Aucun Open Graph ni canonical sur aucune page** (mesuré : `og:title` et `canonical` absents sur les 5 pages ; l’audit ne l’avait signalé que pour `ecailler/` et `reservation/`). Correction : `og:title`, `og:description`, `og:image` (la façade `01`), `og:locale` fr_BE dans `Base.astro`.
- **F2-3 · Typographie française de la carte.** « boeuf » sans ligature à 3 endroits (`carte.json:24` « Effiloché de boeuf », `:228` « Pur boeuf », `:283` « Onglet de boeuf à l'échalote ») alors que l’accueil écrit « bœuf » ; 22 apostrophes droites (`'`) dans les noms et descriptions de la carte et les deux descriptions d’accueil issues de la carte (« pickles d'oignon », « cheveux d'ange », « Confit d'échalotes ») contre des apostrophes courbes ailleurs ; 39 guillemets droits (`"`) autour de noms de plats et de vins (ex. Raviole de "Fameuse Pasta", Sauvignon/Viognier "Regard d'A…"). Correction : un passage sur `carte.json` et `boissons.json` : `œ`, `’`, `« … »` avec espaces insécables.
- **F2-4 · Cibles tactiles sous 24 px** (QA, report.json). Le lien d’ancre « Mer » mesure 20 × 44 px (<24 px de large) dans la liste des catégories de `carte/` (visible `m-01-hero.png`, 390 px) ; téléphone 62 × 17 et e-mail 189 × 22 dans le bloc « Venir » ; « Voir l’affiche d’origine » 140 × 17. Correction : `min-block-size: 24px` (ou `padding-block`) sur ces liens et `min-inline-size: 24px` sur les ancres de catégorie.

### F3 finitions
- **F3-1 · Notes internes visibles dans le texte public.** « Texte du site d’origine, à vérifier » sous la citation de Semih (`index.astro`), « Lien de réservation alternatif … (à confirmer) » (`reservation.astro`), « édition à confirmer » (menu Saint-Valentin, `carte.astro`). Ce sont des mentions légitimes en maquette ; à garder dans `ETAT.md` pour le client plutôt que sur la page, ou à regrouper dans la mention de pied de page.
- **F3-2 · Annonce datée sans année** : « du 5 décembre au 1er janvier » (accueil, `ecailler/`) devient fausse à partir du 2 janvier ; prévoir de retirer l’annonce à cette date ou de dire que la page est une maquette de décembre.
- **F3-3 · Pas de `robots.txt`**, et `sitemap-index.xml` présent alors que toutes les pages sont `noindex` (audit) : supprimer le sitemap du build ou l’ignorer.
- **F3-4 · Légende `vueChateau` « (selon le site) »** (`src/data/site.ts:53`) : photo non utilisée dans les pages, donc sans effet ; à retirer si elle entre dans une page.

## Écarts QA écartés (faux positifs, vérifiés)
- Axe `color-contrast` serious sur « 404 » : c’est la réponse brute de `serve.mjs` ; la vraie `404.html` est à 0 violation aux deux largeurs.
- `skipLinkFirst: false` : `keyboard.stops[0]` est bien « Aller au contenu ».
- Survol « sans changement » sur « Réserver une table » : mesuré en ciblé, le fond et la couleur changent bien au survol ; rien à corriger.
- Pages `ecailler/` et `reservation/` non capturées par la QA : relues ici (planches desktop/mobile), mise en page correcte. Le bandeau de navigation flottant qui chevauche le haut des pleines pages vient de ma capture (défilement non revenu à 0), pas du site.

## Ce qui est bien (à ne pas casser à la révision)
1. Fidélité des données : 60 plats identiques à `donnees.json`, plateaux, huîtres et prix de l’Écailler conformes à l’affiche, aucune donnée inventée, mentions « à confirmer » honnêtes.
2. Navigation mobile et accessibilité : popover au clavier (Échap), `aria-expanded` tenu, lien d’évitement en premier, un seul `h1` par page, `lang="fr"`, 0 violation axe, état « aujourd’hui » dans les horaires.
3. Sobriété technique : 1,1 Mo pour tout le site, polices préchargées, LCP mobile ≤ 1,2 s, CLS 0, un seul effet de révélation, contenu entièrement visible en mouvement réduit.
