# Revue portfolio · Cabinet d'avocats Bouvier · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 2 · F2 : 5 · F3 : 6)

Lecture en une ligne de l'idée du site : on fait tourner une roue de questions et de situations, et la fiche en face dit qui s'en occupe et comment appeler.

## Scores /10
- Design 7 : aplats tirés du logo et typographie cohérente sur les 9 pages ; la roue perd sa lisibilité sur les côtés (13,5 px et 1,4:1 à 1024x700).
- Usabilité 7,5 : nom, téléphone et adresse au premier écran de 320 px à 1440 px sur toutes les pages (une seule exception : adresse sur `/avocats/` en 640x400) ; le menu ouvert laisse le focus passer dessous.
- Créativité 7,5 : la roue bouclée de 38 crans est une vraie signature ; les pages intérieures restent des listes et des cartes sages.
- Contenu 7,5 : tout se rattache aux sources ; l'index des matières perd 5 matières des fiches.
- Technique 8,5 : 0 erreur console, 0 requête en échec, 0 violation axe (9 pages x 390 et 1440), 0 débordement de 320 à 1440, ancres et retour arrière justes, rien ne part sans JS.

## Contrôles faits
- Contrôle métier, chaque ALERTE jugée : « préférentiel » **justifié** (annuaire relu le jour de la revue : « Matière préférentielle » sur les fiches de Thibault, Geoffroy et Henri, avec exactement les libellés du site ; aucune sur Justine ni Claire ; Lise Roiseux introuvable). « spécialisation » : intitulés de diplômes des fiches du site. « 40% » : adresse encodée d'un lien. Aide juridique : confirmée à l'annuaire pour Justine, Henri et Claire.
- Couples avocat / matière : aucune attribution non prouvée (Droit des biens pour Thibault et Geoffroy, Droit du travail pour Henri, circulation pour Geoffroy : annuaire). Sens inverse : voir F1-2.
- Tarifs : aucun montant publié, méthode et provisions reprises mot pour mot.
- Mentions : SRL, BCE 0740.852.544, adresse, `tel:`, `mailto:`, six avocats, code de déontologie, protection des données présents ; IBAN et TVA erronée non repris.
- Maj+Tab depuis le pied à 390, 900, 1440 sur 6 pages : 0 focus sous l'en-tête. Ancres par clic réel depuis une autre page : cible à 89 px sous un en-tête de 73 px, retour arrière à la position exacte (390 et 1440). Pied KYW à 17 px. `noindex` et mention partout. Photo des dossiers écartée.

## Findings

### F1-1 · Roue : crans voisins trop petits et trop pâles (accessibilité, déontologie § 8)
`src/components/Roue.astro:82-89`. Mesure des liens visibles et cliquables, roue au repos :
- à 1024x700, les crans non centrés sont rendus à **13,5 px** (`scale 0,5`) ;
- à 1440 comme à 1024, leur contraste est de 5,47 puis **3,31 · 2,12 · 1,43 : 1** (opacité 0,75 / 0,57 / 0,38 / 0,20).

