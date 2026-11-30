# Revue awwwards · Loco · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un mur de carreaux colorés aux lettres L-O-C-O (les aplats de la marque) qui se retournent et s'échangent, une couleur par palier de prix (rose, vert, jaune), ton « la folie se mange ».

Build OK (QA-build, exit 0, 5 pages). Pages relues : accueil, carte, histoire, commander (`/reservation/`), `404.html` réel. Mesures faites sur un serveur propre (port 4871, PID 7724, arrêté par `kill`), axe-core de `node_modules` sur 5 pages x 1440 et 390 px, console, requêtes, débordement, balises, liens, tailles de police, contraste par nœud texte (canvas 1x1), LCP/CLS sous CPU x4 + 4G lente en 2 passes, reduced-motion, menu mobile. Planches du QA lues (accueil, carte ; la « 404 » du QA est la réponse brute de `serve.mjs`, jugée sur `404.html` directement).

## Scores /10
- Design : 9. Quatre aplats (rose, vert, jaune, noir) tenus de bout en bout, `Loco` en Clash Display, mosaïque du héros et pied « LOCO » colorés (planche accueil `d-01-hero`, `d-07-scroll`, `rl1aw-hist-1440`) ; la 404 réutilise le mur avec un trou en pointillés.
- Usabilité : 8. Téléphone et horaires partout, carte lisible en tableau de prix par palier, menu mobile correct (Menu, 3 liens de 34 px, Échap rend le focus au bouton) ; une CTA e-mail trompeuse (F1) et un scroller non focusable (F2).
- Créativité : 9. Le concept « carreau qui se retourne » sert le contenu (15 carreaux = 15 recettes, palier = couleur) et la 404 le prolonge (« Il manque un carreau. »).
- Contenu : 8. 15 plats, descriptions et 3 paliers de prix identiques à `donnees.json` (comparaison ligne à ligne, 1 seul écart de forme : « carotte/chou blanc » devenu « carotte et chou blanc »), aucune soupe, aucun avis, aucune métrique inventés ; deux glissements d'interprétation (F1, F2).
- Technique : 9. 0 erreur console, 0 requête en échec, 0 débordement (scrollWidth 1440 et 390 sur 5 pages), 0 `opacity: 0` résiduel en reduced-motion, LCP mobile bridé 860 ms (accueil), 904 ms (carte), 2076 ms (histoire), CLS 0 à 0,003, `lang="fr"`, un seul `h1`, JSON-LD `Restaurant` avec adresse et horaires sur chaque page, canonical, OG, robots.txt et sitemap présents.

## Findings
**F0 : aucun.**

**F1-1 · T-invente (procédure) · `src/pages/reservation.astro:13`** : la page « Commander son lunch » propose en second bouton « Ouvrir mon e-mail » (`mailto:info@loco-lunch.be`) à côté de « Appeler le 081/24.10.21 ». Le dossier (`dossier.md`, § Pratique et matière 8) ne connaît qu'une réservation de lunch par téléphone avant 11 h ; l'e-mail est réservé au business lunch (commande la veille avant 14 h). Preuve : texte `rl1aw-txt-reservation` et `dist/.../reservation/index.html` (`<a class="btn" href="mailto:…">Ouvrir mon e-mail`). Un client qui écrit pour son lunch du jour ne sera pas servi. Correction : supprimer ce bouton de l'en-tête de la page (garder « Appeler ») ; garder le lien e-mail dans le bloc « Business lunch », où il est exact.

**F2-1 · Accessibilité · `src/pages/histoire.astro:33` (`.bande`)** : axe `scrollable-region-focusable` (serious, 1 nœud) à 390 px uniquement : la bande de trois photos défile horizontalement sans être atteignable au clavier. Correction : `tabindex="0"` et `aria-label="Photos de la cuisine"` sur `.bande` (le `aria-label` est déjà sur la `section`, le reporter sur le scroller), ou supprimer le défilement.

**F2-2 · T-invente (implicite) · `histoire.astro` (h1 « Trois amis, un peu fous. » + photo `equipe`, alt « Trois personnes au travail dans la cuisine », légende « La cuisine au travail »)** : le titre sur les « trois amis » est posé à côté d'une photo de trois personnes en cuisine, ce qui les désigne comme les fondateurs. Le dossier dit explicitement que les visages ne sont pas liés aux prénoms et n'établit pas que ces trois personnes soient les trois amis (`dossier.md` § Photos). Preuve : `rl1aw-c1.png` (colonne gauche). Correction : légende et alt neutres (« Une équipe en cuisine ») et ne pas placer la photo en face de la phrase « trois amis », ou retitrer le bloc.

