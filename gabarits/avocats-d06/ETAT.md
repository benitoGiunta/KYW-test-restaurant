# ETAT · gabarits/avocats-d06

## Fait (phase 1, 23/12/2026)
- Gabarit copié de `_socle-avocats`, polices Boska et Switzer, photos en WebP N/B (portraits recadrés 416x520), DESIGN.md.
- `src/data/site.ts` : données du client + `memos` (111), `exemples` (affichés avec la pastille « exemple »), `dossier`
  (notes de marge) ; dates relatives et chiffres contradictoires neutralisés.
- Pages : accueil (§ 3 ouvert, § 1, § 2, § 3 suite, § 4, § 5, § 6, § 7), matières + 9 fiches en trois lectures, avocats +
  5 fiches, honoraires, mémos, ouvrir-un-dossier, contact, mentions, 404.
- Composants : `Para`, `Annot` (trait SVG `pathLength=1`), `Agrafe`, `Fiche`, `Rdv`, `Bareme`, `Ex`, `Header` (folio
  persistant), `Footer` + KywFooter.
- Build OK (`scripts/q.sh build node scripts/build-site.mjs gabarits/avocats-d06`) ; liens et assets de `dist/` contrôlés
  (aucun absent ni hors base), noindex et une mention KYW sur chaque page.

## Fait (phase 2, 23/12/2026)
- `src/motion/annot.ts` (appelé par `setupMotion`) : un trait par § qui se trace à l'entrée (taux entouré en 0,9 s dans
  l'intro), puis la note de marge s'écrit ; note du premier écran alignée par JS sur « 125 € HTVA » (mesuré : même top).
- `base.css` (bloc « Phase 2 ») : trait de stylo 2 px au survol/focus (nav, `.link`, lignes de registre, sommaire),
  bouton bleu → papier souligné, `:active`, champ actif ligne bleue, erreur « à compléter » en annotation rouge,
  rideau papier réglé ; listes `.registre` et sommaire sans puces ni double numéro.
- En-tête : folio qui glisse au changement de § ; libellé masqué ≤ 640 px (débordement du bouton à 390 px corrigé).
- Contrôles ciblés (port 4510) : 0 erreur console, aucun débordement à 390 px, trait invisible avant déclenchement puis
  tracé, reduced motion statique tracé, fiche en erreur, transition. Planche à côté de l'étalon cahnwilson : tient
  sur la typographie et les filets ; plus dense que l'étalon (choix du dossier). Build OK.

## Pièges
- Ne pas passer à DrawSVG : `pathLength=1` + `vector-effect` ; l'animation passe par `strokeDashoffset` 1 → 0.
- Les notes de `main` sont cachées par clip-path sous `.motion` : toute nouvelle `.note` doit être dans une section
  (sinon groupée sur `main`, déclenchée au défilement de `main`).
- Aucun loader (`Loader.astro` retiré ; le moteur l'ignore). La phase 2 décide ; accueil seulement si elle en ajoute un.
- Le cadrage du portrait de Mme Vranckx et la largeur des mots annotés (`.ann` en `nowrap`) à 390 px sont à vérifier.
- Portraits de Me Colot et Me Pierard absents : initiales + « Portrait à fournir ».
- Le moteur masque `[data-reveal]` sous `.motion` : ne pas en mettre sur le premier écran.
- `pnpm-lock.yaml` a changé (nouveau paquet du workspace), à commiter avec le gabarit.

## Fait (phase 3, 23/12/2026)
- QA : audit 0 FAIL, 0 erreur console, 14 routes à 390 px sans débordement ; corrections listées dans RAPPORT.md.
- favicon.svg, og.jpg, apercu.png, FICHE.md, RAPPORT.md. Gabarit terminé, rien à reprendre (commit : clôture).

## Fait (révision 1, 23/12/2026) — détail dans REVISION-1.md
- F1 : pages matière sans texte recopié (une ligne par situation ; mémos déjà en FAQ liés depuis la réponse) : 0 phrase répétée sur les 9 pages.
- F2 : bandeau premier rendez-vous + lieu/disponibilités + secret professionnel dans `Fiche` ; provision (exemple) et indemnité de procédure ;
  folio collant + onglets § (prop `onglets` de `Para`) ; § 4 en classeur par matière ; casse des intitulés corrigée dans `site.ts` ;
  transition « feuille tournée » titrée (`src/motion/feuille.ts`).
- F3 : flèche au bout du titre sur mobile, survol de la marque. Lien d'évitement : déjà premier (faux négatif de shoot.mjs). 404 : hors gabarit.

## Pièges (révision 1)
- `.champ input` exclut radios ET cases à cocher ; tout nouveau type d'input de case doit être exclu aussi.
- Libellé de la feuille de transition : pris sur `.ligne__titre`/`.serif` du lien cliqué, sinon son texte (< 70 caractères), sinon « Le dossier ».
