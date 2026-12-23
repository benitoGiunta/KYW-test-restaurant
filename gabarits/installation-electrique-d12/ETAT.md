# État · installation-electrique-d12

## Phase 1 (structure et contenu) : faite
- DESIGN.md, 11 pages + 404, build vert (`scripts/q.sh d12-build node scripts/build-site.mjs gabarits/installation-electrique-d12`).
- Calcul du compte : `src/scripts/compte.ts` (instances synchronisées, états dépassé / date future) ; devis prérempli par `?acte=`.
- M0 : moteur de motion, loader, ClientRouter retirés du socle (volontaire). CSS unique `src/styles/global.css`.
- Polices dans public/fonts ; variantes 640/960 des photos dans public/photos.

## Phase 2 (signature, art direction, mouvement) : faite (23/12/2026)
- Accueil : légende du grand nombre à droite (filet encre, Clash 600) qui suit l'état (« à compter de l'acte de vente » /
  « restants avant l'échéance » / « le délai est dépassé », rouge si dépassé) ; corps du nombre ajusté par mesure
  (`ajuster()` dans compte.ts) : « 21 jours » et « Dernier jour » tiennent à 390 et 1440 (débordement 0).
- Geste unique : les mois écoulés passent au gris puis se barrent en cascade (clip-path sur `.case::before`, 32 ms/case) ;
  traits rouges si dépassé ; aucune transition en reduced motion (vérifié par capture). Décision M0 écrite dans DESIGN.md.
- Mois en cours : filet + « en cours » sous la case (bureau), anneau blanc intérieur (mobile, le filet chevauchait la rangée suivante).
- Pages intérieures (`Tete`) : case de la taille d'un mois de l'accueil (grille ≥ 18 colonnes en bureau, 6 en mobile
  par défaut) au lieu de barres étirées ; légende du chiffre avec le même filet ; titre sans césure (`hyphens: manual`,
  la 404 mobile coupait « dé-passé »).
- Étapes : numéro dans une case noire (même objet que les mois), titres agrandis, texte à 46ch.
- États : boutons enfoncés à l'appui, transitions couleur 0,15 s (coupées en reduced motion), bord encre des champs au survol.
- Corrigé au passage : erreur console de la FAQ (`details#-` sélecteur invalide sans ancre).
- Vérifié (Playwright ciblé, port 4522) : accueil 4 états × 1440/390, avant-vente, 404, contact, faq, zone, tarifs,
  devis, certifications, réalisations : `scrollWidth` = 0 et 0 élément de main hors écran ; 0 erreur console ;
  champ visible au premier écran (bas du champ 554 px à 1440×900, 625 px à 390×844, bouton devis visible après saisie).
- Planche contre heatgeek : même franchise (un champ, une accroche) ; composition à droite comblée par la légende.

## Reste (phase 3, QA)
- Captures complètes et audit par l'agent captures, puis corrections (axe, clavier, LCP/CLS), apercu.png, FICHE.md, RAPPORT.md.
- Rien n'est commité.

## Pièges et limites
- Aucune certification au dossier : « à confirmer », marqué illustratif.
- Le champ est répété par blocs `Compte variante="rappel"` (mêmes valeurs, un seul annoncé à la fois) ; `[data-nombre]`
  est requis dans chaque bloc (le script le lit sans garde).
- Le dernier jour, les 18 cases sont barrées (aucune « en cours ») : volontaire, le nombre dit « Dernier jour ».
- Délai hors vente : non chiffré (voir le rapport).
- « 18 mois » à 26vw en mobile et non 30vw (débordement mesuré).

## Phase 3 (QA) : faite (23/12/2026)
- Corrections et mesures dans RAPPORT.md ; FICHE.md, apercu.png écrits ; build vert. Rien n'est commité.

## Révision 1 (23/12/2026) : faite
- 13 corrections de JURY-1 traitées, détail et preuves dans REVISION-1.md ; build vert. Rien n'est commité.
- Pièges : les prix venaient d'un `00A0` littéral dans `site.ts` (grep `00A0` dans `dist/` doit rester à 0) ;
  la reprise du compte (`variante="rappel"`) a ses propres textes (anti-répétition) et `compte.ts` restaure le texte
  initial de chaque bloc (`data-initial`) ; l'en-tête est collant à toutes les largeurs.

## Révision de collection : faite (23/12/2026)
- Voir REVISION-collection.md : interlettrage display -0,03 → -0,02 em + `word-spacing: 0.12em` (h1-h3, petits textes Clash),
  survol des boutons par remplissage de case (bas → haut, variables `--fond/--remplir/--encre/--encre-h`),
  transition entre pages par `@view-transition` (en-tête stable, rangée de cases nommée `cases`, coupée en mouvement réduit).
- Reste : `apercu.png` à régénérer par la clôture (titres changés). Rien n'est commité.
