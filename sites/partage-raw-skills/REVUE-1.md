# Revue raw-skills · Partage · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 6 · F2 : 8 · F3 : 3)

Idée du site (sans avoir lu DESIGN.md) : le signe mural de la salle (lames qui s'emboîtent) devient la mise en page, faite de blocs ardoise et de demi-lunes, pour un bistro où l'on partage.

Scores /10
- Design : 7. Système de formes et palette cohérents sur 5 pages ; le héros à 1440 px paraît mal emboîté (F2-08).
- Usabilité : 6. Le bar de la carte est fermé sans indicateur et la recherche ignore « boeuf » (F1-02, 03, 04).
- Créativité : 7. Le signe est repris dans les titres, le plan, la 404 et les listes ; pas un gabarit interchangeable.
- Contenu : 6,5. 118 lignes de carte et leurs prix concordent à la lecture avec `donnees.json` ; les jours d'ouverture se contredisent et les heures manquent.
- Technique : 7,5. LCP mobile 0,9 à 1,7 s (CPU x4, 2 passes), CLS 0, 0 erreur console, 0 débordement de page à 360, 390 et 1440 px ; contraste en échec sur 2 pages.

Méthode : QA-revue1 et ses 3 planches, plus des mesures ciblées sur les 5 pages (accueil, carte, maison, infos, vrai `404.html`). La ligne « 404 » de QA-revue1 (violation `color-contrast`) vient de la 404 racine de `serve.mjs`, pas de celle du site, qui a 0 violation. Le WARN « pas de sitemap » est faux (`sitemap-index.xml` présent dans `dist/`).

## Findings

### F1

**F1-01 · Fait faux : le mardi midi est annoncé ouvert.** `src/pages/infos.astro:28` (« Midi et soir, du mardi au samedi ») et `src/pages/carte.astro:114` (« Réservation en ligne, midi et soir, du mardi au samedi »). Le tableau juste dessous, le pied de page et `donnees.json` disent « mardi midi fermé ».
Correction : « Du mardi soir au samedi » (formule déjà juste sur l'accueil, `index.astro:101`).

**F1-02 · La recherche de la carte échoue sans ligature.** « boeuf » et « oeuf » donnent « Rien à ce nom sur la carte. », alors que « bœuf » donne 1 ligne (mesuré à 390 et 1440 px). `src/scripts/mouvement.js:56` : la normalisation NFD ne décompose pas œ. Les noms de familles ne sont pas non plus indexés : « gin » rend 3 lignes alors que la famille Gins compte 6 choix.
Correction : ajouter `.replace(/œ/g,'oe').replace(/æ/g,'ae')` à `norme` (saisie et index), et indexer le titre de la famille avec ses lignes.

**F1-03 · Les 14 familles du bar ne se voient pas comme cliquables.** Des `<details>` fermés dont le marqueur est supprimé sans remplacement (`src/styles/global.css:185-186`). À l'écran, ce sont des barres noires avec « 7 choix », sans un seul prix (planche carte, d-05/d-06 et m-05). Un visiteur peut croire que les vins ne sont pas publiés.
Correction : un indicateur +/− (ou chevron) visible dans chaque `summary`, qui change à l'ouverture.

**F1-04 · La navigation de la carte mène à une famille fermée.** Clic sur « Gins » : la cible `details#gins` reste `open=false` à 360, 390 et 1440 px. Sur mobile, son titre arrive en partie sous la barre collante (haut à 140 px, bas de la barre à 152 px).
Correction : ouvrir le `details` visé (au clic et à l'arrivée par ancre) et poser un `scroll-margin-top` d'au moins 160 px sous 760 px.

**F1-05 · Texte d'agence dans la voix du restaurant.** `src/pages/maison.astro:46` : « C'est ce site tout entier, et c'est l'idée de la maison. » La première moitié parle de la maquette au client final, la seconde prête au restaurant une intention absente du dossier.
Correction : supprimer la phrase (la description des lames, vérifiée sur la photo, suffit).

**F1-06 · Contraste insuffisant (axe `color-contrast`, serious).** Sur-titres `.meta` en #8a4a2b sur #dccdb9, soit 4,35:1 pour du texte de 15 px : « Depuis l'ouverture » (maison) et « Accès » (infos), aux 3 largeurs. `global.css:81`.
Correction : sur les fonds `.lin`, passer le sur-titre à #7a3f24 (environ 5,3:1).

### F2

**F2-07 · La preuve disparaît sur mobile.** « 4,7/5 sur 50 avis Google · référencé au Guide Michelin » est en `display: none` à 360 et 390 px (`.scene__note` et sa lame). Correction : la garder en une ligne sous l'accroche.

**F2-08 · Héros bureau mal emboîté.** À 1440 px, le `h1` déborde de sa boîte (877 px pour 848) : le « E » touche presque le bord droit du bloc ardoise, contre un large retrait à gauche. La lame beige de la note ressemble à une pièce cassée et la lame d'accroche est à moitié vide. `global.css:92` et `:346`. Correction : réduire le corps du `h1` (environ 8,6vw) et resserrer la pile des 4 lames.

**F2-09 · En-têtes collants lourds sur mobile.** 97 px d'en-tête, plus 55 px de barre sur la carte : 152 px sur 844 (18 %), et plus de 20 % à 360 × 740. À 360 px, « Infos » dépasse la zone utile (bord droit 346 px pour 340). Correction : une seule rangée ou un en-tête qui se réduit au défilement ; réduire l'interlettrage de la nav à 360 px.

**F2-10 · Barre de familles coupée sur bureau.** La liste fait 4213 px pour 1440 px : 11 des 19 entrées sont hors écran, sans fondu ni flèche (le masque n'existe que sous 760 px, `global.css:163`). Correction : limiter la barre à 5 ou 6 entrées (les familles de cuisine et « Le bar »), ou permettre le retour à la ligne.

**F2-11 · Aucune heure de service.** Le tableau d'`infos/` écrit « Service » dans chaque case (`infos.astro:10`), alors que le dossier relève justement l'absence d'horaires comme le défaut du site actuel. Correction : afficher 12:00-14:00 et 19:00-21:00, marqués « à confirmer » (`donnees.horaires`), et remplacer « Service » par « Ouvert » à défaut.

**F2-12 · JSON-LD incomplet ou inexact.** `src/layouts/Base.astro:31` : `url` vaut la racine de l'agence (`https://kyw-test-restaurant.vercel.app/`), pas le site. Pas de `openingHoursSpecification`. `:35` : `aggregateRating` code en dur 4,7, une note non datée reprise d'un agrégateur (Rankeat, août 2025). Correction : URL du site, jours d'ouverture, et retrait de `aggregateRating`. Dater la note affichée (« relevé en août 2025 »).

**F2-13 · Photos répétées et légendes de remplissage sur la carte.** La photo des verres figure deux fois sur la même page (bande lunch et colonne du bar), les tartines reviennent de l'accueil. Les légendes « En cuisine » et « Assiettes à partager » n'apprennent rien. Correction : une seule occurrence de chaque photo par page, et des légendes utiles ou aucune.

**F2-14 · Plan d'accès non sourcé et non signalé.** Les positions relatives des deux parkings, de la place et de la rue sont dessinées alors que le dossier ne donne que des temps de marche. « Schématique » n'apparaît que dans l'`aria-label`, rien de visible. Correction : vérifier les positions sur une carte réelle, ou ajouter « Schéma non à l'échelle, illustratif » sous le dessin.

### F3

**F3-15 · « Trois dates, une adresse »** (`maison.astro:57`) : deux des trois dates sont des parutions de presse, déjà couvertes par « Ils en ont parlé ». « Venez goûter, à plusieurs » (`:102`) est une tournure bancale : « Venez à plusieurs ».

**F3-16 · Typographie.** Apostrophes droites et courbes mélangées dans le texte visible (« d'Attablez-vous », « s'emboîtent » face à « L’expérience »). « Pomme cox's » au lieu de « Pomme Cox's ».

**F3-17 · Répétitions.** Le bloc lunch de l'accueil dit deux fois « pour toute la table » et deux fois « entrée, plat, dessert ». La ligne de fermeture est répétée entre l'introduction d'`infos/` et le pied de page.

## Ce qui est bien (à ne pas casser)
1. La carte en HTML : noms et prix conformes à la lecture, fautes du client corrigées (Tripel, Méditerranée), filtre masqué sans JS.
2. Le signe aux lames tiré de la salle, décliné en titres, listes, plan et 404, avec un contenu entièrement visible sans JS et en mouvement réduit.
3. Les vraies photos bien recadrées et des performances solides (LCP mobile sous 1,7 s, CLS 0), liens Zenchef, téléphone, réseaux et presse repris du dossier.
