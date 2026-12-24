# Revue portfolio · SVS Avocats · passe 3

Verdict : A_CORRIGER (0 F0, 2 F1, 1 F2, 4 F3)

Les deux corrections de REVISION-2 sont faites. Les deux F1 sont antérieurs à la révision et n'avaient pas été relevés.

Lecture en une ligne de l'idée du site : des affiches typographiques framboise et graphite, une par matière (01 à 07), qui se remplacent par lamelles.

Scores /10
- design 8 : signature nette à 1440, 768 et 390 ; intertitres désormais distincts.
- usabilité 6 : bien en portrait et sur grand écran, mais liens perdus en paysage et le bouton d'appel caché au premier écran en 1280 x 600.
- créativité 7 : lamelles et sommaire numéroté reconnaissables.
- contenu 8 : faits conformes au dossier, textes de matière distincts, plus de phrase inexacte.
- technique 8 : 0 erreur console, 0 requête en échec, 0 lien interne mort (52 liens), 0 débordement (14 pages x 7 largeurs).

## Corrections annoncées dans REVISION-2
| id | état | preuve |
|---|---|---|
| F0-1 phrase Jeunesse | fait | nouvelle phrase dans `dist/.../matieres/jeunesse/` ; 0 occurrence de l'ancienne |
| F2-1 intertitres | fait | h2 à 20 px (320, 390) et 26 px (1440), marge 12 px, interlettrage -0,2 à -0,26 px sur Honoraires, Contact, Mentions ; captures pleine page |

## Contrôles passés
- 14 pages x 320, 360, 390, 768, 1024, 1440, 1920 : un seul h1, `lang="fr"`, `noindex`, mention, logo KYW ; aucun texte < 17 px hors pied KYW ; 14 titres et 14 descriptions distincts.
- axe (390 et 1440) : aucune violation sérieuse ni critique. Le `color-contrast` « serious » de QA-revue3 est la 404 racine des restaurants, pas `avocats-svs/portfolio/404.html`.
- Grep déontologie : « spécialis » (Me Versailles, sourcé annuaire), « 2032% » et « 205000% » (encodages d'URL) seulement. Aide juridique des trois avocats, honoraires non publiés, rendez-vous par téléphone ou e-mail : conformes à `donnees.json`.
- Clavier à 1440 x 900 : 32 arrêts, 0 focus masqué. Mouvement réduit et sans JS à 844 x 390 : 7 liens « Lire la matière » sur 7 cliquables.

## Findings

### F1-1 · fonctionnel et accessibilité · affiches de l'accueil coupées quand l'écran est peu haut
- Fichiers : `src/styles/signature.css`, `src/motion/trivision.ts` (scène épinglée).
- Preuve (liens « Appeler » et « Lire la matière » jamais entièrement visibles à aucune position de défilement, mouvement actif) :
  - 844 x 390 : 10 sur 19 liens et titres contrôlés.
  - 932 x 430 et 667 x 375 : 4 sur 19.
  - 1280 x 600 : 2 sur 19, sur le premier écran : bouton « Appeler le 081 22 33 26 » à y=497-545, recouvert par le sommaire (dégagé à 1280 x 640).
  - Clavier à 844 x 390 : 9 focus masqués sur 32.
  - À 844 x 390, le « 01 » est coupé, et la pastille « Rendez-vous » recouvre du texte (affiche 07 : « s'exploite »).
- 0 défaut à 1440 x 900, 1366 x 650, 720 x 450, 640 x 512, 390 x 844, 375 x 667 et 320 x 568.
- Correction attendue : sous un seuil de hauteur (par exemple `max-height: 620px`), ne plus épingler : affiches empilées à hauteur de contenu, comme en mouvement réduit (même media query en CSS et en JS). Ou compacter l'affiche (chiffre réduit ou masqué, marges) et masquer la pastille. Vérifier à 667 x 375, 844 x 390, 932 x 430 et 1280 x 600.

### F1-2 · technique · le source publié n'est pas commité
- Preuve : `git status` sur `sites/avocats-svs-portfolio/` montre 16 fichiers modifiés ou supprimés non commités (`Affiche.astro`, `Equipe.astro`, `Base.astro`, `setup.ts`, `vitrine.ts` supprimé, 8 pages, `signature.css`, `tokens.css`, `DESIGN.md`). Le commit 63b2b529 contient `dist/`, `site.ts` et `base.css` seulement.
- Effet : un build depuis HEAD perd les corrections de la passe 1 (nom au premier écran, cibles de 44 px, barre mobile).
- Correction : commiter ces fichiers par chemins explicites (jamais `git add -A` : les variantes awwwards et legacy ont des modifications en cours dans le même arbre), avec `QA-revue*.md`, `REVISION-1.md`, `REVUE-1.md`, `REVUE-3.md`.

### F2-1 · accessibilité · focus hors écran dans le sommaire à 390 px
- Preuve : au Tab à 390 x 844, « 04 Étrangers » (x=360) et « 07 Baux » (x=375) reçoivent le focus hors de la fenêtre ; la bande défilante ne les ramène pas (2 arrêts sur 32).
- Correction : au `focusin` du sommaire, centrer l'entrée dans sa bande (`scrollLeft`), sans déplacer la page.

### F3-1 · pas de téléphone au premier écran des pages intérieures sur bureau
- `/matieres/*`, `/avocats/`, `/honoraires/`, `/mentions/` à 1440 x 900 : « Rendez-vous » seul. Correction : numéro cliquable dans l'en-tête au-dessus de 700 px.

### F3-2 · texte collé à la coupure de couleur à 768 px
- Accueil, affiche 03 à 768 x 900 : « Le droit de la famille concerne le couple, la » finit à quelques pixels du panneau graphite. Correction : marge intérieure droite sur la colonne de texte entre 700 et 1000 px.

### F3-3 · axe modéré
- `landmark-no-duplicate-contentinfo` (`.footer` avec `kyw-footer`) et `region` (`.pastille`, `.appel`).

### F3-4 · typographie
- « BCE et TVA BE0823.480.114 » (`Footer.astro:23`) ; apostrophe droite dans « d'avocats » (`site.ts:9`, visible sur Mentions) ; `/avocats/` à 390 px : « Me / Manon Willems » coupé et une ligne commence par « · Baux ».

## Ce qui est bien (à ne pas casser)
1. Le portrait mobile (320 à 390) : affiches lisibles, sommaire centré sur l'entrée courante, barre « Appeler / Rendez-vous ».
2. Le repli en mouvement réduit et sans JS : tout reste atteignable, même en paysage.
3. Aucune invention : titre de spécialiste limité et sourcé, Me Willems laissée sans matière.
