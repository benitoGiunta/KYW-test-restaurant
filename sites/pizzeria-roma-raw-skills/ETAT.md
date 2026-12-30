# ETAT : pizzeria-roma-raw-skills, phase 2 sur 3 (30/12/2026)

## Fait en phase 1 (inchangé)
- `DIRECTION.md` (objet directeur : arcade du Colisée du logo, `photos/01-logo.jpg`), `DESIGN.md`, `PLAN-SECTIONS.md`.
- Site Astro statique : accueil, carte (94 plats, filtre, index en arcades collant), maison, infos, 404 de marque ; données uniquement via `src/lib/donnees.mjs`.
- R19 : contrôle dans `Base.astro` (build bloquant) + `verifier-livraison.mjs`.

## Fait en phase 2
- Skills Emil Kowalski installées au niveau utilisateur (emil-design-eng, improve-animations, choreograph, fix-layout-shift, @3ee2f06) ; courbes et durées reprises de leurs tables. Détail du mouvement : `DESIGN.md`, section « Mouvement ».
- **Séquence d'entrée** (CSS, armée par `html.motion`) : l'arche de tête se construit de la base à la clé de voûte, les galeries de l'accueil glissent en sens contraire, puis le h1, le chapeau et les actions (écarts décroissants).
- **Révélation au défilement liée à l'objet** : chaque arche (Arcade, portes, anneaux de livraison, arène) monte du sol une fois (IntersectionObserver dans `Base.astro`).
- **Interaction signature** : « Mettre une autre pizza dans l'arène » (accueil) : 6 boutons-arches, prix 33 / 50 cm réels de donnees.json, disque qui se pose, annonce aria-live ; sans JS, la Margherita reste affichée.
- **Transition de page à éléments partagés** : `@view-transition` natif (sans ClientRouter), `arche` + `titre` partagés, en-tête et barre figés, 560 ms ; titre ancien éteint avant le nouveau (pas de superposition). `pagereveal` → `html.vt` évite de rejouer l'entrée.
- **Survols à 2 propriétés** sur tous les liens et boutons (mesure Playwright : 81 liens/boutons ; à la dernière mesure, 3 restaient à 1 propriété lue, les arches de la sélection de la carte, dont la légende change sans être lue par le script ; corrigées ensuite par une montée du lien, pas remesurées). Pied KYW non touché.
- **R16** : menu mobile en `popover` natif (bouton « Menu », marche sans JS) ; le CTA d'en-tête disparaît sous 900 px (la barre mobile le porte) ; la barre mobile s'efface quand une action principale de la page est visible (un seul appel par écran).
- **Reduced motion** : ni classe `motion`, ni transition de page, aucun clip-path, 0 animation (mesuré accueil et maison).
- Contrôles (script Playwright hors dépôt, serveur arrêté) : `scrollWidth` = largeur à 1440, 390, 768, 800 puis 390 ; aucun nom de transition en double ; 0 erreur JS ; glyphes R21 = 0 ; R17 accueil 390×844 : arche 211–481, h1 572–687, CTA bas à 755 (barre masquée car le CTA est visible) ; h1 bureau : 106,6 / 100,8 / 95 / 92 / 92 px.
- Build `scripts/q.sh pizzeria-roma-raw-skills-build node scripts/build-site.mjs sites/pizzeria-roma-raw-skills` : passe ; `verifier-livraison.mjs` : OK.

## Reste (phase 3)
- **R11 bloquant probable** : carte en mobile 390 = 8 819 px de haut à l'ouverture (seuil 6 000 px) : la première rubrique ouverte (pizzas) est trop longue ; fermer toutes les rubriques en mobile ou n'ouvrir que la sélection.
- QA complète section C (captures 1440 / 390 de chaque page, R3, R8 : un seul effet > 100 px par page, R20, CONTROLE.md à écrire).
- Vérifier la transition de page image par image (Chromium récent requis pour `@view-transition` cross-document) et la frise `.gradins` animée.
- Maison 390 : arche de tête à 528–995 px (sous le pli) ; le CTA du premier écran est la barre mobile : à juger sur capture.
- `pnpm index` non lancé (session mère). `public/kyw/` non suivi : généré par le build, laissé tel quel.

## Décisions
- Transition native `@view-transition` plutôt qu'Astro ClientRouter : aucune dépendance, aucune modification du routage, repli instantané sur les navigateurs sans support.
- Entrée en CSS pur (`animation-fill-mode: backwards`) : rien n'est masqué après l'animation, les survols restent libres.
- Pas d'échelonnement sur les 94 plats ni sur le menu mobile (listes à haute fréquence, règle choreograph).
