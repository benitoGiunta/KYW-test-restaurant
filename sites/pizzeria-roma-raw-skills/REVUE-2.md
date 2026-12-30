# Revue raw-skills · Pizzeria Roma · passe 2

Verdict : **PUBLIABLE** (F0 : 0, F1 : 0, F2 : 3, F3 : 10)

Lecture en une ligne de l'idée du site : la pizzeria du Colisée, où l'arcade romaine sert de système (ouverture, deux tailles en « arène », zones de livraison en arches).

## Scores /10

- Design : 7. L'ouverture ne chevauche plus la photo et « À l'affiche » montre des pizzas ; l'arc des zones de livraison barre encore deux noms.
- Usabilité : 8. Téléphone partout, menu net, « œuf » et « bœuf » trouvés ; les résultats de recherche arrivent hors de l'écran.
- Créativité : 6,5. L'arène 33 et 50 cm est propre au lieu ; surtitres, I, II, III et slogans restent génériques.
- Contenu : 8. Zones de livraison exactes, récit ramené à la source, fautes signalées corrigées.
- Technique : 8,5. 0 erreur console, 0 lien interne mort, axe 0 violation (5 pages à 1440, 1024, 390, 320), aucun débordement ; CLS de la carte à 0,06 à 0,09 sur ordinateur bridé.

## Corrections annoncées par REVISION-1 (toutes vérifiées)

| Id | État | Mesure |
|---|---|---|
| F1-1 surtitre sur la photo | corrigé | bas de l'arche / haut du surtitre : 360x640 337/349, 375x667 347/359, 390x844 442/517 |
| F1-2 livraison | corrigé | « 12 quartiers et communes dès 2 plats, 4 communes de plus dès 3 plats », conforme à `donnees.json` ; metas à jour |
| F1-3 orthographe | corrigé | moyonnaise, copaux, pinon, Pates, mais, boeuf, oeuf : 0 occurrence dans le texte servi |
| F1-4 chapitre III | corrigé | « Puis le Covid » : seuls les faits de la source |
| F2-1 titre sur le produit | corrigé | texte à droite de l'arche : 1440 612/644, 1024 435/467 (arche/texte) |
| F2-2 photos « À l'affiche » | corrigé | deux photos de pizzas, à la hauteur de la liste à 1440 |
| F2-3 vignette carpaccio | corrigé | retirée |
| F2-4 recherche « œuf » | corrigé | « œuf », « Œuf », « oeuf » : 10 ; « bœuf », « boeuf » : 1 (390 et 1440) |
| F2-5 menu mobile | corrigé | voile et filet visibles ; Échap ferme (390, 768, 844) |
| F2-6 hauteur d'ouverture | corrigé | fin à 650 (1366x650), 768 (1024x768), 720 (1280x720), 900 (1440x900) |

Reste connu, confirmé : l'ouverture dépasse de 28 px à 360x640, 15 px à 375x667 (79 px à 320x568), sans contenu utile masqué.

## Findings

### F2 mineurs (défauts présents avant la révision, non vus en passe 1)

**F2-1. L'arc des zones de livraison barre des noms.** Infos, à 1440x900 et 768x1024 : le trait de l'arche intérieure traverse « Salzinnes » et « Champion » (capture ciblée et mesure géométrique). Où : `src/styles/site.css:208-210` (`.anneaux__cercle--2`, liste en `max-width: 34rem` sous un arrondi complet). Correction : réduire la largeur de la liste (environ 28rem) ou augmenter le `padding-top` de l'arche intérieure.

**F2-2. La carte saute au chargement sur ordinateur.** CPU x4 et réseau lent, deux passes à 1366x650 : CLS 0,060 ; 0,066 à 1440x900 ; 0,091 à 1024x768 (seuil 0,05). Tout le contenu sous l'ouverture descend de 132 px vers 0,9 s : le champ de recherche, caché jusqu'au script (`carte.astro:92`, `boite.hidden = false`). Nul à 390 et sans bridage. Correction : réserver la place du champ (`visibility: hidden`) ou le révéler par un script en ligne avant le premier rendu.

**F2-3. La recherche ne montre pas ses résultats.** Après « œuf », seul le compteur change à l'écran : « Deux nouvelles pizzas » (sans œuf) reste affiché et le premier résultat est à y=1504 pour un écran de 844 (y=1376 pour 900). Où : script de `carte.astro:95-112`. Correction : masquer le bloc des nouveautés tant que le champ est rempli.

### F3 finitions

Nouveaux :
- **F3-1.** Téléphone en paysage (844x390, 667x375) : le premier écran ne montre que la photo et la barre « Commander » ; le h1 commence à y=350 et 342.
- **F3-2.** Tablette 1024x1366 : la moitié haute de l'ouverture est vide (l'arche commence à y=766).
- **F3-3.** Carte : « broccolis » (et le nom « Broccoli ») à côté de « brocolis » ailleurs ; « mozza fraiches en tranche » (en tranches).
- **F3-4.** Accueil : l'alt de la photo 10 dit « dans son carton », la pizza est sur une assiette (texte repris de `photos/index.json`).
- **F3-5.** La maison : « Une pizzeria romaine à Namur » n'est pas dans la source (le nom rend hommage à Rome) et peut se lire « pizza à la romaine ».

Repris de la passe 1, non traités (hors périmètre de la révision) :
- **F3-6.** Titre et paragraphe collés (« Une pizza pour soi… »).
- **F3-7.** Surtitres répétés, I, II, III décoratifs, promesses en quatre slogans.
- **F3-8.** « Nouveauté » sur la Salsiccia à faire confirmer par le client.
- **F3-9.** Infos : les cercles concentriques évoquent une carte non chargée.
- **F3-10.** « × » sur les rubriques ouvertes de la carte.

## À confirmer avec le client

La reprise du service en salle après le Covid : la page « Sur place » du site actuel la présente sans la dater.

## Méthode et limites

QA-revue2.md et ses trois planches (accueil, carte, 404 brute du serveur), puis scripts ciblés sur les 5 pages (dont `404.html` réel), 16 tailles d'ouverture, menu, recherche, arène, LCP et CLS bridés (LCP 0,9 à 1,8 s). Pas de reconstruction : build du QA (exit 0). Mention, pied KYW et `noindex` présents. Serveur arrêté par son PID.

## Ce qui est bien (à ne pas casser)

1. L'ouverture deux colonnes : pizza entière, titre lisible, téléphone visible, tient dans l'écran sur portable.
2. La carte : 94 plats en HTML, recherche tolérante aux ligatures, rubriques repliées au mobile.
3. L'arène 33 et 50 cm et les zones de livraison chiffrées depuis les données.
