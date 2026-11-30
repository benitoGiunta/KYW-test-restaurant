# ETAT · royal-snail legacy · construction-3 (phase 3 sur 3 faite)

## Fait
- Audit sloplint `--before` du site d'origine, AUDIT.md.
- Deal (3 thèmes), draw 5ac8d0, scaffold Atelier, stamp et dérogations dans `src/styles/page.css`.
- DESIGN.md (Picks, Approche, Thème, Composants, Sur-utilisation 1 à 8 cochées), comp.md, 2 comps.
- 12 photos du client en WebP (`public/photos/`), polices Sentient 300/400 et Hanken copiées de champs-elysees-legacy.
- 7 pages statiques : `/`, `/nos-chambres/`, `/wellness/`, `/seminaire/`, `/la-table-du-royal-snail/`, `/contact/`, `404`. Emploi renvoie au site d'origine (page non sauvegardée).
- Données : `src/data/site.ts`, `carte.json` (copiés de `donnees.json`, apostrophes et insécables). Build `scripts/q.sh build pnpm build:site sites/royal-snail-legacy` passe ; noindex, KywFooter et mention vérifiés sur les 7 pages.

## Fait en phase 2
- Nav : menu Popover plein écran sous 60rem (bouton Menu, Fermer, Échap, fermeture au clic) ; bureau inchangé (masthead) ; réservation de la nav en `.btn--quiet`. Masthead non collante (dérogation). Skip link déjà présent.
- Boutons : `.btn` rempli (un par zone), huit états (hover sous `(hover: hover)`, active, focus-visible, disabled) ; libellés en verbe (séminaire : « Écrire pour un séminaire », wellness : « Lire la carte des soins », même `mailto:` et PDF).
- Un reveal calme (`[data-reveal]` sous `.js`, IntersectionObserver, mouvement réduit et impression visibles) sur la carte du hero et les conteneurs de section.
- Horaires : jour courant (Europe/Brussels) marqué par script ; dimanche à confirmer souligné en pointillé. Portes de l'accueil : ligne entière cliquable.
- Responsive : poster calé sur `svh`, carte plus compacte au téléphone, barre collante avec safe-area, cibles 44 px tactiles, `viewport-fit=cover`.
- Bugs de phase 1 corrigés : marge UA de 40 px sur `figure.photo` (photo du hero non pleine largeur), carte du hero cachée sous l'image (z-index).
- sloplint render hero, contrôles Playwright (scrollWidth, retours à la ligne, menu, sans JS, mouvement réduit) : voir DESIGN.md § Sur-utilisation 9 à 72. Build passe. Reproduction du comp rédigée dans comp.md.
- Aucun formulaire : l'original n'en avait qu'un de newsletter (supprimé) ; la réservation est le lien externe et le téléphone.

## Reste (phase 3)
- Captures complètes (agent captures), 80 mots par écran (NOTE 58 : ~108 mots vers y=2550 sur l'accueil, section menus), finish review (`review-finish.md`).
- Références Hallmark non lues : macrostructure choisie, `layout.md` § 6-7, `gates.md` § 1 à 5, `craft.md`, `imagery.md`, `design-md.md`.
- RAPPORT.md, JSON-LD, `og.jpg`, favicon définitif, refaire la capture de c1 en sortie distincte.
- Hero review sans sous-agent (outil Agent absent) : à refaire par un agent frais si possible.

## Pièges
- sloplint FAIL 34 sur Base.astro = faux positif (la règle est dans base.css et page.css ; `scrollWidth` vérifié).
- Les data-reveal sous la ligne de flottaison restent à opacité 0 tant qu'on n'a pas défilé : les captures doivent défiler à la molette (shoot.mjs le fait).
- Rappel : pas de prop `slot` sur un composant Astro (voir phase 1).

## Décisions et hypothèses
- Macrostructure : annuaire multipage gardé ; hero Poster sur l'accueil ; la table en bouton principal (job : réserver une table), chambre en second (Cubilis).
- Adresse : n° 23 (dossier) ; dimanche affiché « Fermé (à confirmer) » avec `data-placeholder`.
- Aucun avis, métrique ni histoire repris (aucun récupérable). Wellness : horaires absents, un slot `.fill`. Offre wellness expirée (30/01/2026) supprimée.
- Descriptions de chambres tronquées (« … ») non reprises ; notes limitées aux phrases complètes.
- Photo 03 (table dressée) illustre la table sans affirmer qu'elle est celle du restaurant (alt neutre).
- Piège : un composant Astro ne doit pas avoir de prop nommée `slot` (lue comme nom de slot, la figure disparaît) ; renommée `zone`.

## Fait en phase 3 (QA)
- Contraste pencil, og.jpg + og:image + twitter:card, masthead 320 px sur une ligne. Axe contraste : 0 sur 3 pages. Build et `pnpm index` passent. RAPPORT.md écrit.
## Reste
- Gates jugées, finish review par agent frais, log Hallmark (`theme.mjs log`), reflex 59 (écart 62 px avant le pied), robots/sitemap : non faits.
