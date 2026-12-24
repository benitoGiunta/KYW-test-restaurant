# Heger Association, variante awwwards : « Le constat »

## Brief
Sujet : cabinet d'avocats à Namur (route de Louvain-la-Neuve), pôle fort en responsabilité, roulage, assurances. Publics : particulier victime ou mis en cause (accident, erreur médicale, chantier, bail), personne pressée par une audience ou une détention, entreprise, confrère ou assureur qui oriente. Métier : appeler, prendre rendez-vous, trouver sa matière, venir. Ressources : textes du site, 5 avocats, 3 portraits (dont un de 172 px), une photo de bureau, le logo. Contraintes : statique, `base`, déontologie avocat v1. Retirés faute de preuve : horaires, déroulé du premier rendez-vous, aide juridique, années d'expérience (30, 80 et 90 contradictoires), PMR, parking, paragraphe « Palais de Justice » (ancienne adresse).

## Concepts (originalité, adéquation, faisabilité, portabilité : bas = mieux)
| Concept | Territoire | Phrase et ancre | O | A | F | P |
|---|---|---|---|---|---|---|
| Le constat | métier et matière | Le site se lit comme un constat amiable à deux colonnes ; ancre : situations écrites à la première personne par le cabinet, roulage et responsabilité au coeur, défense « pénale ou civile » | 4 | 5 | 5 | 1 |
| De Namur au Luxembourg | lieu | Panneaux et distances vers les juridictions citées ; ancre : liste des tribunaux | 3 | 2 | 4 | 3 |
| La farde | objet du greffe | Les matières sont des intercalaires ; ancre : photo des piles de dossiers | 2 | 3 | 4 | 5 |

