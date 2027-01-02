# Revue raw-skills · Grains de Folie · passe 1

Verdict : A_CORRIGER (F0 : 0 · F1 : 4 · F2 : 8 · F3 : 6)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le tablier du traiteur, avec des photos découpées en bavette et surpiquées, des formules rangées dans des poches et un cordon orange entre les sections.

## Scores /10

- Design : 6,5. Identité cohérente (noir, orange, cordon, coutures), mais le H1 d'accueil passe sur la photo et la découpe bavette abîme les photos qui ne montrent pas un tablier.
- Usabilité : 6. Devis accessible partout, mais « Contact » est estompé ou coupé dans la navigation mobile sur toutes les pages.
- Créativité : 7. La métaphore du tablier est propre à ce client (logo brodé sur la photo d'accueil, poches, bavette).
- Contenu : 5. Un fait faux dans un H1, deux formules sur cinq sans contenu réel, bloc de valeurs recopié d'une page à l'autre.
- Technique : 8. Build OK, axe sans violation sur 6 pages à 390 et 1440, aucun débordement, CLS 0, LCP mobile 936 / 1852 ms (QA), liens internes tous en 200.

## Preuves et méthode

- QA : `QA-revue1.md` et planches `.shots-grains-de-folie-raw-skills-revue1/`.
- Mesures ciblées : 6 pages (dont `404.html`) x 390 et 1440, puis 5 pages x 10 largeurs (320 à 2560). Journaux `.logs/gdf-rs-p1-mesure.log` et `.logs/gdf-rs-p1-n.log`.
- Alertes du QA écartées : « no sitemap » (`dist/sitemap-index.xml` existe) ; contraste axe de la « 404 » (réponse brute de `serve.mjs`, `404.html` a 0 violation). « no robots.txt » n'est pas un défaut sous un chemin de base.

## Findings

### F1 (majeurs)

**R1 · F1 · Le H1 d'accueil passe sur la photo : « S » blanc sur chemisier blanc.** `src/styles/global.css:103` (`.scene__texte h1 { margin-right: -34% }`).
Preuve : à 1280 x 720, la moitié basse du « S » final de « d'événements » est illisible sur le chemisier. Recouvrement entre la ligne de texte et la boîte de la photo : 160 px à 1024, 200 px à 1280, 225 px à 1440, 113 px à 1920 (voir aussi `home/d-01-hero.png`). Ni axe ni le contrôle de débordement ne le voient.
Correction : réduire la marge négative ou le corps du H1 pour que le texte s'arrête avant la zone claire de la photo à 1024, 1280, 1440 et 1920.

**R2 · F1 · Navigation mobile : « Contact » estompé ou hors écran.** `src/styles/global.css:70-71` (`overflow-x: auto` et `mask-image` à 85 %).
Preuve : la liste dépasse de 12 px à 390, 42 px à 360 et 82 px à 320, sur les 5 pages ; à 360 on lit « Conta » grisé ; à 390 le mot est délavé, même sur la page Contact où il est actif (planches `home/planche.png`, vues m-*).
Correction : faire tenir les quatre liens à 320 (répartition sur la largeur, corps ou padding réduits) et retirer le masque.

**R3 · F1 · T-faux : « Trois métiers, une même tablée ».** `src/pages/maison/index.astro:21`.
Preuve : le dossier et le paragraphe juste en dessous disent deux acteurs de l'événementiel (Vincent, Pierre) et un restaurateur (Bruno), soit trois personnes et deux métiers.
Correction : « Trois fondateurs, une même tablée » ou « Deux métiers, une même tablée ».

**R4 · F1 · Pertinence : l'offre réelle manque, remplacée par du remplissage.** `src/data.js:20-21`.
Preuve : « La réception se tient dehors, tables dressées au jardin » et « La cuisine se sert au comptoir du camion » n'apprennent rien, et les tables dressées ne viennent pas du dossier. Le site client (`site-actuel/pages/formules/page.html`, dossier § Site actuel) annonce pour la garden party barbecue, cochon à la broche ou paella géante, et pour le food truck cuisine du monde, plancha, burgers et options végétariennes. Il annonce aussi « personnel qualifié à votre disposition, location de matériel » : absent des 6 pages.
Correction : reprendre ces plats dans les deux descriptions et ajouter personnel et location de matériel aux engagements.

### F2 (mineurs)

**R5 · F2 · T-faux : « Des châteaux de la province à la Bourse de Bruxelles ».** `src/pages/lieux/index.astro:23`.
Preuve : la liste de la même page contient Mirwart (province de Luxembourg) et Feluy (Hainaut). Correction : « Des châteaux de Wallonie à la Bourse de Bruxelles ».

**R6 · F2 · Hero d'accueil plus haut que l'écran à 1280 x 720.**
Preuve : hero de 768 px sous un en-tête de 88 px ; le bouton « Demander un devis » est coupé (bas à 734 px pour 720 px). Correction : borner le corps du H1 et les marges avec la hauteur (`min()` avec `svh`).

**R7 · F2 · Même chevauchement titre et photo sur La maison et Contact.** `src/styles/global.css:169` (`margin-left: -8%`), `:161`.
Preuve : « Trois » et « une » sur la tablée éclairée, le « v » de « votre » sur le bar, à 1024, 1280 et 1440. Lisible grâce à l'ombre portée, mais l'effet ressemble à une collision. Correction : supprimer la marge négative à gauche.

**R8 · F2 · La découpe bavette abîme les photos sans tablier.**
Preuve : La maison (tablée découpée en entonnoir, convives amputés), Lieux (salle en forme de T), Formules (carte « Échoppe belgo-belge » rognée en haut). Sur l'accueil, la forme épouse le tablier et fonctionne. Correction : recadrer (`pos`) ou adoucir la découpe sur ces trois pages pour que le sujet reste entier.

**R9 · F2 · Répétition entre accueil et Formules.** `src/data.js:17-27`.
Preuve : les cinq descriptions et les trois engagements sont identiques mot pour mot sur les deux pages. « Le choix des produits commence près de chez nous » et « La proposition s'ajuste à l'enveloppe prévue » redisent leur titre. Correction : accueil en une ligne courte par formule, détail sur Formules ; engagements sur une seule des deux pages ou reformulés avec un fait.

**R10 · F2 · Lieux : titres creux.** `src/pages/lieux/index.astro:15, 30`.
Preuve : « Votre nom sur la table » coiffe la liste des salles sans les annoncer (planche lieux à 1440) ; « La planche passe de main en main » et « le bar se pose dehors » sont des scènes inventées à partir des photos. Correction : « Les onze salles » et des légendes descriptives.

**R11 · F2 · Bande « Ce qui sort de nos cuisines » : défilement sans indice.** `src/styles/global.css:143`, `src/pages/index.astro:57`.
Preuve : à 1440, 939 px de contenu pour 749 px visibles ; la 4e photo n'est qu'une tranche coupée au bord, sans barre ni bouton, et une souris sans défilement horizontal ne l'atteint pas. Correction : grille des photos sur grand écran, ou boutons précédent/suivant.

**R12 · F2 · Coordonnées et ville à faire confirmer.** `src/data.js:5-9`.
Preuve : le H1 et le `<title>` disent « à Namur » ; le pied, le JSON-LD et le plan donnent Ciney. La BCE donne un siège rue des Pieds d'Alouette à Namur, et `donnees.json` un autre téléphone (+32 497 02 13 46). Le site reprend les valeurs du site client, notées « à confirmer » au dossier. Correction : signaler ces deux points dans le RAPPORT pour le client ; ne rien inventer.

### F3 (finitions)

**R13 · F3 · Tics de gabarit.** Surtitre au-dessus de chaque H1 (et « Restaurant éphémère » répété deux fois), numéros 01 à 05 et 01 à 03 décoratifs. « La carte du traiteur » (`formules/index.astro:25`) annonce une carte que le site n'a pas.

**R14 · F3 · Typographie.** 17 apostrophes droites et 9 courbes dans le texte des 6 pages ; 10 espaces sécables avant « : » ou « ? » ; « Event manager » à côté d'intitulés français.

**R15 · F3 · Deux « Demander un devis » empilés** en bas des pages (bandeau final puis pied), plus celui de l'en-tête collant.

**R16 · F3 · Mobile.** En-tête collant de 110 px sur 844 ; téléphone et e-mail du pied hauts de 20 px (cible recommandée : 24 px).

**R17 · F3 · Plan de Contact.** La ligne pointillée qui traverse Namur n'est pas nommée (planche contact à 1440).

**R18 · F3 · Erreur console signalée par le QA sur Formules** (`Transition was aborted because of invalid state. ViewTransition opt-in disabled`). Non reproduite : 0 erreur après 5 clics de navigation, retour et avance. À surveiller à la passe 2.

## Ce qui est bien (à ne pas casser)

1. La photo d'accueil : tablier brodé au nom du traiteur, coutures calées sur la forme, identité immédiate.
2. La base technique : axe à 0, aucun débordement à 320-2560, contenu visible en mouvement réduit, lien d'évitement en premier, mention KYW, logo et `noindex` sur les 6 pages, JSON-LD sans horaires inventés.
3. Aucun prix, avis ou chiffre inventé ; onze salles et deux contacts conformes au dossier ; la 404 (« Ce plateau est reparti en cuisine ») est dans le ton.

## Hypothèses

- Les découpes et marges négatives sont des choix voulus ; elles ne sont notées que là où elles gênent la lecture ou mutilent le sujet.
- Les liens externes autres que la page de devis (200) n'ont pas été testés.
