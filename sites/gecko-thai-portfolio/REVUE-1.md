# Revue portfolio · Gecko Thai Kitchen · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une affiche de traiteur thaï en aplats orange, jaune et vert, avec des titres géants, des cartes de plats à ombre dure et une boîte de Pad Thai « en cinq couches » qui s'empile au défilement.

## Périmètre et méthode

- Captures et audit complets lus dans `QA-revue1.md` : seulement 3 pages sur 6 (accueil, `/carte/`, 404). `/maison/`, `/a-emporter/` et `/commander/` n'avaient aucune capture. J'ai fait des mesures ciblées sur ces pages (Playwright, axe-core, 1440 et 390 px). Planches de contrôle : `/tmp/claude-0/s/673840030382/scratchpad/t/` (`ae390.png`, `mc.png`, `h1440.png`, `a-emporter-1440-2.png`).
- Textes comparés à `donnees.json` et au dossier : adresses, téléphones, e-mail, URL de commande, horaires des deux adresses, « depuis 2013 », prénoms de l'équipe, prix des soupes et des boissons (échantillon). Aucun écart (`T-faux`) et aucune invention (`T-invente`) trouvés. Les prix des 70 autres plats ne sont pas tous recoupés un par un (échantillon seulement).
- Build OK (QA-revue1). `<meta robots noindex>`, mention « Maquette KYW », `kyw-signature` et `lang="fr"` présents sur les 6 pages. Un seul `h1` par page. 0 erreur console et 0 requête en échec sur les 6 pages. Liens internes : tous sous `/gecko-thai/portfolio/`, aucun lien `base` cassé dans le HTML.

## Scores /10

- Design 7,5 : identité forte et cohérente (aplats, Archivo large, cartes à ombre dure, mascotte), mais le hero laisse un grand vide entre le titre et un texte d'accroche petit (`home/d-01-hero.png`).
- Usabilité 5,5 : trois blocs d'information sont coupés à droite en desktop, et un titre de page est cassé en plein mot (F1-1 à F1-3).
- Créativité 7,5 : boîte « cinq couches », bandeau d'état « Namur · fermé · ouvre mardi 11h30 », étiquette « aujourd'hui » sur les horaires.
- Contenu 7,5 : tout est exact et propre au restaurant, sans filler. Défauts : prix répétés ligne à ligne sur la carte, et deux plats sans prix.
- Technique 6 : 0 erreur console, CLS 0,02 maximum, LCP mobile 1,07 s maximum, pas de débordement de page. Mais les `grid 1fr` ne sont pas bornés (F1), et axe signale `aria-prohibited-attr` et des contrastes `serious`.

## Findings

### F1 (majeurs)

**F1-1 · `/a-emporter/` : les trois formats (cornet, boîte, assiette) débordent, le troisième est invisible en desktop.**
- Preuve : mesure des `.formule` en bordure de page, fenêtre de 1920 px à 1024 px : positions `-1→882`, `851→1907`, `1871→2928`, soit des cartes de ~1 030 px de large. À 1920 px la carte « L'assiette » commence à 1871 px et n'est quasi pas visible. À 1440 px, la 2e carte affiche « dès 14,5 » coupé (`a-emporter-1440-2.png`). En mobile 390 px, les cartes font 546 px de large (`9→555`) et le prix « 14,50 » est coupé à droite (`ae390.png`, 3e vue). `scrollWidth` de la page reste égal à la fenêtre parce que `.affiche` a `overflow-x: clip`, ce qui masque le défaut à l'audit.
- Cause : `base.css:253` `.formules { grid-template-columns: repeat(3, 1fr) }` et `.formule__prix` en `var(--t-prix)` : le `1fr` prend la largeur minimale du texte géant.
- Correction : `repeat(3, minmax(0, 1fr))` et `grid-template-columns: minmax(0, 1fr)` sous 1024 px ; borner `--t-prix` dans ces cartes par `clamp()` relatif à la colonne (pas seulement à la fenêtre), avec `overflow-wrap: anywhere` en filet. Re-mesurer les 3 cartes à 1920, 1440, 1024, 768, 390 et vérifier que « dès 14,50 € » est entier.

