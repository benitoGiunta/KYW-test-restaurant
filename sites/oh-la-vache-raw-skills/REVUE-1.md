# Revue raw-skills · Oh la Vache ! · passe 1

Verdict : A_CORRIGER (0 F0, 5 F1, 7 F2, 6 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un grill de chaussée bâti sur la vache de son enseigne, avec titres en étiquettes noires et blanches penchées, photos découpées en taches de robe et rose de l'ardoise.

Scores /10 :
- design 7 : identité nette et tenue sur les 5 pages (planches `home`, `oh-la-vache-item`), mais la tablette empile le bureau (hero 768x1024).
- usabilité 6 : appel toujours visible, mais le lien « Voir la carte du bar » et la recherche « boeuf » échouent.
- créativité 7 : taches, plaques et « totem » viennent de ce restaurant, pas d'un modèle ; numéros 01 à 05 en trop.
- contenu 5 : 226 noms et prix conformes à `donnees.json`, mais la carte annoncée « complète » omet au moins 40 lignes des images du client.
- technique 7 : 0 erreur console, 0 débordement de 360 à 1440, 0 lien interne mort, CLS 0 ; LCP mobile 3,4 s sur la carte.

Vérifié : build OK (QA-revue1), 5 pages x 5 largeurs (axe, console, débordement), liens, `noindex`, mention, logo KYW, JSON-LD avec horaires, hero à 7 tailles, recherche, ancres, LCP/CLS (CPU x4, 4G lente, 2 passes). `robots.txt` et sitemap existent dans `dist/` (les WARN de l'audit sont de faux positifs).

## Findings

### F1

**R1 · La carte « complète » est tronquée (T-faux).** La méta de `/carte/` dit « La carte complète […] 226 lignes » et le chapeau « 226 propositions ». Les images de `data/restaurants/oh-la-vache/carte/` montrent des lignes absentes du site et de `donnees.json` :
- apéritifs (page-0002), 18 lignes : J&B, Campari, Get 27, Safari, Pineau, Pisang nature, Batida, Pastis, Malibu, Vodka, Zizi coin coin, Maître Pierre, Gin Bombay, Bacardi, Gancia, Passoa, Cynar, Havana ;
- pousse-café (page-0013), 22 lignes : Whisky J&B, Jack Daniel's, Jack Daniel's Honey, Grand Marnier, Baileys, Calvados, Mandarine Napoléon, Grappa, Sambuca, Sheridan's, Limoncello, Poire cognac, Cointreau, six rhums et liqueurs de « Notre sélection », Talisker, Highland Park, Four Roses ;
- cocktails (page-0002) : Mojito Royal, Mojito Royal fraise ;
- softs (page-0003) : la ligne « Looza orange, ananas, pomme-cerise ; Ace, pomme 3,60 € » manque. Le site affiche Ace dans la ligne Pepsi à 3,40 € puis « Ace 3,60 € » : deux prix pour une boisson.

Correction : compléter `donnees.json` depuis les images, relire les autres pages de la même façon (la liste ci-dessus ne vient que d'un sondage des boissons), corriger la ligne Pepsi, rebuild. Les compteurs sont calculés.

**R2 · Conditions de la carte absentes.** Aucune de ces mentions n'est sur le site (grep du `dist/`) : accompagnement compris avec les plats (frites et crudités, ou croquettes, purée, pâtes, riz, grenailles), suppléments (entrée servie en plat, gratin dauphinois, fondue et raclette, doggy bag, soft ou jus, sirop), « un seul paiement par table », demande d'information sur les allergènes. Le client lit des prix sans savoir ce qu'ils comprennent. Correction : une note par rubrique et un encart général sur `/carte/` ; relire les montants en pleine taille sur les images avant de les écrire.

**R3 · « Voir la carte du bar » n'ouvre pas le bar.** Depuis `/maison/` (`maison.astro:41`), `/carte/#bar` arrive avec l'accordéon Bar fermé et Grill ouvert, à 1440 et 390 (captures ciblées `bar-390`, `bar-1440`). À 390, le titre visé passe en plus sous les barres collantes (bas à 147 px, ancre à 96 px) ; même coupure du titre « La cuisine française et italienne » par les ancres de la carte. Correction : dans `carte.astro` (script près de la ligne 119), ouvrir le `details` désigné par `location.hash` au chargement et sur `hashchange` ; sous 60 rem, `scroll-margin-top` d'environ 10 rem sur les familles.

**R4 · La recherche rate des mots courants.** `boeuf` : 0 ligne (la carte écrit « bœuf »). `gin'to` et `Gin’to` : 0 ligne, alors que la page maison met le gin'to en avant. `entrecote` fonctionne. Correction : dans `norm` (`carte.astro:118`), remplacer `œ` par `oe` et `’` par `'` ; inclure le titre de la rubrique dans le texte cherché.

**R5 · Procédure inventée (T-invente).** « Terrasse ou tente ? Dites-le au téléphone en réservant. » (`maison.astro:66-67`) : rien au dossier ne dit qu'on peut choisir. Correction : « Les réservations se prennent par téléphone. », sans promesse de placement.

### F2

**R6 · LCP mobile au-dessus de 2,5 s.** `/carte/` 3,36 et 3,39 s (élément LCP : vignette entrecôte en `loading="lazy"`, 514 Ko transférés), `/maison/` 3,00 s (`17-salle-tente-lustre`, 521 Ko). Accueil 2,08 s, infos 1,62 s. Correction : `priorite` sur la première vignette de la carte (`carte.astro:36`) ; alléger les `srcset` à DPR 3 et les images hors écran de `/maison/`.

**R7 · Axe sérieux `scrollable-region-focusable`** sur `.formules__grille` à 360, 390 et 768 (`styles/site.css:187`) : le défilement horizontal des formules est inaccessible au clavier. Correction : `tabindex="0"` et `aria-label`, ou formules empilées.

**R8 · Effacer la recherche referme tout**, y compris Grill, ouvert à l'arrivée (état mesuré `grill+` avant, `grill-` après). Correction : mémoriser l'état des `details` avant la recherche et le restaurer.

**R9 · Photo de moules-frites pour « Le bar, côté verres ».** `maison.astro:45` : les moules ne figurent nulle part sur la carte transcrite. Correction : la remplacer par `01-cocktail-spritz` (ou une autre photo de boisson), alt compris.

**R10 · Horaires incertains affirmés.** Le dossier note « à confirmer » pour le vendredi dans le « weekend » et pour une fermeture le mardi signalée par des tiers. Le site affiche « ven. au dim. 23 h 45 » et « Ouvert 7 jours sur 7 » sans réserve (infos, accueil, pied). Correction : « Horaires à confirmer par téléphone » près du tableau de `/infos/`.

**R11 · Vocabulaire interne dans le texte visible.** « 31 lignes », « 80 lignes », « 23 lignes trouvées » (`carte.astro:83` et `:130`) et « cinq lignes de la carte pour se faire une idée » (`index.astro:35`). Correction : « plats » ou « choix », et une phrase qui parle des plats.

**R12 · Tablette non composée.** À 768x1024, la photo prend l'écran, le titre est coupé par le pli, et la phrase et les boutons commencent plus bas (bas du bouton « Lire la carte » à 1148 px). Correction : limiter la hauteur de la photo du hero entre 48 et 64 rem (par exemple `max-height: 45svh`).

### F3

- **R13** Hero bureau (1440, 1280, 1024) : la troisième plaque « Chaussée de Marche » barre le steak, sujet de la photo. Décaler la photo ou raccourcir la plaque.
- **R14** Numéros 01 à 05 décoratifs devant les cinq plats de l'accueil : les retirer.
- **R15** Libellés de familles incohérents : « Vachement bon » ne dit pas « desserts », « Entrées » devient « Pour commencer ».
- **R16** `/maison/` : `11-terrasse-pergola` et `10-terrasse-ardoise` agrandies de 1,3 à 1,5 fois sur écran dense.
- **R17** « l'éclairage peut passer toute la salle au rouge » (`maison.astro:55`) est déduit d'une photo ; écrire « la salle éclairée de rouge ».
- **R18** À 320 px, « Infos & accès » est coupé au bord droit de la navigation.

## Ce qui est bien

1. L'identité vient du lieu : totem, taches de vache, plaques, 404 « Cette plaque n'est pas sur le totem ».
2. Les 226 lignes transcrites sont fidèles à `donnees.json` (0 nom absent, 0 écart de prix), avec recherche et accordéons utilisables.
3. Base saine : téléphone cliquable partout, aucun débordement, aucune erreur console, CLS 0, mention, logo et `noindex` sur les 5 pages.
