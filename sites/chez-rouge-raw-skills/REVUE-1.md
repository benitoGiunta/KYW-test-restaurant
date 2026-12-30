# Revue raw-skills · Chez Rouge · passe 1

Verdict : **A_CORRIGER** (F0 : 0, F1 : 3, F2 : 8, F3 : 6)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la feuille de menu de Chez Rouge, crème et un peu de travers, posée sur sa table rouge, avec le logo et le dessin de façade.

## Scores /10

- Design : 7. Rouge, crème, feuilles inclinées et dessin au trait sont propres au lieu ; assiette rognée à 768 px et dessin collé en bas des blocs de fin.
- Usabilité : 7. Carte claire et aucun débordement de page à 360, 390, 768, 1024 et 1440 px ; plus aucun bouton de réservation dans l'en-tête mobile.
- Créativité : 7. La carte en feuille de menu dépasse le gabarit courant ; les pages La maison et Infos retombent sur une suite de bandeaux ordinaires.
- Contenu : 5,5. Cartes de presse avec des notes de recherche affichées comme titres, vin absent, cuisine jamais décrite.
- Technique : 8,5. 0 erreur console, 0 violation axe (5 pages à 1440 et 390 px, `404.html` réel compris), 10 liens internes sans 404, LCP mobile au plus 1376 ms, CLS 0 (QA) ; JSON-LD sans horaires.

## Contrôles passés

Build OK (QA). 14 plats et leurs prix confrontés à `donnees.json` : 0 écart. `noindex`, mention et logo KYW sur les 5 pages. Reduced-motion : `html.motion` absent, 0 élément à opacité 0 dans `main`. Faux positifs écartés : contraste de la « 404 » brute de `serve.mjs`, tirets demi-cadratins de `audit.mjs` (plages horaires), absence de robots/sitemap (sitemap présent).

## Findings

### F1

- **F1-1. Des notes de recherche sont publiées comme titres d'articles.** `maison.astro:63` affiche `donnees.json:185-204` tel quel : « … (4 étoiles sur 5, Michel Verlinden) », « … (Éric Boschman) », « H!P of the Year 2027 Wallonie (mentions New, Terrace) » et « Chez Rouge (Ambre Oisy) ». Preuve : section « Ce qu'en dit la presse » de La maison, à 1440 et 390 px. Correction : dans `data/site.ts`, retirer les parenthèses, sortir l'auteur dans la ligne du média (« Le Vif Weekend · Michel Verlinden · 10 septembre 2026 »). Pour Gault&Millau et Le Fooding, qui n'ont pas de titre d'article, écrire une ligne en français (« Élu H!P of the Year 2027 pour la Wallonie ») ou aucun titre. Les titres du Vif et de Moustique sont à vérifier sur la page de l'article avant de les garder comme citations.
- **F1-2. Pas de « Réserver » dans l'en-tête mobile.** `site.css:209` : `.bouton--entete { display: none }` sous 761 px (largeur mesurée 0 à 390 px). Sur l'accueil, les CTA sont à y = 770 puis 3328 ; sur la carte, à 412 puis 4065, soit toute la lecture des plats sans réservation. Planche `home` et `chez-rouge-item`, vues m-02 à m-05. Correction : garder un bouton compact « Réserver » dans l'en-tête à 360 et 390 px (réduire logo ou espacements de la nav), ou une barre basse.
- **F1-3. Le vin n'existe pas sur le site.** « Et pour boire » (`carte.astro:62-63`) cite kombucha, bières et cocktails ; 0 occurrence de « vin » sur les 4 pages. Le dossier documente des vins nature et biodynamiques (Le Vif, dont un Pépin Orange d'Alsace à 46 €). Correction : ajouter « vins nature et biodynamiques » au paragraphe, avec au besoin la source dans `donnees.json`.

### F2

