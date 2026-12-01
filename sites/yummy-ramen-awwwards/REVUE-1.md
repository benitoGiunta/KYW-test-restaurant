# Revue awwwards · Yummy Ramen · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un distributeur de tickets de ramen, noir et jaune d'or, où l'on « appuie » sur la lettre d'un menu (A à E) et où chaque section est un ticket de caisse ; les chiffres de la carte sont mis en scène en très grand (Dela Gothic One + IBM Plex Mono).

Fraîcheur des preuves : `dist/yummy-ramen/awwwards/index.html` (04:12) est postérieur à tout `src/` et `public/` (`find -newer` vide) ; captures de QA-revue1 (04:18) postérieures au dist, donc réutilisées. Mesures complémentaires faites sur mon serveur (port 4781, PID 29608, arrêté en fin de tâche) : 5 pages (dont le vrai `404.html`, que la 404 brute du crawl ne montre pas) x 1440 et 390 px, axe-core complet de `node_modules`, console, requêtes, débordement, contraste par nœud (canvas 1x1 + opacité cumulée, défilement par 450 px), Tab, menu mobile, reduced-motion, 89 plats confrontés à `donnees.json`.

Scores /10
- Design 8 : concept tenu de bout en bout (hero 1440 `d-01-hero.png` : titre plein cadre, photo de ramen réelle, bandeau défilant, CTA jaune ; tickets à bord denté, carte en « addition »), mobile pensé (`m-02-scroll.png` : touches A à E en rail, menu plein écran à grosses touches) ; retrait : grands vides entre sections au bureau (`d-03-scroll.png`, ~250 px noirs puis ~220 px crème) et pages intérieures aérées à droite (`reservation`, `a-propos`).
- Usabilité 8 : téléphone mis en avant partout, `tel:` fonctionnel, menu mobile focus piégé (focus sur « Fermer », Échap referme : `aria-expanded` true puis false), lien d'évitement premier arrêt de Tab sur 6 cas, aucun focus sans contour ; retrait : cibles de liens < 24 px (F2-2).
- Créativité 8 : signature « kenbaiki » (lampes qui s'allument, touche qui s'enfonce, ticket qui sort, transition papier puis bandeau rouge `d-90-transition-b.png`, 404 « ticket non imprimé ») ; retrait : trois stats égales sur « La maison » (F3-3).
- Contenu 7 : 89 plats sur 89 conformes à `donnees.json` (0 écart de nom ou de prix, seule différence « Œuf » / « oeuf » typographique), avis Takeaway cité mot pour mot et sourcé, adresse Namur correcte (pas Dinant), horaires du site avec le désaccord de la carte imprimée signalé ; retrait : deux affirmations non prouvées sur « La maison » (F1-1).
- Technique 9 : build OK, 0 erreur console, 0 requête en échec, 0 requête externe, CLS 0 / 0, LCP mobile 2144 ms (accueil) et 1876 ms (carte) sous CPU x4 + 4G lente (QA), 0 débordement de page (1440 et 390 sur 5 pages), 0 contraste sous le seuil sur 6 cas (mesure par nœud), reduced-motion : 0 texte masqué, poids max ~419 Ko, JSON-LD `Restaurant` avec adresse, géo et horaires sur chaque page, un seul `h1`, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3).

## Findings

### F1 (majeur)
- **F1-1 · T-invente · `src/data/site.ts:65-66` (page « La maison », `a-propos/` 1440, capture `/tmp/claude-0/s/yr-rev1-apropos.png`)** : « à deux pas du centre » et « Au comptoir comme à table, tout tourne autour du bol ». Le dossier ne donne ni comptoir ni cadre de salle (`manques` : photos de salle et façade inconnues) ; « à deux pas du centre » contredit en plus l'accueil et la meta description qui disent « au centre de Namur ». Ce sont des inventions non marquées (règle : tout fait absent du dossier est bloquant tant qu'il n'est pas marqué ou retiré). Correction : « Il occupe le 26 de la Rue de Bruxelles. » (sans « à deux pas du centre ») et « Tout tourne autour du bol : … » (sans « Au comptoir comme à table »).