axe ne le voit pas (masque et transformations). Visible sur `.shots-bouvier-avocats-portfolio-revue1/home/planche.png` (d-01).
**Correction** : taille rendue ≥ 17 px à toutes les largeurs (plancher d'échelle calculé sur la taille réelle) ; opacité ≥ 0,75 pour tout cran affiché (≥ 4,5:1), les suivants en `visibility: hidden` ; vérifier à 1024x700, 1280x720 et 1440x900.

### F1-2 · L'index des matières perd 5 matières affichées sur les fiches (déontologie § 9.7)
`src/data/site.ts:67-95`. « Pour chaque matière, les avocats qui la pratiquent » (`/matieres/`) ne contient pas : **Droit pénal des affaires** et **Droit de la construction** (Thibault), **Droit médical** (Geoffroy), **Réparation du dommage** et **Droit de la sécurité sociale** (Henri). Elles figurent sous « Matières préférentielles » sur `/avocats/`. Elles manquent aussi au `knowsAbout` du JSON-LD.
Classé F1 et non F0 : c'est une omission, pas une attribution inventée.
**Correction** : ajouter les cinq lignes à `matieres[]` avec le libellé exact de l'annuaire (sans situations, donc hors roue).

### F2-1 · Menu ouvert : le focus passe sous le panneau (WCAG 2.4.11)
`src/components/Header.astro:20-38`. À 390 px, après « Contact », Tab sort du menu resté ouvert et va sur « 081 25 01 00 » puis sur la roue, cachés sous le panneau (il couvre y = 73 à 414). Même mécanisme sous 1101 px.
**Correction** : fermer le popover au `focusout` hors du menu et de son bouton.

### F2-2 · « Avocat » pour trois femmes (français)
`/avocats/` et `/mentions/` : « Associée » ou « Collaboratrice », puis « Avocat au barreau de Namur-Dinant » (Justine, Claire) et « Avocat » (Lise).
**Correction** : « Avocate au barreau de Namur-Dinant », « Avocate ».

### F2-3 · Accueil, « Le premier rendez-vous » : chapô hors sujet et phrase bancale
`src/pages/index.astro:10,23`. Le chapô ne parle que de l'avis de fixation, comme si c'était la condition d'un premier rendez-vous. « Le conseil se donne avec la connaissance de votre dossier et de ses pièces » n'est pas du français courant.
**Correction** : chapô « Le premier échange se fait de préférence par téléphone » (ou rien) et avis de fixation placé après les étapes ; reprendre la phrase du cabinet : « Un conseil juridique constructif ne peut être donné sans que nous ayons connaissance de votre dossier et des pièces qu’il contient. »

### F2-4 · Honoraires : la liste des prestations perd son « telles que »
`/honoraires/`, bloc « Prestations ». La source dit « Ils incluent les prestations telles que… » (`site-actuel/textes/frais-et-honoraires.txt:26`). Sans cette amorce, la liste paraît complète et son lien avec les honoraires disparaît.
**Correction** : « Les honoraires couvrent notamment : correspondance usuelle, … ».

### F2-5 · Mentions : phrase de provenance
`/mentions/` : « La politique de confidentialité du cabinet, modifiée le 20 février 2024, désigne comme délégués… ». Le cabinet parle de lui à la troisième personne et cite sa source (déontologie § 1).
**Correction** : « Délégués à la protection des données : Thibault, Geoffroy et Justine Bouvier (info@bouvier.be). »

### F3
- F3-1 Sans JavaScript, à 1440 : 38 crans à gauche, l'unique fiche visible centrée très bas, colonne droite vide au premier écran (`Roue.astro`, `base.css`) : aligner la colonne droite en haut ou la masquer.
- F3-2 Mouvement réduit, bureau : la liste défilante s'arrête net au 13e cran, sans indice de défilement.
- F3-3 `Roue.astro:32` : le compteur `aria-live` n'annonce qu'un nombre, pas la situation choisie ; les liens deviennent des `option`.
- F3-4 404 : aucune phrase (« Cette adresse ne mène à aucune page. »).
- F3-5 `/avocats/` : « Droit fiscal », « Droit commercial » (Thibault) et « Droit social » (Henri) apparaissent deux fois dans la même carte.
- F3-6 `/mentions/` : « l’Ordre de leur barreau » : nommer « l’Ordre des avocats du barreau de Namur-Dinant ».

## Ce qui est bien (à ne pas casser)
1. Nom, téléphone et adresse au premier écran à toutes les largeurs, barre « Appeler / Rendez-vous » au téléphone, sans aucun focus masqué par l'en-tête.
2. Rigueur des faits : libellés de matières par fiche (« droit de la famille », « droit de la circulation »), aucun montant, aucun superlatif, aucune photo à risque.
3. Repli propre : sans JS la roue est une liste de liens et le formulaire ne peut rien envoyer ; en mouvement réduit tout est lisible ; rien ne bouge au repos.

## Hypothèses
- Les « Matières préférentielles » de l'annuaire valent preuve du rattachement (déontologie § 3, « la source le nomme »).
- Pas de nouveau build ni de shoot complet : le `dist/` commité et les planches de `QA-revue1.md` ont servi, avec des captures ciblées des pages non couvertes.