- **F2-1. « Tout est fait maison » va plus loin que le dossier.** `carte.astro:20` (et « Le reste est fait maison », `maison.astro:49`). Le dossier porte seulement la valeur « Fait maison » (`donnees.json:179`), et les charcuteries et fromages viennent de KAAS. Correction : « Des assiettes faites maison » sans « tout » ni « le reste ».
- **F2-2. Des photos montrent autre chose que la carte.** `carte.astro:7` : des asperges blanches ouvrent « Le menu du moment » alors qu'aucun plat n'en contient. `carte.astro:9` : un poisson sur lentilles illustre « Et pour boire ». Accueil (`index.astro:46`) : l'assiette aux pommes allumettes, à côté de 4 plats dont aucun ne lui correspond. Correction : ouvrir la carte sur un plat listé ou sur le menu recadré sans les asperges ; remplacer le poisson par une photo de boisson ou de salle ; associer à l'accueil la photo de la saucisse-purée, ou ne pas laisser croire à un plat de la liste.
- **F2-3. La cuisine n'est jamais décrite, les mêmes phrases reviennent.** Aucun texte ne dit ce qu'on mange ici (dossier : « une cuisine sans frontière où seules les saveurs de caractère ont droit de cité », Moustique ; assiettes généreuses). « Carte courte » revient sur l'accueil, la carte et La maison ; le bar ouvert dimanche et lundi est répété sur l'accueil (titre et paragraphe), la carte et Infos. Correction : remplacer une redite par la phrase de Moustique, attribuée.
- **F2-4. Le nom du restaurant est à peine lisible sur l'accueil.** Le `h1` (`index.astro:25`) ne contient pas « Chez Rouge » ; au premier écran le nom n'apparaît que sur le store de la photo et dans un logo de 64 px (48 px en mobile) où « CHEZ ROUGE » fait quelques pixels. Le pied de page ne l'écrit pas non plus. Correction : mettre le nom dans le `h1` ou le surtitre, et écrire « Chez Rouge » dans l'en-tête ou le pied.
- **F2-5. Assiette rognée en tablette.** À 768 px sur l'accueil, `.moment__assiette` va de x = 425 à 842 : bord droit coupé d'environ 74 px (`site.css:95`, mesure et capture ciblée). Correction : borner la largeur à la colonne entre 761 et 1000 px.
- **F2-6. JSON-LD sans horaires.** `Base.astro:21-33` : ni `openingHoursSpecification` ni `menu`. Correction : générer les horaires de cuisine depuis `donnees.json` (mardi à samedi, deux plages) et ajouter l'URL de la carte.
- **F2-7. « Réserver » mène à la page d'accueil du site actuel.** `data/site.ts:50` : `https://www.chezrouge.be`, ouvert dans un nouvel onglet, y compris « Réserver en ligne » sur Infos. Le visiteur doit retrouver le widget Zenchef lui-même. Correction : utiliser l'adresse directe du module Zenchef si elle se trouve sur le site client ; sinon garder l'URL et dire que la réservation se fait sur chezrouge.be.
- **F2-8. Scan du Vif flou en tablette.** À 768 px, le fichier servi fait 440 px pour 728 px affichés (`maison.astro:58`, `sizes` annonce 440 px au-delà de 760 px). Correction : limiter la largeur de la coupure à 440 px ou corriger `sizes`.

### F3

- **F3-1.** Le dessin de façade des blocs rouges de fin (accueil, La maison) forme un rectangle blanc collé au bord bas ; en mobile il paraît coupé de la composition. Lui donner une marge basse ou le détourer.
- **F3-2.** Horaires coupés au milieu d'une plage (« 12 h– / 14 h 30 ») dans le tableau à 390 px et dans le pied de page (`data/site.ts:29`). Entourer chaque plage d'un `white-space: nowrap`.
- **F3-3.** Liste numérotée 01 à 04 décorative dans La salle (`maison.astro:30`) et surtitre au-dessus de chaque `h1` : tics de gabarit.
- **F3-4.** « Une table pour goûter le moment ? » (`carte.astro:69`) sonne faux en français. Proposer « Une table pour goûter la carte ? ».
- **F3-5.** Infos : l'arrêt de bus « Namur Pont de France » du dossier n'est pas repris dans « Venir ». La photo de « La salle » montre surtout un homme et un carton, pas la banquette ni les chaises décrites.
- **F3-6.** À confirmer avant publication officielle : graphie « Noel » ou « Noël » (les sources divergent) et droit de reproduire en entier la page du Vif Weekend.

## Ce qui est bien

1. L'identité vient du lieu : rouge du store, logo, dessin de façade, feuille de menu, police monospace de la carte.
2. La page Carte est fidèle (14 plats, prix exacts, rubriques claires) et la feuille reste lisible à 360 px.
3. La base technique est saine : aucun débordement de page, aucune erreur, axe vierge, reduced-motion statique, `404.html` dessinée, tableau d'horaires sémantique et téléphone cliquable en grand.

## Limites de cette revue

Survol, clavier et transitions repris des mesures de la QA sur l'accueil, la carte et la 404 ; La maison et Infos n'ont pas été testées au clavier. Les liens externes (presse, réservation, Instagram) n'ont pas été ouverts.
