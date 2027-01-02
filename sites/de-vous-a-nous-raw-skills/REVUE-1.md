# Revue raw-skills · De Vous à Nous · passe 1

Verdict : **A_CORRIGER** (0 F0 · 6 F1 · 8 F2 · 5 F3)

Idée du site, lue avant tout DESIGN.md : la couverture noire et or du menu devient un cartouche qui encadre les titres, sur des photos de plats et de salle ; la maison se raconte par sa carte.

## Scores /10

- **Design : 6,5.** Palette et cartouche tirés de la vraie couverture du menu, mais le cartouche masque 31 à 44 % de la photo d'ouverture et deux étiquettes sont illisibles sur photo.
- **Usabilité : 7.** Téléphone présent partout et tableau des services clair ; les prix du menu (accueil et carte) se lisent mal.
- **Créativité : 7.** Le cartouche-couverture (incliné, qui se redresse) est propre au lieu ; les sur-titres numérotés sont génériques.
- **Contenu : 6,5.** Carte et prix conformes au site client ; quelques formules sans source et un mot interne (« Vedette ») affiché.
- **Technique : 8.** 0 erreur console, 0 lien interne mort, CLS 0, LCP mobile d'environ 1 s ; une violation axe sérieuse non vue par le QA.

## Sources de preuve

- Planches QA : `.shots-de-vous-a-nous-raw-skills-revue1/{home,de-vous-a-nous-item}/planche.png`.
- Le QA n'avait capturé ni `/maison/`, ni `/infos/`, ni le vrai `/404.html` (sa « 404 » est la réponse brute de `serve.mjs`). Contrôle ciblé refait sur les 5 pages à 390 et 1440 px (axe complet, liens, captures), puis 320, 768, 1024 et 1920 px : journaux `.logs/dvan-r1-check.log`, `dvan-r1-b.log`, `dvan-r1-c.log` ; captures dans `/tmp/claude-0/s/503090168505/scratchpad/dvan-r1*/` (temporaires).
- Faux positifs du QA, à ne pas corriger : « lien d'évitement pas en premier » (le premier Tab atteint bien « Aller au contenu ») ; « pas de robots.txt / sitemap » (les deux sont dans `dist/`).

## Findings

### F1 (majeurs)

**F1-1 · Étiquettes verticales illisibles sur photo** (`src/styles/site.css:44-45`, `src/components/Cartouche.astro`, `maison.astro`, `carte.astro`)
- Preuve : captures `maison-d-00` et `carte-d-00` à 1440, identique à 1024. Contraste médian mesuré sous l'étiquette : « Chef-patron · François Duvivier » 2,4:1 (81 % des pixels sous 3:1) ; « La carte du moment » 1,4:1 (96 % sous 3:1).
- axe ne le voit pas (fond = image).
- Correction : fond plein sous l'étiquette (comme `.scene .cartouche__fil`) ou étiquette horizontale sous le cartouche, hors photo.

**F1-2 · Mot interne « Vedette » affiché** (`src/pages/carte.astro:37`, `fil="Vedette"`)
- Preuve : visible en vertical à droite du Menu Dégustation (1440) et sous le bloc en mobile (`de-vous-a-nous-item/m-02`) ; coupé derrière l'index collant au défilement (`carte-d-01` : on lit « TTE »).
- Correction : supprimer le `fil`, ou mettre un mot utile au client (« Menu »).

**F1-3 · Nom de rue tronqué sur le plan** (`src/pages/infos.astro:71`)
- Preuve : « RUE DE GRAND BR » (le texte dépasse le SVG de 17 px), `infos-d-03` et `infos-m-02`.
- Correction : recaler `x` ou réduire le corps. Le tracé (courbe, rue adjacente) n'a pas de source : le simplifier ou écrire « plan schématique ».

**F1-4 · La photo d'ouverture de l'accueil est mangée par le cartouche** (`src/pages/index.astro`, `.scene .cartouche` dans `site.css:99-112`)
- Preuve : recouvrement de la photo 31 % à 1440 × 900 et 44 % à 1024 × 700 ; à 1024 le plat, sujet de l'image, est en grande partie caché (`w1024-home`).
- Le titre casse mal : « TABLE DE / CHEF RUE / DE GRAND / BRY » à 1440 et 1920, six lignes à 320.
- Correction : cartouche plus étroit sur la photo (ou sous elle entre 900 et 1200 px), corps réduit, « rue de Grand Bry » insécable.

**F1-5 · axe sérieux `scrollable-region-focusable` sur l'accueil mobile** (`src/pages/index.astro:85`, `site.css:158`)
- Preuve : axe à 390 px, `.assiettes` défile (847 px pour 350) sans être atteignable au clavier.
- Correction : `tabindex="0" role="region" aria-label="…"`, comme `.enfilade` de la page maison.

