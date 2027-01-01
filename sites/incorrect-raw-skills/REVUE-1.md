# Revue raw-skills · INCORЯECT · passe 1

Verdict : BLOQUANT

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une affiche de pizzeria rock, vert nuit et ambre, coupes en biais, où une lettre des grands titres se retourne comme le Я de l'enseigne.

## Scores /10

- design : 7. Palette, typographie condensée et coupes en biais sont cohérentes sur 5 pages (planches QA, `home-1440`). Le hero superpose le titre à la photo et la page Venir repose sur un faux plan.
- usabilité : 7. Réservation visible partout, carte lisible avec index collant, 0 débordement à 390, 768, 1024 et 1440. Les horaires sont incomplets et l'en-tête mobile prend 113 px.
- créativité : 7. Le Я retourné est une vraie signature, propre à ce restaurant. La page La maison retombe sur une frise numérotée et 6 cartes égales.
- contenu : 4. Les 56 plats et prix concordent avec `donnees.json`, mais une entrée est annoncée comme pizza et deux phrases sont inventées.
- technique : 8. 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 1,5 s (accueil), 426 Ko. axe ne relève qu'un doublon de `contentinfo`.

## Findings

### F0 bloquants

- **R1 (T-faux)** `src/pages/index.astro:10` et `:30`. Le titre « Quatre pizzas qui n'écoutent personne » liste le Dwight Schrute. Ce n'est pas une pizza : il est dans « En attendant » (crème de betterave, siphon de chèvre, pain au levain). Preuve : `d-02-scroll.png`, `m-02-scroll.png`, `donnees.json`. Correction : le remplacer par une vraie pizza (4 Fromastiques ou Coucou petite perruche), ou retirer « pizzas » du titre.
- **R2 (T-invente)** `src/data.js:67`, page La maison. « Diplômé, comme beaucoup de cuisiniers de la ville. » Rien au dossier, et la phrase rabaisse le chef. Correction : « Diplômé. » ou supprimer le détail.
- **R3 (T-invente)** `src/pages/infos.astro:65`. « Nouvelles pizzas, bières de passage, soirées : tout passe d'abord par Instagram. » Ni les soirées ni ce canal prioritaire ne sont au dossier. Correction : « Suivez INCORЯECT sur Instagram et Facebook. »

### F1 majeurs

