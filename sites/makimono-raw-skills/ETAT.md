# ETAT · makimono-raw-skills · fin de phase 3 (01/01/2027)

## Fait en phase 1
- DIRECTION.md, DESIGN.md (jetons, palette, 5 composants R1, table photo, R1-R22, outils), PLAN-SECTIONS.md.
- Contenu depuis donnees.json (`src/data.js`, `src/data/carte.json`, 73 lignes, tous les prix), 4 pages + 404 de marque, pied du restaurant + `@kyw/footer`.
- Livraison R19 : favicon, apple-touch-icon, og 1200×630 par page, canonical, JSON-LD Restaurant, noindex, polices 40,5 Ko préchargées ; `verifier-livraison.mjs`.

## Fait en phase 2
- **Mouvement R10** (Emil Kowalski : skills téléchargées @ 3ee2f06 dans `~/.claude/skills/`, timeline dans DESIGN.md § Mouvement) :
  - entrée de la scène d'accueil (photo de la Coupe qui s'ouvre du cœur, anneau saumon qui se referme via `@property --tour`, textes en écarts décroissants) ;
  - révélation au défilement liée à l'objet : chaque Coupe (photo + anneau) et chaque Bande de nori (le nori enroule le titre), IntersectionObserver une seule fois, classe `html.mvt` posée dans le head seulement sans reduced-motion ;
  - interaction signature : le Compteur de pièces s'égrène (à la vue, puis au survol d'un plat ; délais en racine carrée) ; bonus : survol d'une couche des Anneaux qui allume l'anneau correspondant ;
  - transition de page inter-documents (`@view-transition`), élément partagé = h1 (`view-transition-name: titre`) + logo ; groupe 560 ms, ancien titre sorti à 200 ms, nouveau entré à 220 ms (aucune superposition, vérifié sur une image à 280 et 330 ms) ;
  - survols : 98 liens mesurés (5 pages, hors pied KYW), 0 sous 2 propriétés (la pilule devient bande de nori : rayon + relief/fond, flèche décalée ; liens texte : couleur + décalage + soulignement) ; pression scale 0,97 ; `<details>` de la carte animés (`::details-content`) là où c'est pris en charge.
  - reduced-motion : pas de `.mvt`, animations coupées, pas de transition de page (mesuré). Sans JS : tout visible (mesuré), filtre masqué.
- **Carte R11** : filtre « Chercher un plat ou un ingrédient » (amélioration progressive, accents ignorés, familles et boxes filtrées, message vide, `aria-live`) ; en mobile, Sushi Rolls fermée au chargement (matchMedia une fois ; l'index rouvre la famille visée) : hauteur mobile 10 138 px → 4 417 px.
- **Mobile / R22** : débordement d'1 px à 390 sur la carte corrigé (summary des familles en flex-wrap) ; scrollWidth = largeur à 390, 768, 1280, 800, 390 sur les 5 pages. Accueil 390×844 : logo, photo (top 152), h1 (bas 696) et CTA plein (bas 812) dans le premier écran ; sur-titre décollé de l'anneau.
- Carte 1440 : espace h1 / chapeau agrandi (les jambages de Kalam touchaient le chapeau).
- Build OK (`scripts/q.sh makimono-raw-skills-build node scripts/build-site.mjs sites/makimono-raw-skills`) ; `verifier-livraison.mjs` : OK R19.

## Phase 3 (faite)
- QA et corrections : voir RAPPORT.md et CONTROLE.md. Build final OK, R19 OK. Serveur arrêté.
- Reste pour la revue : transition image par image, survol sur appareil réel, axe sur la-maison et infos ; en-tête mobile sur deux rangées (119 px), conservé.

## Décisions et hypothèses
- Téléphone : celui de donnees.json (+32 483 03 88 47). Korean Futo : 11,00 €. Pas de réservation : action principale « Commander en ligne » (Deliverect).
- Note Google 4,6 / 532 avis et citation « Exceptionnel. » affichées ; TripAdvisor écarté.
- Placeholder du filtre (« saumon, tofu, avocat ») : mots présents dans la carte (43, 18, 19 occurrences).
- Socle D : seules les skills Emil Kowalski ont été téléchargées (phase 2) ; Refero, design.md lint et web-typography non lancés (sobriété).
- Aucun commit (phase de test des agents).
