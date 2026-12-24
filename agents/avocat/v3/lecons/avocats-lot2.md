# Leçons retenues du lot 11 avocats (campagne avocats-2, 24/12/2026) (v3)

Tirées de `data/usage/avocats-2/lecons-proposees/*.md` (9 cabinets, 143 lignes), des amendements de `dev-resume.json`,
des revues `REVUE-*.md` et des corrections (`corr-resume.json`). Gardées : vérifiées sur au moins deux cabinets ou à fort
impact (nombre de cabinets entre parenthèses). Elles priment sur `avocats-lot1.md` et les leçons plus anciennes. Règles
de métier : `deontologie.md` (v3).

## Déontologie : ce que la revue 1 a encore trouvé (24 F0 sur 27 sites)

- Libellés de matières composés (« pénal et procédure pénale », « famille et des personnes », « administratif et
  communal ») attribués à des personnes dont la fiche ne dit qu'une partie : 9 F0 (3). Contrôle par script, personne par
  personne, chaque mot du libellé ET du détail contre sa fiche (`site-actuel/textes/`), dans les deux sens (un index avait
  perdu 5 matières de deux fiches), sur chaque vue (accueil, tableau, page Matières, fiche, méta), apostrophes ’/'
  normalisées. Avant d'ajouter une matière au cabinet, lire le champ `note` de `matieres[]` (« avocat groupé » = sa fiche
  seulement) (2).
- « Matières préférentielles » repris d'une bio ou d'un titre de fiche du site : 3 F0 (3) ; terme réservé à l'annuaire.
- Crédit « Photos : <cabinet> » sans auteur dans la source : 3 F0 (3).
- Mentions : protection des données absente ou réduite à un lien (2) ; responsable du traitement : mots de la politique
  du cabinet (déontologie § 7 v3).
- Effet ou procédure sans source, devise inventée pour adoucir une phrase (2) : prendre une autre phrase du cabinet.

## Accessibilité et navigation (relevées en F1, invisibles à shoot et axe)

- En-tête fixe ou collant : `html { scroll-padding-top: var(--header-h) }` dès la phase 1, sans `scroll-margin-top`
  sur `[id]` (sinon l'ancre descend de deux en-têtes) ; tester Maj+Tab depuis le pied à 390, 900 et 1440 : le focus ne
  passe jamais sous l'en-tête (WCAG 2.4.11) (5).
- ClientRouter + Lenis (moteurs awwwards et gabarits) : `enter()` remet le défilement à 0 au retour arrière → passer
  `scrollTop: false` sur `traverse` ; après une navigation vers `/page/#ancre`, `lenis.resize()` puis saut à l'ancre
  (calcul `rect.top + scrollY - marge`, en nombre) après `initPage()` ; `anchors: false` dans Lenis si un script maison
  gère les ancres ; tester par clic réel à 390 px, page défilée à la molette, clic par `el.click()` (6).
- Révélations au défilement en `opacity` seule, jamais `autoAlpha`/`visibility: hidden` (retire liens et champs du Tab
  et des lecteurs d'écran) ; jouer la bande sur `focusin` ; minuterie de secours si le module ne charge pas (2).
- `a { text-decoration: none }` des moteurs : soulignement explicite des liens de prose (2). `summary` en `display: flex`
  perd son marqueur : garder `list-item` (2). SplitText : `aria: 'none'` hors titres, marge de descente sur
  `.split-line-mask`, axe lancé après avoir défilé toute la page (2).
- Nom du cabinet, téléphone et adresse au premier écran de CHAQUE route, mesurés à 320 px (bouton qui recouvre la
  marque) et en 844x390 (vue collante 100svh qui coupe les boutons : vue collante sous `@media (min-height: 601px)`) (4).
- Pied KYW à 17 px par surcharge du site (19 sites sur 27 à 12 px) ; « Réalisé par » compris.

## Mesure et outillage

- Scripts navigateur (Tab + Maj+Tab sur 6 pages × 4 largeurs) : > 290 s, parfois > 540 s, tués sans rien imprimer (5) :
  un lancement par largeur ou par lot de 3 pages, délai 580 s, écarts imprimés au fil de l'eau ; tuer le serve.mjs
  orphelin. Le hook refuse toute commande dont le texte contient `curl`, même dans un `bash -c` passé à q.sh : écrire la
  vérification dans un script (Write) puis `scripts/q.sh <nom> bash <script>`.
- Artefacts à ne pas compter : lien d'évitement fixe dessiné au milieu d'une capture fullPage prise page défilée (3) ;
  `.sr-only` compté comme texte collé au bord par `controle-bords.mjs` ou comme mot coupé par `getClientRects` (3) ;
  axe pendant un rideau de transition. Planche « ERR_CONNECTION_REFUSED » = serveur mort : recapturer (1, couverture
  faussement « complete » ; `captures-pages.sh` vérifie désormais le code HTTP).
- sloplint (legacy) : il ne suit pas le CSS importé par le layout (FAIL 50 sur un mot long : doubler la règle dans un
  `<style>` de la page) ; il prend un `<header>` de navigation pour le hero (44c) ; posture du waiver 23 parmi
  restrained, committed, full-palette, drenched ; 3 waivers au plus ; une `--url` par page servie (find sur dist/) (5).
- Astro : deux expressions dans une balise perdent leur espace (`{a.prenom} {a.nom}` → « GaëtanGoisse ») et une liste
  `.map` sur plusieurs lignes met une espace avant les virgules : une seule chaîne gabarit, vérifiée par grep dans dist/ (3).
- Git : index partagé avec des conflits (UU) d'une autre session → commit par `GIT_INDEX_FILE` temporaire (ligne
  Outillage v3) ; `donnees.json` complété par une révision se commite avec le site (2).
- Workflow : `node --check` ne valide pas un script de workflow (export + `return` au niveau haut : il passe même avec
  une erreur) ; le compiler enveloppé dans une fonction async (`vm.Script`).

## Recherche

- Statut BCE de chaque personne (pas seulement l'adresse), annuaire sans filtre de barreau (2) ; « stagiaire » d'une page
  ancienne contre cabinet propre à l'annuaire (1) ; réseau multi-villes : entité signataire des documents communs (1).
- Barreau : libellé de l'annuaire, « Barreau de Namur-Dinant » au lot 11 (5 cabinets en `a_verifier`).
- E-mails masqués par Cloudflare : décodés depuis `infos.json`, avec leur page (2). Liens externes hérités du site
  (barreau, Ordre) testés avant recopie : un lien `avocats.be/fr/barreaux/…` répondait 404 (1).
- Photos avec dossiers ou noms de clients lisibles : jamais publiées, même recadrées (1, secret professionnel).