Choix : le constat (seul à porter la matière dominante ET le parcours d'appel). Test de l'échange : sans les phrases « J'ai... » et sans le poids du roulage et des responsabilités, l'idée ne tient plus pour un autre cabinet. Détail repris aux écartés : la liste des juridictions (accueil). Aucun exemple travaillé de concepts.md.

## Concept Card
- Idée : ce qui vous arrive se coche, dans la colonne de ceux qui demandent ou de ceux qu'on met en cause.
- Métaphore : le constat amiable, ses colonnes A bleue et B jaune, ses cases numérotées.
- Signature (et recette) : la croix tracée à la main dans la case (tracé SVG `stroke-dashoffset`, motion.md, phase 2) et le relevé qui nomme les matières cochées.
- Émotion (3 premières secondes) : on me demande ce qui m'arrive, et le numéro est là.
- Verbe : cocher.
- Capture : les deux colonnes bleue et jaune couvertes de cases.
- Ancre : 22 situations publiées par le cabinet à la première personne.
- Théâtre : loader non (personne pressée, rien à charger) ; GL non (un formulaire imprimé est plat).

## Système
- Palette : ground #fdfdfb (feuille), ink #171c26 (stylo), muted #465064 (imprimé secondaire), accent #294e72 (bleu du logo), A #d3e4f6 et B #f8e794 (colonnes du constat), curtain = accent. Ni crème et terracotta, ni marine et or : aucun serif, aplats pâles de formulaire.
- Typo : Archivo variable (1 fichier, 34 Ko, préchargé). Titres 800, interlettrage -0,035 à -0,045em, interligne 0,94 ; corps 17 à 19 px ; échelle fluide `--t-mega` à `--t-xs` ; chiffres tabulaires pour montants ; insécables.
- Grille : 12 colonnes, lignes fortes 1 / 7 (accueil) et 1 / 6 (matières) ; humeurs `--serre/normal/aere/entracte` ; rayon 0.
- Mouvement prévu (phase 2) : easing de l'engine ; hover : CTA aplat accent, nav et liens soulignement, cases et matières anneau ou aplat A ; la croix se trace au cochage. Repos : immobilité décidée (un formulaire attend qu'on écrive), sauf une case vide dont le contour se repasse au stylo à étudier en phase 2.
- Composition : accueil = titre plein cadre / paire texte + index 1 à 6 / constat A | B + relevé / étapes en paire 5:7 (responsabilités, dommages, indemnisation) / bande juridictions / pied A téléphone, B e-mail. Matières = registre à deux colonnes. Cabinet = fiches. Honoraires = chiffre + échelle. 390 px : colonnes A puis B empilées, nav sur une ligne.
- Classement A / B : éditorial (A : vous agissez ou demandez ; B : on vous reproche, réclame ou refuse de vous défendre) ; à faire valider par le cabinet.
- Généricité : « hero avec photo de banque » (remplacé par la question et l'index coché), « grille d'icônes » (registre), « pied sombre à 4 colonnes » (pied A / B).

## Sur-utilisation de la skill
- [x] 1 Trois concepts notés : tableau ci-dessus.
- [x] 2 Aucun exemple travaillé : idem.
- [x] 3 Concept Card : ci-dessus.
- [x] 4 Concept au pied (`Base.astro`, A / B), matières (`matieres.astro`, fonds A / B et cases), rendez-vous (`.voie--a/--b`), 404 (`404.astro`).
- [x] 5 Signature animée : croix en deux traits tracée au cochage (`src/motion/constat.ts` `tracer()`, `Case.astro` deux `path pathLength=1`), relevé réécrit (`maj()`), mesuré : `stroke-dashoffset` 0px après cochage, 1.05px après décochage (script Playwright, 24/12).
- [x] 6 Palette 6 rôles : `tokens.css`.
- [x] 7 Aucun défaut à éviter : voir Système.
- [x] 8 Généricité : ci-dessus.
- [ ] 9 Détails 7 à 8 : sélection (surligneur B, `site.css` § Phase 2), focus 3 px accent, favicon SVG + `favicon-32.png` + `apple-touch-icon.png`, 404 faits ; OG = capture du hero (`public/og.png`) ; vérification navigateur en phase 3.
- [x] 10 Polices : `public/fonts`, préchargement `Base.astro`.
- [x] 11 à 14 Échelle, display, corps, typographie française : `tokens.css`, `site.css`, `site.ts`.
- [x] 15 et 16 Grille et familles : `site.css`, `index.astro`.
- [x] 17 et 18 Hero en 3 s et 390 recomposé : mesure Playwright 1440, 1280, 1024, 390, 320 sans débordement ni CTA sous la flottaison.

### Phase 2 : mouvement (24/12/2026)
Langage : easing `ease.*` de l'engine (soft pour la croix et l'interface, out pour les entrées, inOut pour le rideau et le stylo) ; stagger 60 à 70 ms ; une horloge (gsap, `delayedCall`), aucun listener scroll ni rAF hors engine verbatim (`engine/scroll.ts:19` repli natif sans Lenis, `engine/index.ts:63`).
Rôles de hover (3 traitements, verbe cocher) : l'encre (CTA `.btn` se remplit d'accent depuis la gauche) ; le trait (nav et téléphone : trait tiré sous le lien ; liens texte soulignés au repos qui s'épaississent en accent) ; la case (index : ligne en aplat A et flèche qui avance, sans forme de case ; cases du constat : contour repassé au stylo). Tous sous `@media (hover: hover)`, mêmes états sur `:focus-visible`, `:active` présent.
Repos : le premier écran reste immobile (décision : un formulaire attend qu'on écrive ; titre et index peints) ; dans le constat et sur la 404, après 3 s sans pointeur, clavier ni défilement, le stylo repasse le contour de six cases vides visibles, deux passages au plus par page (révision 1), en pause hors écran (`IntersectionObserver`), absent en mouvement réduit. `shoot.mjs` mesure le repos sur le premier écran : `idleMotion` peut y valoir false, c'est l'immobilité écrite ici.
Transition : les colonnes A (bleue, gauche) et B (jaune, droite) se referment sur la page avec leurs lettres, puis se rouvrent (0,66 s et 0,70 s). Loader : aucun (décision phase 1). Intro : les six lignes de l'index arrivent en stagger (`data-intro`), titre et accroche peints au premier frame.

- [x] 19 Menu mobile : `src/motion/menu.ts` (bouton « Menu »/« Fermer », `aria-expanded`, panneau fixe plein écran en aplat A, focus piégé, Échap, focus rendu) ; mesuré à 390 et 320 : ouverture, 5 Tab restent dans le menu, Échap rend le focus à « Menu ».
- [x] 20 Engine verbatim, `astro.ts`, `transition:persist` sur `#curtain` (pas de `#gl` ni `#cursor` : sans GL, curseur natif), `transition:animate="none"` sur `<html>` (`Base.astro:27,60`).
- [x] 21 Une horloge : grep, seules les deux lignes de l'engine verbatim.
- [x] 22 Code de page dans `onPage()` avec nettoyage (`constat.ts`, `menu.ts` ; script de page de `index.astro` supprimé).
- [x] 23 Aucune CSS `transform` sur élément GSAP (seul `.skip-link` en porte une, non animé par GSAP) ; rideau en `inset`, croix en `stroke-dashoffset`.
- [x] 24 Module pilote `src/motion/constat.ts` : `startIdle()`, influence du pointeur (le stylo se pose au mouvement, reprend 3 s après).
- [x] 25 Loader : aucun, décidé (Concept Card).
- [x] 26 Transition du concept ≤ 1 s par sens (`setup.ts`).
- [x] 27 Intro `data-intro` sur l'index du hero ; titre sans intro (LCP).
- [x] 28 Épinglages : aucun (rien n'est épinglé ni scrubbé).
- [x] 29 Repli statique : sans `.motion`, croix posée par `:checked` en CSS, contenus visibles ; mesuré en mouvement réduit : 0 texte caché, croix à 0px après cochage.
- [x] 30 Aucune copie décorative de texte (lettres A et B du rideau dans `#curtain aria-hidden`).
- [x] 31 Une famille d'easing, stagger 60 à 70 ms.
- [x] 32 Trois traitements dans le verbe (encre, trait, case).
- [x] 33 Hover sous `(hover: hover)`, aussi sur `:focus-visible`.
- [x] 34 Liens texte `.lien` soulignés au repos.
- [x] 35 `hover.noHoverChange` vide sur l'accueil et les matières après correction (marque et page courante ajoutées).
- [x] 36 Premier écran immobile par décision (`idleMotion` false, `.shots/home/report.json`) ; repos du constat présent dans le code, non vu sur capture.
- [x] 37 Curseur natif, rien ne dépend du hover au toucher (cases cochables au toucher, menu au clic).
- [x] 38 Pas de blur animé ni de `box-shadow` (l'ancien anneau `box-shadow` des cases est remplacé par le contour SVG).
- [x] 39 Réduit : `reduced.hiddenText` 0, `moving` false.
- [x] 40 GL : sans objet, décision écrite (Concept Card).
- [x] 41 Sans objet.
- [x] 44 Skip link en premier (`Base.astro`), focus 3 px accent partout.
- [x] 45 Contraste : 0 violation axe sur les pages capturées ; états de survol non mesurés un à un.
- [x] 46 Texte réel, aucun canvas.
- [x] 47 Cibles : liens d'en-tête et bouton Menu 44 px, CTA 52 px, cases 28 px dans une ligne cliquable entière.

### Phase 3 : QA (24/12/2026)
- [x] 42, 43 `lang="fr"`, titres et descriptions par page, canonical, OG, favicon, sitemap lié, JSON-LD `LegalService`.
- [x] 48 à 52 LCP mobile 912 ms (`p.lead`), CLS 0, JS 61 Ko gz, page la plus lourde 146 Ko, 60 img/s.
- [x] 53, 56 Aucun tiret long dans le HTML, aucun placeholder.
- [x] 54 Audit : 0 FAIL ; phrases répétées de `/cabinet/` justifiées (titres et matières réels) ; « Appeler au sujet de cette matière » remplacé par le nom de la matière.
- [x] 55, 57 Téléphone sur chaque page ; crédit « Photo : Heger Association ».
- [x] 58, 59, 60 Grep déontologie : « expert » (acte d'expertise) et pourcentages du tarif publié seulement ; robots partout ; pied KYW ; 0 requête échouée.
- [ ] 61, 62, 63 Critique jury indépendant non exécuté (pas d'outil `Agent`) ; auto-notation dans RAPPORT.md.
- Accessoire retiré : la révélation mot à mot des titres h2 et h3 (`data-split`) ; elle remplace la mention « Reveals » de la phase 2.

## Révision 1 (24/12/2026)

- Seules les cases de l'accueil sont des cases : Matières liste les situations sans dessin de case, l'index du hero porte une flèche.
- Le relevé devient collant en bas d'écran dès la première case ; les matières cochées pré-remplissent l'objet du formulaire (sessionStorage, rien n'est envoyé). Les cases cochées (rang dans `constat-cases`) sont recochées au retour sur l’accueil, croix et relevé compris ; les Mentions décrivent ce stockage.
- Case cochée : fond papier derrière la phrase (le soulignement est réservé aux liens). Taux horaire au niveau d'un intertitre.
