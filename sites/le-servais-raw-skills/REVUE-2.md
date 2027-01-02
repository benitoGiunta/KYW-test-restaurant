# Revue raw-skills · Le Servais · passe 2

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 1 · F2 : 3 · F3 : 8)

Lecture en une ligne de l'idée du site : le lieu raconté par ses assiettes rondes à double filet turquoise (badge, photos, cadran, 404), sur crème et sol moucheté, avec la typographie condensée de l'enseigne.

## Scores /10
- Design : 7. L'enseigne tient dans son assiette de 360 à 1920 px et la photo d'ouverture va d'un bord à l'autre.
- Usabilité : 6. La carte s'ouvre à la demande, mais sous 1024 px le titre de la rubrique visée arrive caché sous l'index.
- Créativité : 7. Assiette, cadran 24 h et 404 « Rien dans cette assiette » restent propres au lieu.
- Contenu : 8. Les trois affirmations fausses de la passe 1 sont corrigées ; reste un écart entre deux pages sur la façon de réserver.
- Technique : 8. 0 erreur console, 30 liens internes sans erreur, 0 débordement, axe 0 violation sur 5 pages à 390 et 1440, CLS mobile 0,023 au plus, LCP mobile 1172 ms au plus (QA).

## Méthode
QA-revue2.md et ses planches (captures postérieures au build, aucun `src` plus récent que `dist/`). Passages ciblés : 5 pages (dont `404.html`) à 360, 390, 768, 1024, 1280, 1440 et 1920 px ; parcours des 21 liens de l'index à 390 et 1440 ; ouverture par ancre ; reduced-motion sur 4 pages. Liens externes non testés. Planches de preuve : `.shots-le-servais-raw-skills-revue2/relecteur/`.

## Corrections de REVISION-1

| Finding | État | Preuve |
|---|---|---|
| F0-1 bolo du mardi | tenu | « menu enfants » absent des 5 pages ; mention sur le Spaghetti bolognaise (17,50 €), Spaghet' bolo à 12,50 € sans mention |
| F1-1 enseigne hors badge | tenu | 2 lignes dans l'anneau à 360, 768, 1024, 1440, 1920 (`p-hero.png`) |
| F1-2 photo « Pain perdu » | tenu | vignette « Petit-déjeuner du week-end » |
| F1-3 pain perdu week-end | tenu | plus de restriction sur le pain perdu |
| F1-4 croquettes | tenu | « Les croquettes à la Houppe se font avec la bière namuroise » |
| F1-5 Brasserie fermée | tenu en partie | Brasserie ouverte au chargement, 21 liens et ancres ouvrent leur rubrique ; le titre reste caché sous 1024 px (F1-1 ci-dessous) |
| F1-6 carrousel au clavier | tenu | vignettes empilées, axe 0 à 390 |
| F2-1 chapeau horaires | tenu | horaires cuisine et petit-déjeuner séparés |
| F2-2 répétition du badge | tenu | « Namur · Depuis 2025 » |
| F2-3 composition du hero | tenu | photo pleine largeur, actions sur fond crème |
| F2-4 surtitres | tenu | retirés ; « Place Maurice Servais » (ancien F3-1) retiré aussi |
| F2-5 formules mobiles | tenu | bloc de 483 px, textes à 17 px au moins |
| F2-6 redites | tenu, effet de bord | bande supprimée ; la nouvelle phrase du bandeau crée F2-3 |

## Findings
Fichiers relatifs à `sites/le-servais-raw-skills/src/`.

### F1
- **F1-1 Sous 1024 px, le titre de la rubrique visée arrive caché sous l'index collant.** `styles/global.css:189` (`scroll-margin-top: 6rem`) et `:207`.
  Preuve : à 360, 390, 767 et 768 px, après clic sur « Brasserie » ou « Desserts », le `h3` occupe y 121 à 145 et l'index y 102 à 160 ; `elementFromPoint` sur le titre renvoie l'index. Même position `top=99` pour les autres liens testés à 390 et pour `carte/#desserts` (`p-carte.png`, première vue : la liste des desserts commence sans titre).
  Attendu : sous 64rem, `.rubrique { scroll-margin-top }` égal à la hauteur cumulée de l'en-tête et de l'index (environ 10,5rem sous 48rem, 8,5rem de 48 à 64rem avec le correctif F2-1).

