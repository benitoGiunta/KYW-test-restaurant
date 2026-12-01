# Revue legacy · Chez Rouge · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un site de bistrot sobre, papier blanc, titres noirs très gras, filets et lignes en monospace, un seul rouge (celui du logo), qui met la façade dessinée et l'adresse en premier puis liste la carte comme une addition.

Scores /10 :
- Design 7 : système cohérent et calme (hero « comptoir » adresse/téléphone/réserver + dessin de façade, `d-01-hero.png`), mais bande photo de chaises sans lien avec le dossier et grands blancs, composition peu risquée.
- Usabilité 8 : réserver, téléphone et adresse visibles dès l'écran 1 à 1440 et 390 px, barre fixe mobile « Réserver / téléphone », onglets de carte (les 4 panneaux restent visibles sans JavaScript, mesuré).
- Créativité 5 : fidèle à l'ancien site mais sans idée forte autre que le rouge unique et les rangées ; la photo est un substitut.
- Contenu 7 : faits exacts, carte conforme (14 plats, prix, sans écart), mais une invention de procédure/prix et deux affirmations non sourcées (F1, F2).
- Technique 8 : build OK, 0 erreur console, 0 requête en échec, 0 violation axe (4 pages x 1440 et 390 px), 0 débordement (320, 390, 768, 1024, 1440, 1920), LCP mobile ~1,2 s, CLS 0,001 (accueil), 0,045 (menu), reduced-motion : 0 élément à opacité 0.

## Findings

**F1-1 · T-invente · « Les prix sont en euros, service compris. »**
- Où : `src/pages/menu.astro:22` (`.menu__note`), visible sur `/menu/` (capture `chez-rouge-item/m-03-scroll.png`).
- Preuve : ni `dossier.md` ni `donnees.json` ni `site-actuel/` ne disent que le service est compris ; le dossier ne donne que les prix des plats. Procédure/prix non prouvé = invention (leçons communes).
- Correction : remplacer par « La carte change : elle est donnée ici à titre indicatif. » (supprimer « Les prix sont en euros, service compris. »).

**F2-1 · JSON-LD `Restaurant` sans horaires (4 pages)**
- Où : `src/layouts/Base.astro` (bloc `ld+json`) ; `grep` sur le dist : adresse, téléphone, e-mail, `sameAs` présents, aucun `openingHoursSpecification`.
- Preuve : le prompt § C exige adresse et horaires structurés. Défaut déjà vu sur les autres variantes legacy.
- Correction : ajouter `openingHoursSpecification` mardi à samedi 12:00-14:30 et 18:00-21:30 (restauration), sans horaires du bar (à confirmer).

**F2-2 · « Namur, place du Marché. » à côté de « 7 rue Saint-Jean »**
- Où : `src/pages/index.astro`, paragraphe du hero (`d-01-hero.png`) : « Carte courte, assiettes généreuses, cuisine ouverte sur la salle. Namur, place du Marché. »
- Preuve : le dossier ne donne la place du Marché que par le Vif (salle) alors que toutes les sources donnent l'adresse rue Saint-Jean 7 ; le hero affiche deux localisations différentes sans source ni mention.
- Correction : retirer « place du Marché » du hero (garder « Namur »).

**F2-3 · Phrase non sourcée : « Trois adresses de référence ont déjà goûté à la carte. »**
- Où : `src/pages/presse.astro`, chapeau de la page presse.
- Preuve : le dossier atteste deux articles (Le Vif Weekend, Moustique) et un classement (Gault&Millau H!P of the Year, sans date) ; « ont goûté » affirme des visites que rien ne prouve pour G&M, et « de référence » est un superlatif vide.
- Correction : « Trois publications parlent de Chez Rouge. » (ou « Ce que la presse en dit. »).

**F2-4 · Citation du Moustique posée en h2 géant, sans guillemets**
- Où : `index.astro`, section énoncé (`d-03-scroll.png`) : « Une cuisine sans frontière où seules les saveurs de caractère ont droit de cité. » puis attribution en petit mono.
- Preuve : lue seule, la phrase est un slogan du restaurant ; l'attribution (Éric Boschman, Moustique, 25 septembre 2026) est exacte mais discrète. La ponctuation française demande « » pour une citation.
- Correction : encadrer par « » (espaces insécables) dans le h2 et rapprocher l'attribution du titre (même bloc).

**F2-5 · La photo substitut se lit comme la salle du restaurant**
- Où : bande `data-slot="salle"` de l'accueil (`d-03-scroll.png`, `d-05-scroll.png`, `m-02-scroll.png`) ; seule mention « illustrative » : le crédit en pied de page, loin de la photo.
- Preuve : le texte juste au-dessus parle de « longue banquette en bois et chaises d'écolier » ; l'image montre des chaises métalliques empilées (type Tolix) devant un mur, avec un tuyau visible à droite en bande desktop. Un visiteur y voit la salle. Placeholder bien déclaré dans `RAPPORT.md` et dans l'alt, pas à l'écran.
- Correction : ajouter un `figcaption` visible « Photographie d'ambiance illustrative » sous la bande, et recadrer à gauche pour exclure le tuyau (`object-position`).

