# ETAT — casa-mia-vedrin · portfolio · phase 2 sur 3 (construction-2 faite) ; phase 1 en dessous

## Phase 2 (construction-2) : fait
- Signature « table » : pastille « attrapez-moi » qui s'efface dès qu'un tirage est touché, bouton « Remettre la table » (z-index 9999, remet tirages et objets à 0 avec stagger ; instantané en reduced motion), aide clavier (Tab, flèches, Maj) ; ombre au drag, tirage focalisé redressé au premier plan.
- Corrections de pièges connus de la guinguette : `.table .table__rail` (rail caché en desktop, `display:flex` en mobile), marquee d'état en heure Europe/Brussels (`Intl`), viewport mobile élargi (404 px) corrigé (`.grille-photos` gouttière 1.25rem + clip, `#main { overflow-x: clip }`), nav mobile : lien « Accueil » masqué (la marque renvoie à l'accueil), tailles réduites sous 380 et 340 px (plus de nav clippée à 390, 360, 320).
- Reduced motion : grille statique de tirages (écart de 28 px, plus de chevauchement), 0 texte caché sur les 6 pages, pas de `motion`, glisser-déposer et clavier conservés.
- Mesures (Playwright maison, pas de shoot) : 1440 sans erreur console ; scrollWidth = largeur sur 6 pages en 1440, 390, 360, 320 ; clics réels sur les liens de l'en-tête (accueil, carte) : URL changée, `elementFromPoint` = `<a>` ; drag 1440 OK, flèches +16 px ; bas de page 1440 : mention « Maquette KYW, certaines données sont illustratives » et logo KYW visibles, `.footer` en `position: relative`. Build OK (7 pages).

## Reste (phase 3 / captures)
- Shoot complet et audit par l'agent « captures » : contraste texte sur rouge `#e4452f` et anthracite `#2c3a40` (non mesuré), lecture visuelle mobile (hero : objets sous les boutons), rail mobile.
- `RAPPORT.md`, `pnpm index`, commit de `dist/` (fait en fin de phase 2 si possible), `gabarits/UTILISATION.md` (interdit ici).
- Non testé : clics d'en-tête sur histoire, sur-place, traiteur, réservation (seulement accueil et carte) ; loader sur connexion lente.
- Leçon proposée : `data/usage/test-4/lecons-proposees/casa-mia-vedrin.md`.

## Phase 1 : fait
- Gabarit Guinguette copié et adapté ; DESIGN.md (matrice, sections, DA, adéquation 78 %).
- `src/data/site.ts` (données du dossier) et `src/data/carte.json` (150 lignes de donnees.json, prix formatés).
- Pages : accueil, carte, histoire (« La maison »), sur-place, traiteur, reservation, 404. Nav, footer, marquee, loader mis à jour (Casa Mia, téléphone, pizza).
- Photos : 14 WebP + tirages carrés ; favicon, OG.
- Build OK (`pnpm build:site sites/casa-mia-vedrin-portfolio` → `dist/casa-mia-vedrin/portfolio/`), 7 pages, noindex et mention « Maquette KYW » présents, aucun reste du gabarit (grep).

## Reste (phases 2 et 3)
- QA navigateur : captures desktop et mobile, débordements, contraste texte sur rouge `#e4452f` et anthracite `#2c3a40`, scène de la table (positions des 12 tirages), clics de l'en-tête, bas de page visible (leçon du prompt).
- Animations : rien touché dans `src/motion/` ; à vérifier avec les nouveaux contenus (`.carte__grille` longue, marquee).
- `RAPPORT.md` (placeholders, shoot/audit) ; `pnpm index`, commit de `dist/`.
- Mettre à jour `gabarits/UTILISATION.md` (ligne « guinguette | casa-mia-vedrin ») : non fait, gabarits/ interdit à cet agent.
- Photo `tagliatelles-sauce-rose` (qualité 2) copiée mais non utilisée.

## Décisions et hypothèses
- Guinguette retenu (forno et affiche déjà pris pour des pizzerias).
- Réservation par téléphone seulement (marqué « à confirmer ») ; e-mail non affiché (adresse de société, à confirmer).
- Terrasse : oui (suggestion la-carte.be), jours et places inconnus (bandeau). Traiteur : service signalé, modalités inconnues (bandeau).
- Avis : aucun réel ; 4 cartes « Exemple d'avis » (placeholder).
- « Four à bois » n'apparaît que dans les légendes de photos (sujet du dossier), pas dans la prose.
- Carte datée d'octobre 2023, mention affichée.
- Placeholders : 4 avis d'exemple, slogan réel (non placeholder), détails terrasse, modalités traiteur, réservation.
