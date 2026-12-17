# ETAT — casa-mia-vedrin · portfolio · phase 1 sur 3 (construction-1)

## Fait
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
