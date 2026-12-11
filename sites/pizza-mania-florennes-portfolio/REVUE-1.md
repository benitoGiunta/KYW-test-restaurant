# Revue portfolio · Pizza Mania Florennes · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : une affiche de pizzeria de quartier en aplats rouge, jaune et vert, où la carte devient une pile de cartes colorées, avec la pizza signature « La Mania » qui se construit couche par couche au défilement jusqu'au prix de 15 €.

Méthode : `QA-revue1.md` et les planches annoncées étaient absents (pas de `summary.json`, `.shots/` ne contenait que les essais du constructeur). Mesures refaites dans un script maison (axe-core de `node_modules`, 5 pages x 2 largeurs, 15 largeurs de 360 à 1920 px sur `/carte/` et `/`), 69 captures dans `.shots/pm-r1/` (planches `pl-*.png`), texte extrait du `dist/` confronté à `donnees.json` et `dossier.md`. `dist/` plus récent que `src/` (`find -newer` vide). Prix : 40 pizzas et toutes les lignes de pâtes, accompagnements, desserts confrontés à `donnees.json`, 0 écart (les 15 « absents » sont des boissons dont le nom est normalisé : « Sprite Lemonade SLEEKCAN 330 ML » devient « Sprite 33 cl »). Pas de coquilles du client recopiées.

Scores /10
- Design 8 : identité forte et cohérente (aplats, ombres dures, zigzags, typo lourde), hero plein écran, mobile réellement recomposé (`pl-home390-a.png`) ; retranché pour la carte qui casse entre 1024 et 1280 px.
- Usabilité 6 : CTA Takeaway et téléphone partout, menu burger mobile fonctionnel (5 liens de 58 px), focus visible sur 14 Tab ; mais prix et titres coupés sur la page la plus utile (`/carte/`) à 1024-1280 px et en dessous de 430 px.
- Créativité 8 : « Ça s'empile » (pile de 5 couches synchronisée avec la liste et le prix) et « Le tour du monde » sont propres à ce restaurant, pas un gabarit générique.
- Contenu 7 : prix et carte exacts, aucune donnée client inventée (e-mail, histoire, équipe, note Google absents et signalés « non communiqués ») ; quelques formulations non prouvées (F2-3) et avis triés.
- Technique 6 : LCP mobile 1,05 à 1,11 s et bureau 1,07 à 1,14 s sous CPU x4 + 4G (2 passes), 308 Ko, 0 erreur console, 0 lien mort ; mais débordements masqués par `overflow-x: clip` sur `body` (scrollWidth = fenêtre, donc invisible pour shoot et audit).

## Findings

### F0 bloquant
Aucun. Build OK (5 pages), 0 erreur console, 0 requête >= 400, 0 image cassée, un seul `h1`, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3), mention « Maquette KYW, certaines données sont illustratives » et un seul `.kyw-footer__logo` sur chaque page, aucun tiret cadratin, JSON-LD `Restaurant` avec adresse, téléphone et 7 `openingHoursSpecification`, 404 designée avec `lang`, `title`, `h1`.

### F1 majeur
**F1-1 · Cartes de pizzas coupées de 1024 à 1280 px (carte et accueil).** Mesure par `Range.getBoundingClientRect()` de chaque titre, description et prix contre sa carte : cartes débordantes = 40 à 1024 px, 37 à 1100, 31 à 1200, 4 à 1280 et 1366 (`pm-r1-largeurs`, 0 de 1536 à 1920 hors bloc Mini Mania). Preuves : `pl-1024.png` (« TARTIFLETT », « VÉGÉTARIEN », « 12,50 € » et « 14,50 € » tronqués sous la carte voisine, pastille « VÉGÉ » coupée) et `vege-1280.png` (« VÉGÉTARIENNE » dépasse du cadre, « 12,50 € » touche le bord). Même défaut sur l'accueil à 1024 (`h1024-cartes.png` : prix « 14,50 € » à x = 1031 > 1024). Un portable 1024-1280 px ou une tablette en paysage est un cas courant. Correction attendue : les titres et prix des cartes se dimensionnent sur la largeur de la carte (`container-type: inline-size` + `clamp()` en `cqi`) ou passent à 2 colonnes entre 900 et 1300 px ; `min-width: 0` sur les enfants de grille, `overflow-wrap: anywhere` sur les h3 ; à 1440 px « VÉGÉTARIENNE » et « CAMPAGNARDE » touchent déjà le bord (`pl-carte1440.png`).

