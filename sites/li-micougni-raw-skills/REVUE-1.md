# Revue raw-skills · Li Micougni · passe 1

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 4 · F2 : 7 · F3 : 7)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la brasserie racontée par son ardoise (fond schiste, crème et brique, slab serif, trois traits gravés, cartouches taillés) où l'on partage avant de commander des grillades.

Preuves : `Q/` = `.shots-li-micougni-raw-skills-revue1/` (accueil, carte, 404 brute) ; `R/` = `.shots/li-micougni-rev1/` (captures ciblées La maison, Infos, `404.html`, mesures dans `R/mesures.txt`). Chemins source relatifs à `sites/li-micougni-raw-skills/src/`.

## Scores /10
- **Design : 7.** Héros tenu (`Q/home/d-01-hero.png`), palette et slab cohérents sur 5 pages ; les traits posés au hasard dans la carte brouillent la lecture (F2-4).
- **Usabilité : 6.** Sous-menu de la carte coupé à 1440 px, « Réserver » inopérant sur un poste sans téléphonie, en-tête de 154 px à 320 px.
- **Créativité : 6.** Motif ardoise et traits propre au lieu ; les quatre valeurs numérotées 01 à 04 et les surtitres répétés sont génériques.
- **Contenu : 6,5.** Carte complète et prix conformes à `donnees.json` ; privatisation absente, « saison » répété, horaires ambigus.
- **Technique : 8.** 0 erreur console, 0 requête en échec, 0 violation axe sur les pages du site, LCP mobile ≤ 976 ms, CLS ≤ 0,001, liens internes et images OG en 200 ; JSON-LD sans horaires.

## Findings

### F0
Aucun. Mention, logo KYW et `noindex` présents sur les 5 pages ; aucune invention non marquée relevée.

### F1
- **F1-1 · Sous-menu de la carte tronqué à toutes les largeurs** (`styles/global.css:186-192`, `pages/carte/index.astro:36-39`). À 1440 px, « Menus » s'affiche « Men » au repos (`Q/li-micougni-item/d-01-hero.png`, `d-02-scroll.png`). Débordement interne `scrollWidth - clientWidth` : 91 px à 1440, 377 px à 1024, 613 px à 768, 969 px à 390. À la souris, rien n'invite à faire défiler. Attendu : les 11 rubriques visibles dès 1024 px (padding et écarts réduits ou retour à la ligne) ; en dessous, un indice de défilement (dégradé de bord).
- **F1-2 · « Réserver » n'est qu'un lien `tel:`** (`components/Entete.astro`, `pages/index.astro:30`, `pages/carte/index.astro:102`). En-tête, héros et bas de carte pointent vers `tel:+32470597596` : sur un ordinateur sans application d'appel, le bouton principal ne fait rien, et le formulaire et l'e-mail ne se trouvent que dans Infos. Attendu : mener à une ancre « Réserver une table » de `/infos/` (numéro, formulaire, e-mail), en gardant l'appel direct au moins sur mobile.
- **F1-3 · En-tête mobile trop haut et cassé à 320 px** (`styles/global.css:92-97`). À 320 × 640 : « Réserver » passe seul à la ligne, « Infos et accès » est coupé au bord, en-tête 154 px, plus 59 px de sous-menu sur la carte, soit 33 % de l'écran (`R/c320.png`). À 390 px : 108 + 59 px, soit 20 % de 844 px. Attendu : marque et bouton sur une ligne dès 320 px, trois liens visibles, en-tête ≤ 100 px.
- **F1-4 · Privatisation et menus sur mesure absents de tout le site** (`pages/la-maison/index.astro` ou `pages/infos/index.astro`). Le dossier les atteste (« Terrasse arrière… Privatisation et menus sur mesure (site) », matière n° 9) et le site actuel leur consacre une page (`/evenement-privee`) : la refonte perd une offre commerciale. `grep privatis|sur mesure` dans `dist/` : 0 résultat. Attendu : une section courte (anniversaires, réunions, évènements, menu adapté au budget) avec contact.