### F2
- **F2-1 De 768 à 1023 px, la carte défile dans un vide de 35 px entre l'en-tête et l'index.** `styles/global.css:207` (`top: 6.4rem`, réglé pour l'en-tête à deux rangs).
  Preuve : en-tête 0 à 67, index 102 à 160 ; « Salade chèvre chaud 19,50 € » lisible entre les deux (`p-bleed.png`, haut).
  Attendu : `top: 6.4rem` sous 48rem seulement, hauteur réelle de l'en-tête (67 px) de 48 à 64rem.
- **F2-2 Sur portable, la fin de l'index de la carte est hors écran.** `styles/global.css:182`.
  Preuve : index collant de 807 px (y 88 à 895) sans défilement propre ; 4 liens hors écran à 1366x768 (Thés, Gin, Vodka, Digestifs), 6 à 1280x720, tant qu'on n'a pas atteint la fin de la carte.
  Attendu : `max-height: calc(100vh - 6rem); overflow-y: auto` sur l'index à partir de 64rem.
- **F2-3 Deux pages disent deux choses sur la réservation.** `pages/index.astro:85` « La réservation se fait en ligne. » contre `pages/infos.astro:55` « Un coup de fil ou une réservation en ligne ».
  Preuve : le dossier ne documente que le module book.leservais.be et le numéro de téléphone, sans procédure exclusive.
  Attendu : « Réservez en ligne ou appelez le 081 73 65 52 », ou une phrase sans procédure.

### F3
- **F3-1** Index mobile : le fondu de droite (`mask-image`, `styles/global.css:207`) rend aussi son fond transparent ; un « + » de rubrique et des prix apparaissent par-dessus « Enfants » ou « Shakers » (`p-bleed.png`, `p-carte.png`).
- **F3-2** Accueil à 1440 : l'adresse et les actions sont décalées de l'axe du badge (environ 20 et 65 px), et à 1024 la pastille d'adresse est plus large que le badge (`p-hero.png`).
- **F3-3** (ancien F3-2, hors révision) Apostrophes mêlées (droites partout, quelques typographiques sur carte et infos) ; « Rue » avec majuscule dans la description d'infos et le pied.
- **F3-4** (ancien F3-3) En-tête mobile de 100 px, plus 58 px d'index sur la carte.
- **F3-5** (ancien F3-4) Plan d'infos schématique sans mention « plan schématique ».
- **F3-6** (ancien F3-5) Pastilles de producteurs dessinées comme des boutons mais non cliquables.
- **F3-7** (ancien F3-6) Petites cibles (8 signalées par le QA sur l'accueil) ; texte en arc « Assiette vide » minuscule sur la 404.
- **F3-8** (ancien F3-7) Le cadran d'infos ne montre pas la cuisine jusqu'à minuit le vendredi et le samedi.

Faux positifs du QA : la violation `color-contrast` de la « 404 » vient de la page servie pour une adresse inconnue à la racine, pas de `le-servais/raw-skills/404.html` (axe 0) ; robots.txt et sitemap sont hors champ sous une base.

Hors site (non compté) : `data/restaurants/le-servais/donnees.json` porte toujours « (menu enfants) » sur le Bolo du mardi, à corriger à la source.

## Ce qui est bien (à ne pas casser)
1. L'assiette à double filet tenue du hero à la 404, avec un badge qui se redimensionne proprement à toutes les largeurs.
2. La carte complète et lisible, rubriques repliables ouvertes par lien et par ancre.
3. Le socle : mention et logo KYW, `noindex`, `lang="fr-BE"`, JSON-LD et titres uniques sur les 5 pages, rien de masqué en reduced-motion.