**F1-2 · `/carte/` sous 430 px : titres de rubriques et bloc Mini Mania coupés.** À 390 px : « LES GOURMANDES » perd son « S », « LES PRESTIGIEUSE(S) » et « LES ACCOMPAGNE(MENTS) » sont tronqués (`pl-c390.png`, 3 colonnes de droite ; Range 517 px > boîte 343 pour « accompagnements »). Le bloc « Mini Mania » s'étend de x = 41 à 448 sur 390 px : le texte « mozza… » est coupé et le prix « 8,90 € » est rogné après « 8,90 » (`c390-mini.png`). Le prix de l'offre enfant est donc illisible au téléphone. Aucun axe ni `scrollWidth` ne le voit (`body` en `overflow-x: clip`, scrollX = 0). Même défaut à 360, 430 px ; « Les accompagnements » dépasse aussi à 600 et 768 px. Correction : `font-size` des h2 en `clamp()` avec `overflow-wrap: anywhere` ou taille réduite sous 30 rem ; borner le bloc Mini Mania (`min-width: 0`, `max-width: 100%`, `grid-template-columns: minmax(0, 1fr)`) ; retirer `clip` de `body` en test pour que le défaut remonte.

### F2 mineur
**F2-1 · Contraste du petit texte (axe `color-contrast` serious, `home`).** Descriptifs de « Ça s'empile » même allumés : crème #f4eedf sur vert #1f8a4c = 3,78:1 à 14,4 px (`.is-on > small`, 5 nœuds, 1440 px). Ingrédients des cartes « tour du monde » à 12,48 px : 3,78:1 (crème sur vert) et 4,29:1 (encre sur rouge #e3352b), 6 nœuds à 1440 et 390 px. Correction : texte encre sur jaune pour ces blocs, ou vert plus foncé (>= 4,5:1 avec #f4eedf demande un vert d'environ #167a41 ou plus sombre), ou taille >= 18,66 px en graisse 700. Le correctif de la passe QA (`.lead` en 700) ne couvre pas ces cas.

**F2-2 · `aria-prohibited-attr` encore présent.** `strong[data-empile-prix]` (accueil, 1440 et 390 px) porte un `aria-label` sur un `strong` sans rôle. Le RAPPORT annonce ce défaut corrigé pour SplitText seulement. Correction : `role="img"` sur le `strong`, ou `aria-label` sur le conteneur nommé, ou texte masqué visuellement.

**F2-3 · Textes non prouvés par le dossier, non marqués « illustratif » sur la page.**
- « Même carte, mêmes prix, pour la livraison comme pour l'emporter » (accueil et `/commander/`) : le dossier ne dit rien des prix à emporter. Retirer ou marquer.
- « Sur Takeaway.com, en choisissant « à emporter » » : procédure déduite (règle commune : une procédure est une invention).
- « La pizza arrive chez vous, entre 17h30 et 22h » : les heures de livraison ne sont pas données, seules les heures d'ouverture le sont (le dossier note aussi zone et frais de livraison inconnus).
- Descripteurs de couches de « Ça s'empile » : « la base, sur la pâte », « sur toute la pizza », « étalé en tranches », « en rondelles », « finis à la crème balsamique ». Le dossier donne seulement la liste d'ingrédients de la Mania ; le RAPPORT déclare le plat SVG placeholder mais la page ne porte aucune mention « illustratif » à cet endroit.
- Badges « végé » (4 plats : Parmigiana, Margherita, Végétarienne, 4 fromages) et « épicé » (3 plats) : absents de `donnees.json`, déduits des ingrédients. Une étiquette alimentaire fausse a un coût réel (le parmesan et certains fromages ne sont pas toujours végétariens) : retirer ou marquer « à confirmer ».
- « pizzas aux fromages belges comme le Maredsous » (`/avis/`) : le dossier dit « pizzas au Maredsous » ; le pluriel est une extrapolation.