### F2
- **F2-1 · Horaires ambigus** (`data.ts:17`, `layouts/Base.astro:~32`). « Du mardi 17 h au dimanche 17 h » se lit comme une ouverture continue et ne dit pas s'il y a un service le midi ; `donnees.json` marque ces horaires « à confirmer », pas le site. Le JSON-LD n'a aucune `openingHours`. Attendu : « Ouvert à partir du mardi 17 h, jusqu'au dimanche 17 h. Fermé le lundi. Heures de service à confirmer par téléphone » ; au JSON-LD, seulement les bornes sûres ou rien, avec la raison notée.
- **F2-2 · Les ardoises ne disent pas pour combien de personnes** (`pages/index.astro:40`, ardoises de la carte). Le dossier : « se commandent pour deux ». Près des prix 24,50 à 29,50 €, rien ; seul le bandeau du bas de carte dit « Une ardoise pour deux ? ». Attendu : « pour 2 personnes » sous le titre de la rubrique, accueil et carte.
- **F2-3 · Répétitions et bloc générique sur La maison** (`pages/la-maison/index.astro:13-19, 45-55`). Le chapeau annonce produits locaux de saison et planches, puis quatre cases numérotées 01 à 04 le redisent (`R/la-maison/d-04-scroll.png`) ; « Local et de saison » et « Une carte qui bouge » disent la même chose. L'en-tête de la carte répète « saison » trois fois (`pages/carte/index.astro:24-26`). Les numéros sont décoratifs. Attendu : retirer la numérotation, fusionner en 2 ou 3 points concrets (croquettes, sauces, charbon de bois, boulettes de Mamy Max), une seule mention de la saison par écran.
- **F2-4 · Traits de conduite placés au hasard** (`styles/global.css:143`, `pages/carte/index.astro:74`, extraits de l'accueil). Le petit glyphe flotte à une abscisse différente à chaque ligne et ne relie pas le plat au prix (`Q/li-micougni-item/d-06-scroll.png`) ; en mobile il évince le prix à la ligne (« Calamars frits sauce tartare maison », `Q/li-micougni-item/planche.png` m-02 ; « Entrecôte de bœuf 350 g » à 320 px). Attendu : position fixe devant le prix, ou filet continu ; masqué sous 480 px.
- **F2-5 · « Pourquoi Li Micougni » ne répond pas** (`pages/la-maison/index.astro:37`). Sous ce titre : la devise, puis « Un nom qui évoque la culture wallonne, et une porte ouverte à tous. » Rien n'explique le nom, et la seconde moitié est du remplissage. Attendu : surtitre « Le nom » ou « La devise de la maison », phrase réduite à ce que le dossier atteste (ne pas inventer de sens au mot).
- **F2-6 · L'accueil promet « La salle et la cour » sans jamais les montrer** (`pages/index.astro:69-85`). Aucune photo de salle ni de terrasse sur l'accueil (les 5 images sont ardoise, grill et assiettes), alors que `03-salle.jpg` et `06-terrasse.jpg` existent. La section des assiettes n'a ni légende ni lien (`Q/home/d-05-scroll.png`). Attendu : une photo de salle ou de cour dans le bloc final, un lien « Voir la carte » sous les assiettes.
- **F2-7 · Page Infos : accès pauvre et renvoi confus** (`pages/infos/index.astro:34`). « Infos et accès » ne donne que l'adresse et un lien OpenStreetMap ; « le formulaire de contact du site de la maison » renvoie vers l'ancien site Webador alors que le visiteur croit être sur le site de la maison. Attendu : nommer la destination (« formulaire sur limicougni.com ») et noter dans CONTROLE.md que ce lien devra être remplacé à la mise en ligne ; un plan statique si possible, sans inventer parking ni transports.

### F3
- **F3-1** Apostrophes droites dans le texte visible (`'` : accueil 6, carte 8, La maison 5, Infos 3, 404 2) mêlées à une courbe (« l’on se sert ») : passer tout en ’.
- **F3-2** « salade, frites et sauce maison au choix » (`pages/index.astro:60`) : l'onglet est servi avec sauce à l'échalote, pas au choix (`donnees.json`). Reformuler.
- **F3-3** Survol de `limicougni@gmail.com` sur Infos : couleur seule (`R/infos/h-03-hover.png`, `hover.colorOnly`).
- **F3-4** Ancres de la carte en mobile : le titre arrive à 168 px pour 167 px de barres collantes, il touche le sous-menu (`R/a-390-les-grillades.png`). Ajouter 1 rem à `scroll-padding-top`.
- **F3-5** Carte 1440 : « Desserts » seul sur une colonne, moitié droite vide ; au bord haut des cartouches « Menus », décrochement de quelques pixels (`Q/li-micougni-item/d-06-scroll.png`).
- **F3-6** Adaptation végétarienne (FAQ du site, dossier) non mentionnée : une ligne sur la carte.
- **F3-7** « Magret de canard » à 30,90 € (plats) et 28,50 € (grillades) : conforme à la source, à faire confirmer par le client (noter dans CONTROLE.md, ne rien changer).

## Ce qui est bien (à ne pas casser)
1. Le héros : photo d'ardoise, titre précis (lieu et offre), deux actions lisibles, LCP 976 ms en mobile.
2. La carte en HTML, complète, prix et plats fidèles, rubriques ancrées et contenu présent sans JavaScript.
3. La 404 du site (« Cette ardoise est vide », `R/404/d-01-hero.png`) et la page Infos avec le numéro en très grand.

## Hors périmètre / hypothèses
- La 404 de `Q/404/` est la réponse brute de `serve.mjs` (page KYW racine) : faux positif connu, la vraie `404.html` a été capturée à part.
- WARN sitemap/robots de l'audit : faux positifs sous `base`.
- Pas de nouveau build ni de shoot complet ; `dist/` jugé tel que construit par l'agent captures.
