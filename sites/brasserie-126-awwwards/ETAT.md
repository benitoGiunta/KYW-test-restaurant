# ETAT : Brasserie 126, variante awwwards, fin de la phase 3 sur 3 (QA faite) (18/12/2026)

## Fait
- Brief, 3 concepts notés, Concept Card, système (palette, typo, grille, mouvement planifié, plan de composition, test de généricité) et checklist 1 à 18 prouvée : `DESIGN.md`.
- Scaffold Astro 5 (ClientRouter), engine copié du site frère `le-royal-awwwards` (sans GL), `tokens.css`, `engine.css`, `site.css`, polices Big Shoulders et Schibsted Grotesk (variables, un fichier chacune).
- Contenu `src/data/site.ts` ; pages : accueil, `/carte/`, `/histoire/` (« La maison »), `/reservation/`, 404 dessinée. Composants `Header`, `Pied`, `Horaires`, `Photo`. Meta robots noindex, JSON-LD Restaurant, canonical, OG (`public/og.png` tirée du hero), favicon SVG, sitemap.
- Transition de page : deux battants de porte (`src/motion/setup.ts`). Pas d'autre animation.
- Build qui passe (`pnpm build:site sites/brasserie-126-awwwards`, 5 pages), `dist/brasserie-126/awwwards/` généré, `pnpm index` lancé. Mesures Playwright : scrollWidth = largeur de fenêtre sur 4 pages x 4 tailles ; CTA du hero au-dessus de la flottaison à 1440x900, 1280x720, 1024x768, 390x844 ; `left` de chaque `.display` ≥ gouttière.

## Fait en phase 2 (18/12/2026)
- Module pilote `src/motion/maison.ts` (couloir rempli par pièce `--f`, plaque fixe « Vous êtes ... », statut d'ouverture Bruxelles, repos par reflet du couloir, lueur au pointeur), menu mobile `src/motion/volet.ts` (dialog plein écran), reveals `data-split`/`data-reveal`/`data-intro` sur les 5 pages (aucun bloc contenant un lien), hovers sous `(hover: hover)` + `:focus-visible` + `:active`, survol du pied KYW, `.split-line` à marge haute. Détail et checklist 19 à 47 : `DESIGN.md`.
- Mesures (Playwright, script de scratchpad) : `scrollWidth` = largeur sur 5 pages à 1440, 390 et 1440 réduit ; 0 texte caché 2,6 s après chargement ; repos 1 259 px / 1,5 s à 1440 (0,097 %) ; menu : focus piégé, Échap, retour du focus, fermeture à la navigation ; aucune erreur console.
- Build qui passe (`scripts/q.sh build pnpm build:site sites/brasserie-126-awwwards`), `pnpm index`.

## Reste (phase 3)
- Phase 3 : QA navigateur complète (shoot, audit, axe, clavier), sloplint/jury en auto-notation, RAPPORT.md, points 19 et suivants de la checklist, finitions du pied de page et de la 404.
- Contrôler à la QA : points 35 et 45 de la checklist (`hover.*`, contraste), `settledMs` non nul (intro + reflet), 404 à 1440 x 900 (boutons sous la flottaison, bas à 1 041 px : remonter si la revue le demande), la plaque fixe qui passe sur les repères de section en défilant (fond opaque, voulu) ; tableau des services à 320 px, rendu du `<input type="date">`, texte « exemple » des plats (contraste, `--c-muted` sur ground = 7,3:1).

## Décisions et hypothèses
- **Statut d'activité à confirmer avec le client** : faillite de la SRL GODELFRAY ouverte le 06/03/2026 (curatrice Véronique Dancot), site Resto1Click toujours en ligne. Le site n'en dit rien ; la décision de poursuivre ce développement appartient à l'orchestrateur.
- Concept retenu : « Le 126 », la maison traversée (voir DESIGN.md). Pas de loader, pas de GL (justifié dans la Concept Card).
- Une seule photo cliente (851 x 315) : servie à 560 px au plus, sur l'accueil et la carte ; aucune photo libre importée, le reste est typographique.
- **Placeholders** : tous les plats et prix de `site.ts` (`placeholder: true`, annoncés par un bandeau « Carte illustrative » et la mention « exemple » sous chaque prix) ; les noms cités par des tiers (planche apéritive, tapas, fondue savoyarde, raclette, cocktails, suggestion de la semaine, poisson du vendredi) portent `cite: true` mais restent à confirmer. Aucun avis, aucune note, aucune distinction.
- Faits repris du client mais marqués « à confirmer » à l'écran : le chalet (STUDIO126, KARAOKE126) et la cuisine non-stop de 14 h 30 à 18 h hors grillades et fritures.
- Del et Geo : prénoms seuls, sans portrait ; rôles génériques (co-exploitants).
- Pas de coordonnées GPS : JSON-LD sans `geo` ; le plan est un lien Google Maps du client.
- Le pied de page de la marque est une `<section>` (le seul `<footer>` est celui de KywFooter).
- Pièges : `scripts/q.sh` obligatoire ; ne pas committer `dist/brasserie-126/legacy` ni `sites/brasserie-126-legacy` (autre agent).

## Phase 3 (18/12/2026)
- QA ciblée faite, 3 corrections, build final OK, audit 0 FAIL. Détail : `RAPPORT.md`.
- Reste : critique jury indépendant (non lancé), retrait d'un accessoire, publication par le superviseur.