**F2-4 · Avis triés et citations réécrites (`/avis/`).** `donnees.json` contient 6 extraits dont 2 négatifs (28/10 : « 2 hrs d'attente pour 2 pizzas » ; « livreur arrive à 19h39 avec une commande incomplète »). Le site en montre 4, tous positifs, sous « Quatre extraits parmi les avis récents », sans dire que le choix est partiel, et il corrige la casse, l'orthographe et la ponctuation à l'intérieur des guillemets (« Pizzas délicieuses et bien garnies. Idem… » pour « pizza délicieuses et Bien garnies. idem… » ; « d'hab. » pour « d'hab »). La note 4,5/5 sur 92 avis et les dates sont exactes. Correction : libellé « extraits choisis » et citations fidèles ou marquées « (corrigé) ».

### F3 finition
- **F3-1 Répétition des horaires.** Sept cartes identiques « 17h30 → 22h00 » (4 + 3 colonnes avec une case vide à 1440, 7 cartes empilées sur près de 1 300 px à 390), puis la même plage dans la pastille d'en-tête, la phrase « Tous les jours, de 17h30 à 22h », `/commander/` et le pied de page. Une seule ligne « Tous les jours » avec le jour courant en évidence dirait pareil. Formats incohérents : « 17h30 → 22h00 » (cartes) contre « 17:30 à 22:00 » (pied).
- **F3-2 Plan schématique.** Le bloc « Place Baurain / ICI, N° 3 » est un dessin, pas une carte ; rien ne le dit (`pl-home1440-b.png`, dernière vignette). Ajouter « plan schématique » ou un lien vers une vraie carte.
- **F3-3 Éléments non allumés de « Ça s'empile ».** Avant le défilement, items à opacité 0,32 soit 1,5 à 1,57:1 (axe au chargement) ; transitoire, accepté par le RAPPORT, tous à 100 % en reduced motion (mesuré : 0 texte masqué, 0 item éteint).
- **F3-4 Landmark.** Depuis le passage du pied en `<div>`, axe note `region` (modéré) sur `.footer__adieu` et `.footer__cols` hors de tout repère. Envelopper dans `<section aria-label="Coordonnées">`.
- **F3-5 CLS 0,047 à 1440 px** (2 passes, limite 0,05) : la pastille d'ouverture change de texte et décale la navigation (`P.pastille`, `NAV.nav`). Réserver une largeur fixe à la pastille.
- **F3-6 320 px.** « Choisissez », « Commandez » (190 à 210 px) dépassent leur boîte de 144 px dans les étapes de `/commander/` et de l'accueil.
- **F3-7 Taille.** Ingrédients des cartes « tour du monde » à 12,48 px.
- **Quoi** : la carte reprend aussi le point d'attention du dossier : le dimanche reste « à confirmer » (Facebook : lundi-samedi), signalé sur la page, c'est correct.

## Ce qui est bien (à ne pas casser)
1. La signature « Ça s'empile » : pile de 5 couches, liste qui s'allume et prix 15 € qui n'arrive qu'au dernier état, tenue dans l'écran à 1440 et 390 px, entièrement visible en reduced motion.
2. Le hero et le mobile : titre plein écran, bandeau défilant, composition 390 px recomposée (pizza sous le texte), menu burger à 5 liens de 58 px, pastille d'ouverture lue en heure de Bruxelles.
3. Hygiène technique : LCP ~1,1 s, 308 Ko, 0 erreur console, 0 lien mort (4 pages internes, Takeaway, Facebook, site actuel, KYW), noindex, JSON-LD complet, focus visible sur chaque arrêt de Tab, carte exacte (40 pizzas, aucun écart de prix).