**F3-1 · Cible tactile · `/reservation/`** : « Voir sur le plan » (117 x 22 px desktop, 105 x 20 mobile) et « info@loco-lunch.be » (158 x 22, 142 x 20) sont plus bas que 24 px et sont sur leur propre ligne (pas d'exception « lien en ligne de texte »). Correction : `padding-block: .4rem` sur `.lien` de la page (le pied de page l'a déjà reçu).

**F3-2 · Hiérarchie · `404.html`** : axe `heading-order` (moderate), un `h3` suit le `h1` dans le pied (`div:nth-child(1) > h3`). Correction : `h2` ou `p` stylé pour ces libellés du pied.

**F3-3 · Survol** : le logo « Loco » n'a aucun changement au survol (`noHoverChange` du report, `h-06`, déjà noté par le constructeur). Correction : soulignement ou rotation d'un carreau, comme les autres liens.

**F3-4 · Typographie · textes** : (a) « Rue » en capitale en milieu de phrase (« à retirer au comptoir, Rue de Bruxelles 80 à Namur », « Venez goûter, Rue de Bruxelles 80. ») : en français courant « rue de Bruxelles 80 » ; (b) six libellés à 12 px par page (étiquettes en capitales du pied, crédit « Photos : Loco ») : monter à 13 ou 14 px.

**F3-5 · Mur de l'accueil** : 15 carreaux de 273 px ne portent que le nom du plat, sans lien vers `/carte/` ni description ; 825 px de hauteur pour 15 mots (`rl1aw-mur-1440.png`). Choix assumé de la variante, mais chaque carreau pourrait lier vers son entrée de la carte (`#p1`…`#p3` existent) pour que le mur serve aussi la navigation.

**F3-6 · Pastilles de l'histoire** : « Local… », « Fait maison… », « Convivial », « Original », « Un peu fou » sont des boîtes à bordure qui ressemblent à des boutons sans être interactives (`rl1aw-c1.png`). Correction : liste simple ou pastilles sans bordure d'action.

**Écartés (faux positifs ou non reproduits)**
- QA : LCP mobile accueil 7716 ms. Non reproduit : 860 et 844 ms en deux passes bridées (élément `tuile-l`, avif), CLS 0 ; la valeur du shoot est un artefact (le RAPPORT l'indique aussi).
- QA : « 8 cibles < 24 px » sur l'accueil (« Caesar 340x22 », « Campagnard 121x4 ») : les carreaux sont des `<li>` en cours de reveal ; au repos 273 x 273 (desktop) et 117 x 117 (mobile), aucune cible < 24 px sur l'accueil.
- Audit : `<h3>` dupliqué « T'chin T'chin » : un seul `h3` dans le HTML et dans le DOM rendu (H3DUP vide) ; vrai nom de plat.
- QA : « pas de robots.txt ni de sitemap » : présents (`robots.txt` en `noindex` complet, `sitemap-index.xml`). `noindex, nofollow` sur les 5 pages : conforme au prompt de la variante.
- QA : 404 avec contraste serious : réponse brute du serveur de test ; `404.html` réel ne signale aucun contraste (contraste mesuré par nœud : 0 texte sous 4,5:1, sur les 4 pages x 2 largeurs).

## Contrôles passés (sans finding)
Faits : nom, adresse, téléphone `081/24.10.21` (lien `tel:+3281241021`), e-mail, horaires lundi-vendredi 11 h à 14 h, Facebook `/loconamur`, Instagram `/loco_lunch`, 15 plats et 3 paliers de prix. Histoire (Antoine et Clément, Ursule et Petula, anti-Covid, tomate l'été / chou blanc l'hiver) toute issue du dossier. Mention « Maquette KYW, certaines données sont illustratives. » et un seul logo KYW sur chaque page, `noindex` sur chaque page. Liens : 9 URL internes en 200, ancres `#p1` à `#p3` présentes, 0 lien `base` cassé. Reduced-motion : 0 élément à `opacity: 0`, aucun `transform` inline, `scrollWidth` 1440. Contraste : 0 nœud texte sous le seuil. Pas de tutoiement, pas de tiret cadratin, pas de filler.

## Ce qui est bien (à ne pas casser à la révision)
1. L'identité des carreaux colorés, du héros jusqu'au pied « LOCO » et à la 404 (« Il manque un carreau. »), avec un seul jeu de quatre couleurs tenu sur toutes les pages.
2. La carte : trois paliers de prix en en-tête de section (rose, vert, jaune), plats en lignes de tableau, identique aux données (`d-02` à `d-05` de la carte, `m-01` à `m-04` mobile).
3. Le mobile à 390 px : composition réellement repensée (boutons pleine largeur, mosaïque 2 x 2, mur en 3 colonnes de 117 px, menu « Menu » fonctionnel) sans débordement ni CLS.

## Décompte
F0 : 0 · F1 : 1 · F2 : 2 · F3 : 6. Publiable après correction de F1-1, F2-1 et F2-2 ; aucun défaut bloquant côté technique.
