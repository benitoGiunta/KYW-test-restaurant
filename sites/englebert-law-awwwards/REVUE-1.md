# Revue awwwards · Englebert (Namur) · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le « trait » orange du logo (trois barres) devient un surligneur, puis une barre noire de censure qui se lève, pour un avocat de la liberté d'expression.

## Scores /10
- design : 7 (typo Archivo et orange nets et cohérents ; hero bureau déséquilibré, photo posée en rectangle, `home/d-01-hero.png`).
- usabilité : 5 (téléphone visible partout, mais les liens de matière de l'accueil n'arrivent pas à la matière, et 16 puces ressemblent à des liens sans l'être).
- créativité : 7 (le trait de censure est lié au métier ; le reste est une mise en page sage de filets et de blocs).
- contenu : 7 (textes tirés du cabinet, une affirmation fausse sur la page Honoraires, un bloc répété).
- technique : 7 (7 pages, 0 erreur console, 0 lien mort, 0 débordement à 1440 et 390, LCP mobile < 0,9 s ; ancres cassées après transition).

Mesures : build OK (QA) ; script maison sur 7 pages × 2 largeurs : axe = `landmark-no-duplicate-contentinfo` seul (modéré) ; h1 unique, noindex, mention, `lang="fr"`, JSON-LD `LegalService` sur les 7 pages ; grep déontologie § 9 : « Spécialisation(s) » (prouvées), « garantie » (texte du cabinet sur la procédure), « 100% » (CSS) ; aucune trace d'Élodie De Backer ni d'Audrey Adam ; mouvement réduit et sans JS : h1 et hero visibles.

## Findings

### F0 bloquant
- **F0-1 · fait faux sur les honoraires** (`deontologie`, T-faux) · `src/pages/honoraires.astro:19`. « Les montants et le détail figurent dans les conditions générales d'intervention (PDF). » Le PDF ne publie aucun taux horaire : l'art. 3.1 renvoie à des conditions « visées à l'article 1.1 » ou à la première facturation ; les seuls montants sont 0,50 €/km et le seuil de facturation de 100 € (art. 4.3). `donnees.json` : `honoraires.taux = null`. Correction : « La méthode de calcul et de facturation figure dans les conditions générales d'intervention (PDF). »

### F1 majeur
- **F1-1 · les ancres vers les matières sont perdues** · `src/engine/astro.ts:21` + `src/engine/index.ts:99`. Depuis l'accueil, un clic sur « Droit de la création » ou « Procédure civile » ouvre `matieres/#…` avec `scrollY = 0` (cible à 1650 / 2332 px en 1440, 1677 / 2262 px en 390) : le visiteur voit « Liberté d'expression ». Le chargement direct et l'ancre interne fonctionnent. Cause : `enter()` appelle toujours `resetScroll()` ; il est aussi appelé au retour arrière (position perdue, déduit du code, non mesuré). Correction : ne pas remettre à zéro si `location.hash` ou navigation `traverse` ; avec un hash, défiler vers la cible après `initPage()`.
- **F1-2 · fausses affordances sur Matières** · `src/pages/matieres.astro:26`, `src/styles/base.css:74-75`. Les 16 mots-clés (« Censure », « Calomnie », « Exécution »…) sont des `<li>` non cliquables avec le même soulignement orange épais que les vrais liens d'ancre du haut de page, et dans un corps plus gros que le texte (`englebert-law-item/m-01-hero.png`, `m-02-scroll.png`). Au téléphone, ils occupent un écran entier avant le premier paragraphe. Correction : liste en texte courant (séparateurs, sans trait), et réserver le trait aux liens.
- **F1-3 · exclusivité non sourcée** · `src/pages/index.astro:28`. « Trois matières, pas une de plus. » Le dossier liste trois matières et parle de « quelques compétences de niche » ; rien ne dit que le cabinet refuse tout le reste. Correction : « Trois matières. » ou « Quelques compétences de niche. »

### F2 mineur
- **F2-1 · honoraires incomplets** · `src/pages/honoraires.astro`. L'art. 3.2 des conditions prévoit qu'un honoraire de résultat complémentaire peut s'ajouter (dossiers avec réclamation, procédure ou négociation, résultat non raisonnablement espéré, fixé en concertation). La page décrit le seul temps passé : la présentation n'est pas complète (déontologie § 2.7). Correction : une phrase factuelle en fin de liste, sans titre ni mise en avant, jamais « no win no fee ».
- **F2-2 · mots-clés du h1 masqués puis rejoués** · `src/motion/`. Au chargement et à chaque retour, « liberté d'expression » s'affiche, passe sous une barre noire d'environ 0,3 s à 1,3 s, puis devient orange (relevé de `--b` ; `home/d-92-back.png`, `d-00-firstpaint.png`). Correction : partir barre fermée dès le premier rendu (pas d'aller-retour), lever en moins de 0,8 s, une fois par session.
- **F2-3 · rideau de transition long** · `src/engine/transition.ts`. Écran orange plein (`d-90-transition-b.png`), panneau encore visible environ 1,6 s après le clic (mesure à 390). Viser 0,6 à 0,8 s au total.
- **F2-4 · bloc « Virtuel / Réel / Rationnel » recopié mot pour mot** sur l'accueil et sur Le cabinet. Correction : accueil en trois lignes courtes avec lien « Le cabinet », texte complet sur la seule page cabinet.
- **F2-5 · corps sous 17 px** (déontologie § 8) : navigation, pied, adresse, libellés du formulaire à 15 px ; bouton téléphone 16 px ; légendes 13 px. Passer les libellés, l'adresse et la navigation à 17 px, les légendes à 14 px au moins.
- **F2-6 · meta description fausse** · `src/pages/rendez-vous.astro:6` : « plan d'accès » alors que la page n'a qu'un lien OpenStreetMap. Écrire « adresse, lien vers la carte ».
- **F2-7 · adresse sans la boîte** : `donnees.json` et les conditions (art. 8) donnent « bte 7 » ; absente des mentions, du pied, de la page contact et du JSON-LD (`src/data/site.ts`).
- **F2-8 · hero bureau** (`home/d-01-hero.png`) : la photo de la carte commence à 320 px, son fond bleuté forme un rectangle collé sur le gris, la carte est coupée à droite, le crédit et l'adresse touchent la ligne de flottaison à 900 px de haut. Aligner la photo sur le haut du h1, fondre ou recadrer le fond.
- **F2-9 · en-tête mobile de 136 px** (16 % de l'écran) : le numéro prend une seconde rangée pleine largeur (`m-01-hero.png`). Le tenir sur une rangée (bouton « Appeler » à côté de « Menu », 44 px).
- **F2-10 · formulations** · `src/pages/cabinet.astro` : « Une carrière académique à l'ULB s'est menée en parallèle du barreau » → « Il a mené en parallèle une carrière académique à l'ULB » ; `:53` « Toute la doctrine sur le site actuel du cabinet » → « Toute la doctrine sur englebert.info » ; `:29` « Langue de travail » → « Langue des actes de procédure » (formulation des conditions, déjà sur la page contact).

### F3 finition
- F3-1 : deux `contentinfo` (pied du site + `kyw-footer`), et `<footer>` de la citation de l'accueil (axe modéré).
- F3-2 : liens téléphone, e-mail, avocats.be et RGPD des mentions à 18-19 px de haut (cible 44 px).
- F3-3 : « 6ème étage » → « 6e étage ».
- F3-4 : sans JS, le bouton « Menu » ne fait rien à 390 px (la navigation du pied reste disponible).
- F3-5 : les PDF (CV, conditions, RGPD) pointent vers l'hébergement du site actuel (`v3.globalcube.net`) ; à rapatrier si ce site est coupé.
- F3-6 : le QA signale un contraste 4,36:1 sur la note KYW en 404 ; non reproduit sur `404.html` (paquet partagé, ne pas modifier). Son « pas de sitemap » est faux (`sitemap-index.xml` présent).

## Ce qui est bien
1. Contenu sobre et rattaché au cabinet : spécialisations datées, publications, photos créditées, aucun avis, chiffre commercial ni cas client ; « Mes causes » écarté.
2. Parcours contact complet : téléphone dès le premier écran, mise en garde de confidentialité, formulaire `mailto:` qui dit ce qu'il fait, focus clavier net (3 px) sur les premiers arrêts.
3. Identité forte (orange, Archivo, trait du logo) et page Mentions complète (BCE, TVA, Ordre, assurance, RGPD).
