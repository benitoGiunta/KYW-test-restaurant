# Revue raw-skills · Le Servais · passe 1

Verdict : **BLOQUANT** (F0 : 1 · F1 : 6 · F2 : 6 · F3 : 7)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le lieu raconté par des assiettes rondes à double filet turquoise (badge, photos, horloge, 404), sur fond crème et sol moucheté, avec la typographie condensée de l'enseigne.

## Scores /10
- Design : 6. Système rond et filets cohérent, mais l'enseigne du hero sort de ses anneaux à toutes les largeurs de bureau testées et se casse en quatre lignes à 768 et 1024.
- Usabilité : 5. La rubrique Brasserie est fermée et le lien « Brasserie » ne l'ouvre pas ; un carrousel mobile est inaccessible au clavier.
- Créativité : 7. Assiette, horloge des horaires et 404 « Rien dans cette assiette » sont propres au lieu.
- Contenu : 5. 217 noms présents avec un premier prix concordant, mais l'offre du mardi est fausse et deux autres affirmations le sont aussi.
- Technique : 7. 0 erreur console, 0 lien interne mort, 0 débordement de page, CLS 0, LCP mobile 1140 ms ; une violation axe sérieuse sur la carte mobile.

## Méthode et limites
QA-revue1.md et planches (accueil, carte), plus un passage ciblé sur 5 pages (dont `404.html`) à 1440, 1024, 768, 390 et 360 px avec axe, console, débordement et liens. Liens externes non testés. Confrontation à `donnees.json` et aux PDF des menus (`data/restaurants/le-servais/site-actuel/`). Fichiers sources relatifs à `sites/le-servais-raw-skills/src/`.

## Findings

### F0
- **F0-1 T-faux : le « Bolo du mardi » est présenté comme une offre du menu enfants.** `pages/index.astro:78` (« au menu enfants, la bolo à 12 € »), `pages/carte.astro:36` (« Au menu enfants, tous les mardis. »), et la ligne « Spaghet' bolo » de la rubrique Enfants (12,50 € avec « Tous les mardis, la bolo à 12 € »).
  Preuve : PDF cuisine `052157_06da…pdf`, page 2. L'encadré « MARDI SPAGHETTI, tous les mardis, la bolo à 12 € » est dans la colonne Pasta adultes, sous le Spaghetti bolognaise à 17,50 €. Les quatre plats enfants sont à 12,50 €. La photo du site (assiette adulte, Duvel en main) le confirme visuellement.
  L'erreur vient de `data/restaurants/le-servais/donnees.json` (`menus` : « (menu enfants) » ; description du Spaghet' bolo) : à corriger aussi en amont.
  Attendu : « Mardi spaghetti : tous les mardis, la bolo à 12 € », sans « menu enfants » ; retirer cette description du Spaghet' bolo et la porter sur le Spaghetti bolognaise.

### F1
- **F1-1 L'enseigne du hero sort de son badge.** À 1440, 1366 et 1920 px, le « L » et le « S » de LE SERVAIS traversent les deux filets. À 1024x768 et 768x1024, le titre se coupe en « BAR- / BRASSERIE / LE / SERVAIS » et SERVAIS recouvre le bas des anneaux. À 390 et 360 px c'est correct. `styles/global.css:109`, `pages/index.astro:26`.
  Preuve : `.shots-le-servais-raw-skills-revue1/home/d-01-hero.png`, captures ciblées à 768, 1024, 1366 et 1920.
  Attendu : corps calculé sur la largeur du badge (`cqi`), chaque ligne insécable, largeur maximale d'environ 80 % du filet intérieur.
- **F1-2 La photo de « Pain perdu » montre un café, un jus d'orange et une viennoiserie.** `pages/carte.astro:39-40`. Preuve : carte `d-02-scroll.png` ; l'alt le dit lui-même.
  Attendu : renommer la vignette « Petit-déjeuner du week-end » ou retirer la photo du pain perdu.
- **F1-3 T-faux : « Le samedi et le dimanche matin » pour le pain perdu.** `pages/carte.astro:40`. Le PDF le propose aussi en dessert (« Pain "croissant" perdu », 12 €, page Brasserie, 11 h 30 à 22 h).
  Attendu : supprimer la restriction, ou écrire « au petit-déjeuner le week-end et en dessert ».
- **F1-4 T-faux : « Les croquettes se font à la Houppe ».** `pages/lieu.astro:34`. La carte a aussi des croquettes de fromage et de crevettes sans Houppe.
  Attendu : « Les croquettes à la Houppe se font avec la bière namuroise » (ou équivalent limité à ce plat).