### F2 (mineur)
- **F2-1 · accessibilité · `src/components/Footer.astro:6` + `packages/kyw-footer`** : axe `landmark-no-duplicate-contentinfo` (moderate, 1 nœud `.pied`) sur les 5 pages, 2 largeurs, absent du QA (axe de shoot.mjs ne le signale pas). Deux `<footer>` de premier niveau. Correction : transformer `.pied` en `<section class="pied" aria-label="Contact">` (le composant `kyw-footer` reste intact, obligatoire).
- **F2-2 · cibles tactiles < 24 px** : liens du pied « La carte », « La maison », « Réserver » (67 x 18, 76 x 18), « Commander en ligne » (151 x 18), « Ouvrir le plan » (134 x 20 à 390 px, 143 x 22 au bureau), « Page Facebook » (133 x 22), « Toute la carte : 19 ramen… » (632 x 22). Concordant avec QA (6 / 5 par page). Correction : `min-block-size: 24px` (ou `padding-block: 0.4rem`) sur `.pied a`, `.lien-plan`, lien Facebook et lien de fin de ticket.
- **F2-3 · `src/pages/reservation.astro:18`** : « conseillée aux heures de pointe » : le dossier (Rankeat) dit seulement « réservation conseillée (à confirmer) » ; « heures de pointe » précise sans preuve (« à confirmer par le restaurant » atténue sans lever). Correction : « La réservation est conseillée (à confirmer par le restaurant). »

### F3 (finition)
- **F3-1 · `src/pages/carte.astro:22`** : à 390 px le numéro se coupe en fin de ligne (« confirmez-les au 081 43 / 50 06. », `yummy-ramen-item/m-01-hero.png`). Correction : espaces insécables (U+00A0) dans « 081 43 50 06 » du texte courant.
- **F3-2 · `src/layouts/Base.astro:29`** : JSON-LD `acceptsReservations: false` alors que la page « Réserver » annonce la réservation par téléphone ; passer à `true` ou retirer le champ.
- **F3-3 · `a-propos/`** : trois statistiques égales (19 / 5 / 2) qui répètent le bandeau défilant du haut de page (« 19 ramen à la carte », « Menus A à E », « Deux services par jour ») : motif « trois cartes égales ». Alléger (une seule ligne) ou remplacer par du contenu propre au lieu.
- **F3-4 · `a-propos/`** : encart visible « À renseigner. Les fondateurs, l'année d'ouverture et l'équipe ne sont pas publics… » : honnête et balisé `data-placeholder`, mais il s'adresse au client dans une page de visiteur ; à rendre plus discret ou à retirer en production.
- **F3-5 · vides** : sections de l'accueil au bureau avec ~250 px de noir sous « Prix relevés sur la carte imprimée 2024 » (`home/d-03-scroll.png`) ; réduire le padding vertical.
- **F3-6 · performance** : LCP mobile accueil 2144 ms (`p.hero__chapeau`, révélé par l'intro) : sous 2,5 s mais marge faible ; ne pas ajouter de délai d'intro.

### Écartés (faux positifs, ne pas corriger)
- QA : `color-contrast` serious sur la « 404 » : c'est la réponse brute de `serve.mjs` ; le vrai `404.html` donne 0 violation (axe) et 0 contraste sous le seuil.
- QA : « pas de robots.txt / sitemap » (WARN) : `sitemap-index.xml` présent ; robots non requis pour une maquette noindex. `skipLinkFirst: false` : Tab n°1 = « Aller au contenu » (mesuré sur 6 cas).
- « Débordement » de 4 éléments à 390 px (touches A à E de l'accueil, onglets de la carte) : rails à défilement horizontal voulus, `scrollWidth` = 390.

## Ce qui est bien (à ne pas casser à la révision)
1. La signature « kenbaiki » : touche A allumée par défaut, ticket qui sort sous la touche, bandeau défilant en repos sur chaque page, transition papier puis rouge ; la page 404 « ticket non imprimé » prolonge le concept.
2. Exactitude des données : 89 plats, prix, adresse de Namur, avis cité à l'identique, désaccord d'horaires exposé (« la carte imprimée indique 12 h à 15 h et 18 h à 22 h »), photos de stock signalées « origine à confirmer », alt fidèles au champ `sujet`.
3. Mobile : menu plein écran à grosses touches (focus piégé, Échap), CTA d'appel toujours à portée, aucun débordement, 0 erreur, 0 requête externe, poids ≤ 419 Ko.

## Bilan chiffré
Build OK · console 0 · requêtes en échec 0 · liens internes et externes (`#ancres`, `/yummy-ramen/awwwards/*`, kyngroup.be, Facebook, OSM, yummyramennamur.be, `tel:`) cohérents avec le dossier · mention + logo KYW unique + `noindex` sur 5 pages sur 5 · faits faux 0 · inventions non marquées 1 (F1-1) · F0 0, F1 1, F2 3, F3 6.
