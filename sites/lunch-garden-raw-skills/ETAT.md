# ETAT · lunch-garden-raw-skills · fin de phase 2 (construction-2, 02/01/2027)

## Fait en phase 2
- Skills Emil Kowalski (emilkowalski/skills @ 3ee2f06 : emil-design-eng, improve-animations, choreograph, fix-layout-shift) copiées dans `~/.claude/skills/` ; courbes `--ease-out` (0.23, 1, 0.32, 1) et `--ease-in-out` (0.77, 0, 0.175, 1) ajoutées aux jetons de `global.css`.
- `src/scripts/mouvement.js` (importé par `Base.astro`) + classe `html.motion` posée dans `<head>` seulement hors reduced motion : les états « avant » n'existent que sous `html.motion`, tout reste peint sans JS.
- R10 :
  - entrée de l'accueil « l'assiette est servie » : clip-path du disque (0 ms, 800 ms), h1 (80 ms), lieu (200 ms), bouton (290 ms), étiquette posée à 820 ms avec la fin du liseré (CSS, sous `prefers-reduced-motion: no-preference`) ;
  - révélation liée à l'objet : le double anneau de chaque Marli se trace (`@property --trace`, masque conique), les deux filets des Liserés se dessinent (`pathLength="1"`), le rail des rendez-vous se tire (IntersectionObserver, une fois) ;
  - signatures : la table ronde de l'accueil tourne sous le pointeur (± 15°, étiquette à contresens ; pointeur fin seulement) ; sur la carte, une pastille tomate longe le bord de l'assiette (`@property --a` + cos/sin) jusqu'au moment survolé, focalisé ou en lecture ;
  - transition de page inter-documents avec élément partagé : `view-transition-name: titre-page` sur le h1 (groupe 560 ms, ancien titre sorti en 160 ms, nouveau entré à 220 ms : aucune superposition, vérifié sur 3 images) ; en-tête fixe pendant la transition ; h1 hors écran retiré au `pageswap`;
  - survols : 103 liens contrôlés (hors pied KYW), 0 à moins de 2 propriétés (logo, « Appeler », arrêts de l'arc corrigés) ; `:active` scale(.97) sur les boutons ; flèche qui glisse au survol des liens.
- États : index collant de la carte qui suit la lecture (`aria-current`, rail qui défile en mobile) ; focus sauge sur fonds sombres ; survol des liens du pied en sauge (le tomate était illisible sur marli).
- Carte : les titres des arrêts de l'arc ont un fond faïence (l'arc barrait le texte), pastille sur un arc intérieur.
- Contrôle ciblé (script Playwright du scratchpad, serveur port 4473 arrêté) : 390×844 et 1440×900, 5 pages : aucun débordement, aucun h1 sous le pli, CTA accueil mobile à 752 px (< 844), h1 intérieurs à 173–311 px en bureau (R18), h1 de 112 px à 1440 (R4), aucune erreur console ; reduced motion : pas de `html.motion`, 0 animation, h1 opaque.
- Build OK (`scripts/q.sh lunch-garden-raw-skills-build node scripts/build-site.mjs sites/lunch-garden-raw-skills`) ; `verifier-livraison.mjs` : OK R19.

## Reste (phase 3)
- Captures complètes par l'agent « captures », puis R20 (relecture composant par composant) et `CONTROLE.md` (tableau R1–R22 avec preuves).
- R5 : mesurer naturalWidth / largeur affichée (photo maison pleine largeur, 1800w max).
- R11 : hauteur mobile de la carte ; R15 : relecture orthographique automatique du texte rendu.
- R22 : largeurs 768 et 1280, puis 390 → 800 → 390.

## Décisions et hypothèses (phase 2)
- Pas de CTA collant mobile : Lunch Garden Jambes n'est pas un restaurant de commande ni de livraison (R16).
- Pas de boucle infinie ; la rotation de l'accueil revient à 0 quand le pointeur sort ; aucun mouvement au toucher.
- View transition en CSS seul (`@view-transition { navigation: auto }`), sans ClientRouter d'Astro ; navigateurs sans support : navigation normale.

## Décisions de phase 1 (rappel)
- Restaurant de Jambes (Avenue Prince de Liège 57), téléphone 0490 47 59 25, e-mail info@lunchgarden.be ; non affichés : petit-déjeuner à volonté, suggestion saumon, note Tripadvisor, reprise CIM Capital.
- « Vol-au-vent de gibier » retiré par la date de build après le 03/01/2027 (R14).
- Numéro en très grand une seule fois (infos) ; un bouton tomate par écran ; pas de réservation en ligne.
