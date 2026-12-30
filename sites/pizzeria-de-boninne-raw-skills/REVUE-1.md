# Revue raw-skills · La Dolce Vita (Boninne) · passe 1

Verdict : A_CORRIGER (F0 : 0 · F1 : 1 · F2 : 7 · F3 : 6)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la maison comme une pizza qu'on découpe en parts (médaillon à huit secteurs, roue des familles, puces en triangle), dans le noir et or du logo.

Scores /10 :
- Design : 7. L'ornement du logo, le bord festonné et les parts forment un système tenu (planches accueil et carte), avec une seule photo pour tout le site.
- Usabilité : 5,5. La recherche de la carte ne filtre pas (F1-01) et la roue mobile n'a que des chiffres romains.
- Créativité : 7. La roue des familles et la 404 « Il manque une part » sont propres au lieu.
- Contenu : 5,5. Les 86 lignes de carte et les prix sont justes, mais la page « La maison » est mince et répétitive et du jargon de chantier est visible.
- Technique : 6. 0 erreur console, 0 lien interne mort (24 liens), LCP mobile 1,0 s et CLS 0 (QA), mais filtre cassé et débordement à 320 px.

Vérifié sans écart : noms, prix et descriptions des 86 lignes contre `donnees.json` (7 écarts apparents, tous la mention « (nouveau) » retirée de la description), adresse, téléphone, horaires, réseaux, JSON-LD `Restaurant`, titres et descriptions uniques, `noindex`, mention et pied KYW, aucun texte caché en mouvement réduit ou sans JS. Aucun avis, récompense ou métrique inventé.

## Findings

### F1-01 · F1 · La recherche de la carte ne masque aucune ligne
- Où : `src/styles/site.css:163` (`.ligne { display: grid }`) écrase l'attribut `hidden` posé par `src/pages/carte.astro:109`.
- Preuve (1440 et 390) : « truffe » donne 4 lignes correspondantes, 82 avec `hidden`, mais 35 affichées (toutes les lignes des 4 familles gardées). Capture ciblée : sous « truffe », on lit Bolognaise, Jambon crème, Napoli.
- Aussi : « creme » et « oeuf » donnent 0 résultat (pas de repli des accents ni de la ligature) ; « pâtes » donne 0 (le nom de la famille n'est pas cherché). Après une saisie faite en bas de liste, les résultats ou « Aucun plat ne correspond » restent au-dessus de la fenêtre (premier résultat à -2412 px à 1440, -724 px à 390).
- Sans JS, le champ s'affiche quand même : `.index__filtre { display: flex }` (`site.css:148`) écrase aussi `hidden`.
- Correction : ajouter `[hidden] { display: none !important }` ; normaliser requête et `data-texte` (NFD sans diacritiques, `œ` en `oe`) ; inclure le titre de la famille dans `data-texte` ; après saisie, ramener le début des résultats sous la barre collante. Vérifier en comptant les lignes affichées, pas l'attribut.

### F2-02 · F2 · La roue oublie les Bières et renomme les Softs
- Où : `src/pages/carte.astro:23-24` (`familles.slice(0, 8)`, `i === 7 ? 'Boissons'`).
- Preuve : la roue affiche « VIII Boissons » qui mène à `#softs` ; la barre dit « VIII Softs » puis « IX Bières » ; le chapeau annonce « Neuf familles, ... jusqu'aux bières » (l. 18). La neuvième famille n'est pas dans la roue.
- Correction : soit « VIII Boissons » regroupe réellement Softs et Bières (un seul bloc, chiffres cohérents partout), soit la roue passe à neuf secteurs.

### F2-03 · F2 · Sur mobile, la roue n'est qu'un cadran de chiffres romains
- Où : `src/styles/site.css:280` (`.roue__nom { display: none }`).
- Preuve : capture `m-01-hero` de la carte : « I » à « VIII » sans aucun nom ; les liens ont pour nom accessible « I », « II »… ; cibles 48x20 px (QA). La roue occupe presque tout le premier écran.
- Correction : garder un nom accessible (masquage visuel, pas `display:none`), agrandir les cibles à 44 px et afficher une légende ou le nom de la part visée ; sinon rendre la roue décorative et réduite, la barre des familles faisant la navigation.

### F2-04 · F2 · Barre collante mobile : le titre de la famille visée passe dessous
- Preuve (390) : clic « VIII » dans la roue, le résumé « Softs » arrive à y=148 alors que la barre collante descend à y=190 ; le titre est coupé (capture ciblée). En-tête 76 px, barre 114 px, navigation basse 51 px : 241 px sur 844 (29 %) sont pris par le chrome.
- Correction : `scroll-margin-top` égal à en-tête + barre sur `.famille` en mobile ; compacter la barre (champ de recherche replié ou non collant).

### F2-05 · F2 · Débordement horizontal à 320 px
- Preuve : `scrollWidth` 347 sur la carte (cause : `.roue__med`, `.medaillon__coupes` en `inset: -6%`, `site.css:61`) et 362 sur `404.html` (rinceaux et médaillon de `.perdu__med`), donc aussi un léger débordement à 360 px sur la 404.
- Correction : `overflow-x: clip` sur `.roue` et `.perdu` (ou tailles en `min(..., 100%)`). Revérifier à 320 et 360.

### F2-06 · F2 · Jargon de production visible par le client final
- `src/pages/carte.astro:16` : « Carte sur place · 86 lignes ». Attendu : « 86 plats et boissons ».
- `src/pages/infos.astro:22` : « Formulaire de réservation du site actuel ». Attendu : « Réserver par le formulaire en ligne » (même URL).

### F2-07 · F2 · La page « La maison » ne raconte pas la maison
- Où : `src/pages/maison.astro:10-44`.
- Preuve (planche maison 1440 et 390) : liste de huit puces qui reprend les quatre points de l'accueil et se redit (« Four à bois traditionnel », « Pizzas cuites au feu de bois », centre « Four à bois & recettes maison »), puis le slogan présenté comme une citation (déjà sous le titre de l'accueil et au pied), puis un titre sur le temps de cuisson des gratinés. Aucune photo.
- Correction : supprimer la fausse citation, fusionner les puces redondantes, remplacer par un bloc ancré (12 ans à Boninne, four à bois, pâte à pousse lente, photo du four marquée illustrative). Ne rien inventer sur les fondateurs.