**F1-2 · Horaires en 4 colonnes : le jeudi est coupé entre ~1024 et ~1750 px (accueil et `/commander/`).**
- Preuve : à 1440 px la grille `.horaires` fait 1612 px de contenu pour 1392 px de large (`scrollWidth 1612 / clientWidth 1392`), la carte JEU va de 1251 à 1636 px : seuls « JEU 11h » apparaissent (`h1440.png`, `home/d-04-scroll.png`, `commander-1440-1.png`). À 1280 px : 1497 pour 1232. À 1920 px la grille tient (colonnes de 450 px). En dessous de 1024 px la grille passe à 2 colonnes, en mobile à 1 : OK.
- Cause : `base.css:184` `.horaires { grid-template-columns: repeat(4, 1fr) }` avec des heures en `--t-xl` empilées (une heure par ligne, flèche seule sur sa ligne).
- Correction : `repeat(4, minmax(0, 1fr))` plus `font-size` des `dd` borné à la colonne (ou 3 colonnes de 1024 à 1700 px) ; mettre l'ouverture, la flèche et la fermeture sur une seule ligne (`11h30 → 14h30`). Les cartes font actuellement ~560 px de haut pour 2 lignes d'heures : le tableau d'horaires prend deux écrans.

**F1-3 · `/commander/` : le titre est coupé en plein mot, « COMM / ANDER », à 1440 px.**
- Preuve : `mc.png` (rangée du bas, 1re vue). Le hero de la page la plus importante du parcours (réservation) montre un mot cassé.
- Correction : borner la taille du `h1` de cette page (`font-size: min(var(--t-mega), 11vw)` ou équivalent) pour que « COMMANDER » tienne sur une ligne à 1440 et 1280 ; contrôler aussi à 390 px (non mesuré ici).

### F2 (mineurs)

**F2-1 · Contrastes `serious` (axe).** Accueil : `.galerie__num` orange `#f2601c` sur crème `#f4eedf`, 2,8:1 (seuil 3:1 pour du gros texte), 8 nœuds. `/a-emporter/` : `.formule__prix` (orange sur crème), 3 nœuds. 404 : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1). Correction : utiliser `--orange-texte` (déjà défini, signalé comme « jamais branché » dans ETAT.md pour l'orange sur crème) sur `.galerie__num` et `.formule__prix` ; foncer la note du pied de la 404 à `#5c686c` ou moins clair (le composant `kyw-footer` n'est pas à modifier : régler la couleur du fond de la 404).

**F2-2 · `aria-prohibited-attr` (serious) sur les titres éclatés en lignes ou en caractères.** Mesuré avec axe : `p[data-split="lines"]` (4 nœuds sur `/maison/`), `.footer__adieu` (`data-split="chars"`, `/a-emporter/`, `/commander/`). Le moteur pose un `aria-label` sur un `<p>`, attribut interdit sur ce rôle. Absent du relevé QA de l'accueil et de la carte : à vérifier sur ces deux pages. Correction : retirer l'`aria-label` des `<p>` (le texte reste lisible tel quel) ou passer le conteneur en `role="text"` seulement si nécessaire.

**F2-3 · Deux `contentinfo`** (`landmark-no-duplicate-contentinfo`, moderate) : le `footer` du site et celui de `kyw-footer`. Correction : passer le pied du site en `<div class="footer">` ou retirer le rôle sur l'un des deux.

**F2-4 · Carte : le même bloc de prix est répété sur chaque plat principal** (« Namur Cornet / boîte : végétarien 8,50 / 14,50 €, poulet 9 / 15,50 €… » puis la ligne Grez-Doiceau). L'audit le compte 15 à 16 fois sur `/carte/` (WARN 5 à 8), et le « dès 8,50 € » énorme écrase l'information utile. Correction : un seul tableau « accompagnements et prix » en tête de la rubrique des plats principaux, et sur chaque carte seulement le numéro, le nom, la description et « dès 8,50 € ». Les 3 tirets cadratins ou demi-cadratins de `/carte/` viennent des cellules vides du tableau des boissons (`carte.astro:37`, `b.n ?? '–'`) : écrire « non proposé » ou « n. c. » selon ce que dit le dossier, ou fusionner les lignes.