**F3-1 · Aucune espace insécable**
- Preuve : 0 U+00A0 / U+202F dans le HTML servi ; « 9 € la pièce », « 23 € », « 12 h 00 à 14 h 30 », « +32 81 13 74 73 » peuvent se couper en fin de ligne (la ligne « 9 € la pièce » est déjà serrée sur `m-03-scroll.png` du menu).
- Correction : U+00A0 avant « € » et dans « 12 h 00 », « 21 h 30 », « 4 étoiles sur 5 ».

**F3-2 · Métadonnées de partage**
- Preuve : audit : `missing og:image`, `missing twitter:card` sur 3 pages ; `rel=canonical` vers le domaine Vercel avec `noindex` (signaux mélangés) ; pas de `sitemap.xml` ni `robots.txt` dans `dist/` (vérifié, ils manquent bien ici). Sans conséquence pour une maquette noindex, mais incohérent avec le reste du dépôt.
- Correction : ajouter `og:image` (façade dessinée), `twitter:card`, retirer le canonical ou assumer `noindex` seul.

**F3-3 · Polices**
- Preuve : Epilogue et IBM Plex Mono servies par Google Fonts (TTF, 4 fichiers, 389 Ko, pas de WOFF2 ni de preload) ; le CLS du menu mobile (0,045, source : `.switcher` / `.lead` / `.menu__note`, mesuré en 2 passes CPU x4 + 4G) frôle le seuil de 0,05 à cause du changement de police.
- Correction : auto-héberger en WOFF2 avec `font-display: optional` ou preload des deux graisses du titre.

**F3-4 · Cibles tactiles et mention du crédit**
- Preuve : mobile, « Kritzolina » 59 x 13 px ; desktop, liens du pied (téléphone 144 x 20, e-mail 162 x 17, Instagram 229 x 17), « Toute la carte du moment » 202 x 18, 404 « Retour à l'accueil » 178 x 22. Le crédit photo (« Photographie d'ambiance… ») se répète aussi sur `/menu/`, `/presse/` et la 404 qui n'affichent aucune photo.
- Correction : `padding-block` de 4 px sur les liens du pied, limiter le crédit à l'accueil.

**F3-5 · « aujourd'hui » selon l'horloge du visiteur**
- Où : `Base.astro` (`new Date().getDay()`), rangée surlignée dans les horaires (`m-04`/`m-05-scroll.png`).
- Preuve : le jour vient du fuseau du navigateur, pas d'Europe/Brussels ; mesuré aujourd'hui (mardi) : « Mardi · aujourd'hui » correct.
- Correction : `Intl.DateTimeFormat('fr-BE', { weekday: 'long', timeZone: 'Europe/Brussels' })`.

**Non retenus (faux positifs ou conformes)**
- `sloplint` : FAIL 26a « pas de :focus-visible » et 34 « pas d'overflow-x: clip » sont faux (`base.css:2` et `:6`, `page.css:17`, `:31` ; outline de 3 px mesuré sur 14 Tab) ; WARN 58 (h1 de 8 mots) : acceptable, c'est l'adresse.
- axe « incomplete color-contrast » (3 sur l'accueil, 2 ailleurs) : boutons rouges au fond en pseudo-élément ; blanc cassé sur #D5392C = 4,7:1, corps du texte #314044 sur #F3F2EF, élevé.
- 404 : contraste 4,36 du QA = fondu (couleur stable #55646a, confirmée par `RAPPORT.md`) ; le `404.html` réel a lang, title, h1.
- « Horaires du bar à confirmer » affiché 4 fois : donnée marquée à confirmer, conforme au dossier (bar tous les jours, horaires inconnus), pas une invention.
- Lien de réservation = `https://www.chezrouge.be` (donnees.json `reservation.url`) : conforme.

## Contrôles passés (PUBLIABLE sauf F1-1)
Build OK (4 pages). 0 erreur console et 0 requête en échec (4 pages x 1440/390). 0 lien mort : liens internes `/`, `/menu/`, `/presse/` présents dans le dist ; externes = URL du dossier (Vif, Moustique, G&M, Instagram `chez.rouge.namur`). 14 plats et leurs prix confrontés à `donnees.json` : 0 écart. Mention « Maquette KYW, certaines données sont illustratives », un seul logo KYW (`kyw-footer__logo` = 1) et `noindex` sur les 4 pages. `lang="fr"`, un h1 par page, ordre des titres correct, landmarks uniques (1 `main`, 1 `header`, 1 `footer`), skip link en premier arrêt de Tab, pas de contenu masqué en reduced-motion. Captures de QA postérieures au dist (02:16) et au dernier `src/` (02:13) : réutilisées ; la page `/presse/` n'a pas de dossier de captures, mesurée par script (axe, débordement, console) et lue dans le HTML, sa mise en page n'a pas été vue en capture (hors planche).

## Ce qui est bien
1. Hero « comptoir » : adresse, téléphone et bouton Réserver dès le premier écran, avec le dessin de façade du client (`d-01-hero.png`), sobre et propre à ce restaurant.
2. Carte lisible en rangées mono avec prix tabulaires, les 14 plats exacts, onglets accessibles qui restent entièrement visibles sans JavaScript.
3. Technique propre : 0 débordement de 320 à 1920 px, LCP mobile ~1,2 s, barre fixe mobile utile, rouge unique et focus visible.

Hypothèses : le dossier fait foi sur « place du Marché » comme source unique (Vif) ; sloplint exécuté avec `--genre modern-minimal` (« restaurant » n'existe pas dans la liste) ; la présentation des 4 panneaux de carte sans JS vient d'une mesure à `javaScriptEnabled: false`.