**F1-6 · T-invente : « Dressé à la minute »** (`src/pages/index.astro:81`)
- Preuve : aucune mention dans `donnees.json`, `dossier.md` ni le texte du site client ; c'est une pratique de cuisine affirmée au nom du chef.
- Correction : titre factuel (« Dans l'assiette », « Quelques assiettes de la maison »).

### F2 (mineurs)

**F2-1 · « Au 42, côté jardin »** (`infos.astro:76`) : « côté jardin » n'est dans aucune source. Écrire « Au 42 de la rue de Grand Bry ».

**F2-2 · Prix des bulles donnés comme actuels** (carte, section 05) : les sept prix correspondent à la photo de l'ardoise, mais elle est sans date et `donnees.json` dit « prix à confirmer ». Ajouter « Prix relevés à l'ardoise, à confirmer ».

**F2-3 · Bloc des prix de l'accueil ambigu** (`index.astro`, dont ligne 53)
- « 22 € » et « 27 € » (suppléments vins) ont le même rang que « 45 € » et « 52 € » et se lisent comme des menus (`home-d-01`, `m-02`).
- « Prix sans vins, sauf sélection. » ne veut rien dire.
- Correction : « + 22 € » et « + 27 € » en second rang ; supprimer la phrase ou écrire « Vins non compris ».

**F2-4 · Menu Dégustation de la carte en un seul pavé** (`carte.astro:40`) : quatre services enchaînés avec « ou » et « · » (`carte-d-01`). Le site client sépare les services. Reprendre les quatre colonnes de l'accueil ou une liste par service.

**F2-5 · Badge « Signature » non sourcé** (`carte.astro:13`) : ni le site client ni le chef ne désignent le foie gras et le filet de biche comme signatures. Retirer.

**F2-6 · Affirmations sur la stabilité de la carte**
- `maison.astro:59` : « seul le Menu Dégustation garde sa forme ». Le site client place sous ce menu aussi « des changements peuvent survenir dans les préparations ».
- Accueil : « ce que vous lisez ici est la carte du moment » alors que la carte source n'est pas datée.
- Correction : reprendre la réserve du client, sans rien y ajouter.

**F2-7 · Largeurs intermédiaires et étroites**
- 768 px : « LA / CARTE », « LA / MAISON », « RÉSERVER · 071 47 47 / 03 » passent à la ligne (`w768-home`).
- 320 px : navigation sur deux lignes par entrée ; débordement horizontal de 4 px sur l'accueil (bloc Menu Dégustation, bord droit à 324).
- Correction : `white-space: nowrap`, en-tête mobile jusqu'à 900 px, `min-width: 0` et corps réduit à 320.

**F2-8 · Habillage générique et redondant**
- Sur-titre numéroté 01, 02, 03 au-dessus de presque chaque titre.
- Étiquettes verticales qui répètent le contexte (« Restaurant · De Vous à Nous » juste à côté de « De Vous à Nous · Montigny-le-Tilleul », « Montigny-le-Tilleul », « Réservation »).
- Correction : garder les numéros sur l'index de la carte seulement et retirer les étiquettes sans information.

### F3 (finitions)

- **F3-1** axe `landmark-no-duplicate-contentinfo` sur les 5 pages : `.pied` et `kyw-footer` sont deux `contentinfo` (`Base.astro`) ; faire de `.pied` un `div`.
- **F3-2** Réservation en ligne (RestoBookings, « en temps réel ») et « carte de vins très variée », présentes sur le site client, absentes du site ; JSON-LD sans jours d'ouverture. L'URL de réservation est inconnue : à signaler au client plutôt qu'à inventer.
- **F3-3** Carte à 1440 : « DESSERTS / ET / FROMAGES » sur trois lignes, « ET » seul (`carte-d-03`).
- **F3-4** Galerie de la maison : 3 photos sur 6 visibles à 1440 (3 222 px de large), la molette verticale fait défiler la page et il n'y a pas de flèches ; les terrasses passent facilement inaperçues. Ajouter deux boutons précédent/suivant.
- **F3-5** « Une maison de chef depuis 2005 » : la source date l'installation du chef à Montigny, pas la maison. Préférer « Un chef à Montigny depuis 2005 ».

## Ce qui est bien (à ne pas casser)

1. Les 10 suggestions, le Menu Dégustation, les suppléments et l'adresse, le téléphone et l'e-mail concordent avec `donnees.json` et le site client ; les jours d'ouverture sont cohérents entre pied de page et tableau, sans heures inventées.
2. Le cartouche issu de la couverture du menu, avec la palette laque, or, vert et crème, donne une identité propre au lieu, y compris sur la 404.
3. Socle technique sain : 0 erreur console, 0 requête en échec, 0 lien interne mort, CLS 0, aucun débordement à 390 px, lien d'évitement en premier, `noindex`, mention et logo KYW sur chaque page.

## Hypothèses

- « Dressé à la minute » est classé F1 et non F0 : formule éditoriale, pas une métrique, une récompense ou un témoignage inventé.
- La réservation par téléphone seul est acceptée faute d'URL RestoBookings dans le dossier.