- **R4 (T-faux)** `src/data.js:47-53`, page Venir et pied des 5 pages. Le site dit « le soir de 18 h à 21 h ». `donnees.json` donne aussi 12:00-14:00 du mercredi au samedi (à confirmer) ; le communiqué d'avril 2026 dit « au samedi soir ». La phrase « Pour un midi, les tables disponibles sont sur la réservation en ligne » contredit la précédente. Correction : afficher mardi 18-21 et mercredi à samedi 12-14 et 18-21, marqués « à confirmer ».
- **R5 (T-invente)** `src/pages/carte.astro:65` (« ce que vous lisez ici, c'est celle du moment ») et `src/pages/index.astro:29` (« Sur la carte en ce moment »). Rien ne le prouve : le PDF n'est pas daté et le communiqué d'avril 2026 annonce des pizzas de 19 à 27 €, alors que le site affiche 8,50 à 24,50 €. Correction : retirer ces deux affirmations et écrire « Prix à confirmer » sur la carte.
- **R6** Crédit photo absent. `photos/index.json` demande de mentionner Anthony Florio pour les photos 11 à 14, toutes affichées (accueil, La maison, carte, Venir). `grep -ri florio dist/incorrect/raw-skills` : 0 résultat. Correction : légende ou ligne de crédit sur chaque page concernée.
- **R7** `src/pages/infos.astro:46-54`. Le « plan d'accès » est un quadrillage avec une diagonale inventée et un point : aucune rue, aucun repère, il se lit comme un bouche-trou (`infos-1440`, visible aussi à 390). Correction : un vrai fond de carte statique (OSM, avec attribution) ou supprimer le dessin et garder l'adresse et « Ouvrir le plan ».

### F2 mineurs

- **R8** `src/pages/index.astro:50`. `faits.farine.toLowerCase()` écrit « moulins bodson » (`m-03-scroll.png`, `home-1440`). Correction : « farine belge des moulins Bodson ».
- **R9** L'accueil n'affiche nulle part « la pizzeria rock-n-roll d'Alex et Estelle » (présent seulement dans la meta description). La vente à emporter (Le Fooding) est absente de tout le site. Correction : la baseline dans le hero, une ligne « à emporter » sur Venir.
- **R10** `src/pages/index.astro:65`. La citation en anglais occupe tout l'écran sans traduction (`m-04-scroll.png`). Correction : ajouter une traduction sous la citation, ou la réduire.
- **R11** Contraste du h1 sur la photo du hero : pire point 1,48:1 à 1440 et 1,5:1 à 1920 ; 3,4 % et 7,6 % des points échantillonnés sous 3:1. Correction : voile sombre sous le texte, ou photo décalée hors du titre à partir de 1024.
- **R12** Logo de l'en-tête et du pied : l'adresse incrustée dans le SVG fait environ 3 à 5 px, illisible partout (recadrage agrandi du hero à 1440). Correction : logo sans ce bloc, ou nettement plus grand.
- **R13** En-tête mobile collant sur deux rangées : 113 px, et 161 px sur la carte avec l'index, soit 19 % d'un écran de 844 px (`carte-anchor-390`). Correction : une seule rangée, ou masquer la navigation au défilement.
- **R14** La maison, « On en parle » : l'ouverture et le communiqué du restaurant figurent comme de la presse, Gault&Millau (cité à l'accueil) manque, les liens font 19 px de haut. Correction : garder les médias, ajouter Gault&Millau, liens d'au moins 24 px.
- **R15** La maison : frise « 01 à 06 » qui suggère une chronologie non établie (`data.js:65`), « Ce qui fermente ici » en 6 cartes égales (4 + 2) dont plusieurs ne parlent pas de fermentation, grand vide à gauche du polaroïd de table (`maison-1440`). Correction : liste sans numéros, valeurs en liste courte, polaroïd placé à côté.
- **R16** Répétitions : salle en briques et cuisine ouverte (La maison, accueil) ; le bloc levain, farine, fermentation de l'accueil est repris presque mot pour mot sur La maison. Correction : une seule fois chacun.
- **R17** JSON-LD `Restaurant` sans `openingHoursSpecification` (le § C demande adresse et horaires). Correction : l'ajouter avec les horaires de R4.

### F3 finitions

- **R18** Titres : « pas correctes, à / Namur » laisse « à » en bout de ligne à 390 et 1440 ; « La carte, lue à l'envers » ne dit rien de la carte. Correction : espace insécable après « à ».
- **R19** Carte : après retour en haut, le marqueur Я de l'index reste sur la dernière rubrique visitée (`carte-1440` : « Vins » marqué en haut de page). Correction : remettre le marqueur sur « En attendant ».
- **R20** axe, 5 pages : `landmark-no-duplicate-contentinfo` (`.pied` et pied KYW sont deux `footer`). Correction : `.pied` dans un `div`.
- **R21** La carte omet la mention « le futur classic de la maison » du M.A.G.A.

## Ce qui est bien

1. La carte est complète et fidèle (56 plats, prix et descriptions), avec un index qui suit le défilement et des ancres bien dégagées sous l'en-tête.
2. La signature Я, les coupes en biais et la palette donnent un site reconnaissable, qui tient aussi à 390 px.
3. Socle technique sain : mention KYW, logo unique et `noindex` sur chaque page, images OG en 200, contenu entier en mouvement réduit, 404 dessinée.

## Méthode et limites

Planches QA (accueil, carte, 404 brute), puis contrôle ciblé des 5 pages à 390, 768, 1024 et 1440 (axe complet, débordement, console, captures de La maison, Venir et 404.html) et contraste du hero jusqu'à 1920. Serveur local arrêté. Survol, clavier et transitions : repris des mesures QA, sur l'accueil et la carte seulement.