- **F1-5 La rubrique Brasserie (boulets, plats) est fermée, et son lien ne l'ouvre pas.** `pages/carte.astro:67` (`open` limité à Petit-déjeuner et Sharing food). Un clic sur « Brasserie » dans la navigation, ou l'URL `carte/#desserts`, mène à un accordéon fermé (`open: false` mesuré à 1440 et 390). Après le clic à 1440, la navigation latérale marque « Shakers ».
  Attendu : ouvrir la rubrique ciblée au clic et au `hashchange` (et au chargement), ouvrir Brasserie par défaut, vérifier ensuite le repère actif.
- **F1-6 axe sérieux `scrollable-region-focusable` sur `.selection`** à 390 et 360 px (909 px de contenu pour 390, `tabindex` absent, aucun élément focalisable) : au clavier, deux des « trois raisons » sont inatteignables. `styles/global.css:171`, `pages/carte.astro:33`.
  Attendu : empiler les trois vignettes sur mobile, ou `tabindex="0" role="region" aria-labelledby="titre-selection"` avec indicateur de focus.

### F2
- **F2-1 Chapeau contradictoire** : « La cuisine tourne sans pause dès 11 h 30 : […] et petit-déjeuner le week-end », alors que le petit-déjeuner est servi de 9 h 30 à 11 h 30. `pages/index.astro:41`. Attendu : séparer les deux horaires.
- **F2-2 « Bar · Brasserie · Namur » répété par « BAR-BRASSERIE » juste dessous** dans le même badge. `pages/index.astro:25-26`. Attendu : garder l'arc pour une autre information (« Namur · depuis 2025 ») ou retirer le surtitre du `h1`.
- **F2-3 Composition du hero** : la photo s'arrête aux deux tiers, le reste est un motif moucheté (large bande vide à 1920) ; les points passent sous « Voir la carte » et gênent la lecture. Preuve : `d-01-hero.png`, capture à 1920. Attendu : photo plus large en grand écran, fond uni derrière les actions.
- **F2-4 Surtitres au-dessus de presque chaque titre** (« Dans l'assiette », « Une journée au Servais », « Place Maurice Servais », « Ce qu'on met sur la table », « Groupes et privatisation », « Réserver et nous joindre »), plus un arc de texte sans assiette au-dessus des `h1` intérieurs, qui ressemble à un ornement détaché (carte, lieu, infos). Attendu : en retirer la plupart.
- **F2-5 Lieu mobile : quatre cercles de formules de la largeur de l'écran, empilés**, pour quelques mots chacun (environ 1 400 px, page de 5 195 px). Le texte des cercles est à 15,2 px pour un corps à 19 px. Attendu : liste compacte ou grille 2x2 ; corps d'au moins 16 px.
- **F2-6 Redites et bande orpheline** : la phrase d'horaires figure deux fois sur l'accueil (bandeau final et pied) et sur infos (WARN d'audit.mjs) ; sur infos, un « Réserver une table » isolé entre deux doubles filets double le « Réserver en ligne » situé juste au-dessus. Attendu : reformuler le bandeau, supprimer la bande sur infos.

### F3
- **F3-1** Surtitre « Place Maurice Servais » sur l'accueil alors que l'adresse est rue des Fossés Fleuris ; le dossier n'établit pas que la terrasse donne sur cette place (seul le titre de L'Avenir la cite). `pages/index.astro:75`.
- **F3-2** Apostrophes mêlées (« jusqu'à » droite, « jusqu’à » typographique) et « Rue » avec majuscule au milieu de la phrase (pied, description d'infos).
- **F3-3** En-tête mobile de 100 px sur deux rangs, plus 58 px de navigation sur la carte : 19 % d'un écran de 844 px.
- **F3-4** Plan d'infos schématique (angle de la rue, direction du téléphérique) sans preuve ni mention « plan schématique ».
- **F3-5** Pastilles de producteurs du lieu dessinées comme des boutons mais non cliquables.
- **F3-6** Liens de presse hauts de 19 px (lieu), liens de pied de 23 px ; texte en arc de la 404 minuscule à 1440.
- **F3-7** L'horloge d'infos ne montre pas la prolongation de la cuisine à minuit le vendredi et le samedi.

Faux positifs du QA : le lien d'évitement est bien le premier arrêt Tab (« Aller au contenu ») ; robots.txt et sitemap sont hors champ sous une base.

## Ce qui est bien (à ne pas casser)
1. Le motif assiette à double filet, tiré de la vraie vaisselle, tenu du hero à la 404.
2. La carte complète et lisible : 217 plats et boissons, noms et prix alignés, horaires par rubrique.
3. Le socle : mention et logo KYW à 17 px, `noindex`, un seul `h1`, JSON-LD `Restaurant` avec horaires, axe sans violation hors carte mobile, rien de masqué en reduced-motion sur l'accueil.