**F2-5 · Pictogramme « piquant » incohérent, et deux plats sans prix.** `carte.ts` : `Yam Pak`, `Yam Neua`, `Yam Kung`, `Yam Plameuk` (n° 220 à 225) ont « piment » dans leur description mais `piquant: false`, alors que `Yam`, `Laab`, `Som Tam` sont marqués ; une carte sans badge à côté d'une carte avec badge pour le même type de plat trompe le client (`carte` `m-02-scroll.png`, « Yam Pak »). Les plats n° 68 (Pad Kapow) et n° 70 (Pad Ki Maow) n'ont aucun prix : la carte affiche un « n° 68 » géant à la place du prix (`gecko-thai-item/d-05-scroll.png`), ce qui se lit comme un prix cassé. Correction : cohérence du badge d'après la description ; sur ces deux cartes, une mention courte « prix : voir sur place » (ou « prix non relevé » en marquant la donnée `placeholder: true`) à la place du numéro géant.

**F2-6 · Titre de l'accueil trop long** : 75 caractères (WARN audit, limite 70) : « Gecko Thai Kitchen | Cuisine thaïlandaise à emporter, Namur et Grez-Doiceau ». Correction : « Gecko Thai Kitchen | Thaï à emporter, Namur et Grez-Doiceau » (59).

### F3 (finitions)

- **F3-1** Apostrophes droites : « Aujourd'hui » (horaires) et « ASSORTIMENT D'ENTRÉES » (carte) contre « n’ » typographique ailleurs. Uniformiser en `’`.
- **F3-2** « boeuf » partout : l'orthographe française est « bœuf » (le dossier source l'écrit « boeuf », à corriger dans l'affichage).
- **F3-3** « directement au comptoir » (`site.ts:53`) : le dossier dit « sur place » ; « comptoir » n'est pas prouvé. « Quelques tables dans la rue piétonne » est une paraphrase de « quelques tables et terrasse » : rester au plus proche du dossier.
- **F3-4** Le premier arrêt clavier est bien « Aller au contenu » (parcours de 12 arrêts), mais `skipLinkFirst` est `false` dans le rapport : à vérifier (le lien est peut-être déplacé par le rideau de chargement).
- **F3-5** Survol : 1 élément couvert (« Commander », `home`) et 1 cible tactile trop petite sur la 404. Vérifier que le bouton n'est pas recouvert par l'en-tête fixe.
- **F3-6** Galerie épinglée de l'accueil : la moitié basse de l'écran reste vide pendant le défilement horizontal (`home/d-05-scroll.png`) ; centrer verticalement les photos ou agrandir les cadres.
- **F3-7** Deux balises `<title>` dans `index.html` (le second vient d'un `<svg><title>` « Une boîte de Pad Thai dessinée en cinq couches ») : sans effet sur l'onglet, mais retirer le `<title>` interne si l'`aria-label` suffit.
- **F3-8** Faux positif de l'audit : « pas de robots.txt » et « pas de sitemap » ne sont pas des défauts : `dist/gecko-thai/portfolio/robots.txt` (`Disallow: /`) et `sitemap-index.xml` existent ; l'audit les cherche à la racine du serveur. Rien à corriger.

## Ce qui est bien (à ne pas casser à la révision)

1. Exactitude du contenu : toutes les coordonnées, les horaires des deux adresses, l'URL de commande de Grez-Doiceau et les prix échantillonnés recoupent `donnees.json`. Rien d'inventé : pas d'avis, pas de réseaux, pas de photo de salle.
2. Bandeau d'état « Namur · fermé · ouvre mardi 11h30 » et étiquette « aujourd'hui » sur les horaires (juste au 13/12/2026, un dimanche) : utile et propre au restaurant. La mobile remonte le jour courant en premier.
3. Signature « Une boîte, cinq couches » et reduced-motion : contenu entièrement visible (`r-01-hero.png`, `r-02-mid.png`), 0 erreur console, 60 FPS, mobile pensé (bento retiré, plats pleine largeur) et mention maquette + logo KYW + noindex partout.

## Décompte

F0 : 0 · F1 : 3 · F2 : 6 · F3 : 8

PUBLIABLE exige 0 débordement : les trois F1 sont des débordements masqués par `overflow-x: clip`. Une seconde passe doit remesurer `/a-emporter/`, `/commander/` et l'accueil à 1920, 1440, 1280, 1024, 768 et 390 px.