### F2-08 · F2 · Une seule photo pour tout le site
- Preuve : seule `four-pizza.webp` (médaillon de 340 px à l'accueil) ; carte, maison et infos n'ont aucune image de nourriture ou de lieu. Le dossier demande des photos libres marquées illustratives quand le client en a moins de quatre.
- Correction : ajouter deux ou trois photos libres (pâte, four, salle ou plat), `placeholder: true`, et montrer la photo existante en plus grand.

### F3-09 · F3 · Texte générique
« Le savoir-faire en huit parts » (`maison.astro:22`), « Ce que la maison sert en premier » (`index.astro:35`, rien n'est « servi en premier »), « La maison a ses pages Instagram et Facebook. » (`infos.astro:73`). « Ambiance familiale… conviviale » est répétée entre accueil et maison, et le trio La Dolce Vita / Tartufata / Pistache entre accueil et carte.

### F3-10 · F3 · Plan : le mot « Boninne » est traversé par la route et touché par le repère
`src/pages/infos.astro:53` (`text x="80" y="86"`). Remonter le libellé d'une dizaine d'unités.

### F3-11 · F3 · Photo probablement de stock sans marquage propre
`photos/index.json` dit « marquer illustrative » pour `histoire.jpg` ; seul le pied de page général le couvre. Ajouter `placeholder: true` dans les données.

### F3-12 · F3 · Logo d'en-tête illisible
Vignette raster d'environ 64 x 50 px : « BONINNE » fait quelques pixels de haut (captures 1440 et 390). Utiliser le mot-symbole seul, ou agrandir.

### F3-13 · F3 · Deux pieds de page au premier niveau, petites cibles
axe (toutes les pages) : `landmark-no-duplicate-contentinfo` (`footer.pied` + pied KYW ; sur maison, `blockquote > footer`). Liens du pied et téléphone hauts de 19 px (QA). Passer `.pied` en `div` ou englober les deux dans un seul `footer`, sans surcharger le paquet KYW.

### F3-14 · F3 · Réflexes de gabarit
Un membre du titre en couleur (« à Boninne »), surtitres en capitales répétés au-dessus ou sous les titres. Le titre de l'accueil mord sur le bas du médaillon à 1440 et cache le bas de la pizza : descendre le titre d'environ 24 px.

## Ce qui est bien (à ne pas casser)
1. Le vocabulaire visuel tiré du logo (rinceaux, médaillon doré, bord festonné, parts numérotées), noir et or sans palette générique.
2. La carte complète et exacte en HTML (86 lignes, prix conformes), en familles repliables, bien plus lisible que les PDF du site actuel.
3. Les infos pratiques : numéro en très grand, horaires et jours fériés clairs, bouton d'appel partout, 404 dessinée et cohérente.
