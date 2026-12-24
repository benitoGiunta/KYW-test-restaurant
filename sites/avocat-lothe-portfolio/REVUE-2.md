# Revue portfolio · Pierre Lothe, avocat · passe 2

Verdict : PUBLIABLE (un F2 d'accessibilité et des F3 restent)

Lecture en une ligne de l'idée du site : six affiches de matières numérotées en géant sur deux bleus, qui basculent par lamelles au défilement, avec un sommaire en pied.

Base : QA-revue2.md et ses planches (accueil, L'avocat), dist postérieur à src. Scripts ciblés : 14 pages à 1440, 390, 320, 1024 et 768 px ; accueil sur 14 formats de fenêtre ; clavier, menu, formulaire, motion réduite, sans JavaScript.

Mesures : 0 erreur console, 0 violation axe (14 pages à 1440, 390, 320), 0 débordement horizontal, 47 liens internes à 200, PDF de déontologie à 200. Mention, un logo KYW, `noindex` et un `h1` sur chaque page. LCP mobile bridé 924 à 936 ms, CLS maximal 0,020 (QA). La violation de contraste de la « 404 » du QA vient de la sonde sur URL inexistante ; `404.html` du site n'en a aucune.

## Corrections de la révision 1

| Finding | Constat |
|---|---|
| F0-1 code de déontologie | Vérifié : lien vers le PDF en vigueur au 30/04/2026, 200. |
| F1-1 fenêtre basse | Vérifié pour la lisibilité : flux à 375x548, 320x568, 640x400, 844x390 ; collant à 1440x900, 390x844 et de 641 à 1080 px de haut ; redimensionnement 900, 500, 900 correct. Reste F2-1. |
| F1-2 documents d'aide juridique | Vérifié : conforme à `site-actuel/textes/aide.txt`. |
| F2-1 identité au premier écran | Vérifié : « Pierre Lothe, avocat », surtitre en gras, marque « Mail ». |
| F2-2 répétitions | Vérifié : surtitre et adresse sur la première affiche seulement (le `h1` masqué redit le surtitre). |
| F2-3 métadonnées | Vérifié : 14 descriptions distinctes, séparateur « · ». |
| F2-4 titre | Vérifié : « Situations et juridictions ». |

## Scores /10

- Design : 6,5. Deux bleus et une grotesque grasse tenus partout ; les marques géantes pèsent plus que le texte.
- Usabilité : 7. Matière puis rendez-vous en un clic ; à 640x400, les barres fixes prennent 136 px sur 400.
- Créativité : 6,5. Lamelles et sommaire forment une signature identifiable.
- Contenu : 8. Textes du cabinet, aucun fait inventé trouvé.
- Technique : 8. axe, liens et vitals sont bons ; le focus peut passer sous les barres fixes.

## Findings

### F0 et F1

Aucun.

### F2

**F2-1 · le focus clavier disparaît sous les barres fixes en fenêtre basse (WCAG 2.2 AA, 2.4.11)**
- Preuve : à 640x400 (zoom 200 % d'un 1280x800), 12 passages sur 39 tabulations ont l'élément focalisé entièrement recouvert : « Rendez-vous pour cette matière » et « Lire la matière » (y = 306 à 354) sous le sommaire, « Déontologie » et « Mentions légales » sous la barre « Rendez-vous ». À 375x548, 2 sur 39 (pied). Aucun à 1440x900, 390x844, 844x390. Capture : `/tmp/claude-0/s/894656695170/scratchpad/lothe-rv2/focus-640.png`.
- Où : `src/styles/base.css` (l. 50, 108 et bloc `max-height: 639.98px`, l. 128) ; `scroll-padding-bottom` vaut `auto`.
- Correction : sous 640 px de haut, `html { scroll-padding-bottom: calc(var(--h-sommaire) + var(--h-barre) + .5rem) }`, ou sommaire non collant (ce qui rend aussi 80 px à la lecture). Revérifier au clavier à 640x400 et 375x548.

### F3

- **F3-1** (reste) · aucune espace insécable : 36 cas dans le texte du `dist/`.
- **F3-2** (reste) · « service de l'aide à la jeunesse », « service de la protection de la jeunesse ». Le site du cabinet écrit « aide judiciaire » et « protection judiciaire » (`famille.txt`) : la maquette a corrigé, à signaler au cabinet.
- **F3-3** (reste) · alt « Pierre Lothe, portrait » (`src/pages/avocat.astro:17`) : la photo le montre en robe à l'audience.
- **F3-4** (reste) · « Responsable du traitement : le cabinet » : nommer la SRL.
- **F3-5** (reste) · survol faible : une cible sans changement, deux par la couleur seule (QA).
- **F3-6** · la liste « Ce que les honoraires rémunèrent » a perdu le « etc. » du cabinet et paraît exhaustive.
- **F3-7** · à 844x390, le bouton flottant « Rendez-vous » recouvre le texte de la première affiche (il se dégage en défilant).

## À trancher avant publication

- Aucun téléphone : conflit entre le site (0472/43.63.43) et la BCE (0472 43 16 06), à faire confirmer par le cabinet.
- TVA « BE 0770.266.706 » tirée de la BCE, non publiée par le cabinet.
- Dépôt : `package.json`, `astro.config.mjs`, `tsconfig.json` et `public/` du site ne sont pas suivis par git (seuls `src/`, `DESIGN.md`, `REVISION-1.md` le sont). Les ajouter au commit, sinon le site n'est pas reconstructible.

## Ce qui est bien (à ne pas casser)

1. La signature à 1440x900 et 390x844, et son repli en flux (fenêtre basse, motion réduite, sans JavaScript).
2. Des textes à la première personne repris du cabinet, et un parcours daté complet.
3. Un formulaire honnête : mise en garde exacte, matière présélectionnée, rien n'est envoyé.
