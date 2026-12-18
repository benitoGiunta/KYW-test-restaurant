# Revue legacy · Thaï Café Forest (Sabai Sabai) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (avant DESIGN.md) : un site sombre, ardoise et orange, qui vend d'abord le lunch à 20 € en très gros, puis la carte, les horaires et le groupe, sur 2 pages (accueil, carte) plus une 404 ; fidèle aux données, sobre, sans invention.

Scores /10
- Design 7 : hero net (« 20 € » en display condensé, photo de Pad Thai pleine hauteur, `d-01-hero`), hiérarchie claire, grain discret ; mais ton monocorde (aucune section claire ou pleine image), grille des horaires peu lisible (F2-2).
- Usabilité 8 : réservation dans la nav, le hero et la clôture ; onglets de la carte, menu popover et saut au contenu fonctionnent (testés à 390 px : `aria-expanded` passe à true, menu fermé après clic, onglet Plats affiché) ; 0 débordement, focus visible (`k-01-focus`).
- Créativité 6 : le prix comme titre est une vraie idée, le reste est un enchaînement connu (split, switcher, rail, lignes) ; peu de signature au-delà de l'accueil.
- Contenu 8 : 100 plats et prix identiques au dossier (script de comparaison : 0 écart sur 96 noms distincts, 0 donnée inventée, `ph` = 0), adresse, téléphone, e-mail, horaires, réservation et réseaux conformes à `donnees.json` ; quelques formulations à ajuster (F2-1, F3-1, F3-2).
- Technique 7 : build OK, 0 erreur console, 0 requête en échec, 0 lien interne mort (32 liens testés sur 3 pages, voir note F3-6), axe 0 violation sur accueil, carte et 404 du site ; CLS mobile 0,113 (F2-3), polices Google externes (F2-4).

## Vérifications faites
- Build `dist/sabai-sabai/legacy/` (3 pages) : exit 0 (QA-revue1.md). Serveur local lancé sur le port 4619 pour les contrôles ciblés, terminé en fin de tâche.
- `meta robots noindex`, `lang="fr"`, un seul `h1`, title et description uniques, OG complet, favicon, canonical, JSON-LD `Restaurant` (adresse, téléphone, horaires), saut au contenu, mention « Maquette KYW, certaines données sont illustratives » et logo KYW (`kyw-signature`) : présents sur accueil, carte et 404.
- sloplint (genre atmospheric) rendu via URL : 0 FAIL, 1 WARN (92 mots sur un écran à y = 1450). Un premier passage sur fichiers locaux donnait 12 FAIL qui viennent de la CSS non chargée en `file://` : sans valeur, écarté.
- Erreur de lecture dans QA-revue1.md : la capture « 404 » du dossier `404/` n'est PAS la 404 du site. C'est la page racine du dépôt (« Page introuvable » claire, sans nom de restaurant) servie par le serveur statique pour une URL manquante ; la violation axe `color-contrast` et les 2 survols sans effet qui y figurent ne concernent pas ce site. La vraie `404.html` du site (en production, Vercel la sert via la route `/$1/$2/404.html`) a été recapturée : 0 erreur, 0 requête en échec, 0 violation axe, survols OK, focus visible, saut au contenu en premier arrêt de tabulation.
- QA-revue1 indique « lien d'évitement en premier : non » : faux négatif de l'heuristique, le lien « Aller au contenu » est bien le premier arrêt (`k-01-focus`, liste des arrêts de la 404 recapturée).

## Findings (triés par gravité)
Aucun F0, aucun F1.

### F2 (majeurs mineurs : à corriger)
- **F2-1 · Texte, ambiguïté de prix** · `src/pages/index.astro:71` (note sous la carte en extraits) : « Prix sur place. Carte complète, boissons comprises : menu.thai.cafe. » se lit « boissons comprises dans le prix ». Preuve : `d-03-scroll`. Correction : « Carte complète avec les boissons : menu.thai.cafe. Prix sur place, emporter et livraison peuvent différer. » (le dossier dit que les prix sur place et à emporter diffèrent).
- **F2-2 · Horaires illisibles et répétitifs** · `src/components/Schedule.astro` et `page.css` : sept cases identiques « 12 H 00 À 22 H 30 », en capitales très espacées (le « h » devient un « H » qui se lit comme un chiffre ou une lettre de plus) et coupées sur deux lignes à 1440 px (`d-06-scroll`) ; l'audit signale la phrase répétée 7 fois. Correction : une seule ligne « Tous les jours, de 12 h 00 à 22 h 30 » (grande, sans capitales forcées sur « h »), avec le marqueur « Aujourd'hui » conservé, ou 7 cases sans retour à la ligne et sans `text-transform` sur l'heure.
- **F2-3 · CLS mobile 0,113 sur l'accueil** (seuil 0,05) ; desktop 0,059 (`home/report.json`, `vitals`). Non reproduit en local sans réseau externe (0,000 sur mon contrôle), donc la cause probable est le changement de police Google (`display=swap`, Sofia Sans Extra Condensed puis Barlow) sur les titres en display. Correction : héberger les polices en woff2 sous-ensemble dans le site, `preload` de la police des titres, `size-adjust` sur la police de repli ; remesurer (`shoot.mjs` accueil mobile).
- **F2-4 · Polices Google chargées depuis un tiers** · `src/layouts/Base.astro:41-43` : 2 préconnexions et une feuille `fonts.googleapis.com`, 5 fichiers TTF, 455 Ko (audit). Correction : même action que F2-3 (woff2 locaux, 2 graisses par famille) ; supprime aussi une dépendance externe au rendu (le sloplint hors ligne n'a pu rendre les vraies polices).
- **F2-5 · Page carte sur mobile : le sommaire occupe tout le premier écran** · `m-01-hero` de `sabai-sabai-item/` : titre puis ~13 liens de catégories empilés, les premiers plats arrivent après plus d'un écran. Correction : sommaire en ligne défilante horizontale (pastilles) ou `<details>` replié « Aller à une catégorie », sticky sous l'en-tête.
- **F2-6 · Cibles tactiles < 24 px** : liens du pied de page (téléphone, e-mail, Facebook, Instagram, TikTok, La carte) à 19 px de haut, lien `menu.thai.cafe` à 17 px (mesure Playwright à 390 px) ; 8 cibles signalées sur desktop par le rapport. Correction : `padding-block` des liens du pied de page pour atteindre 24 px minimum (idéalement 32 px).

### F3 (finition)
- **F3-1 · Faute de ponctuation héritée de la source** · `src/data/carte.json:291` et `:297` : « Masaman, Panang , Kio Wan » (espace avant la virgule) et « currys: » sans espace avant les deux-points ; visible sur `carte/` (m-03-scroll). Écart déjà présent dans `donnees.json`, à corriger dans le site.
- **F3-2 · Note de production visible** · `src/components/Foot.astro:21` : « Photos de la salle et de la façade : à fournir. » lit comme une note interne. Garder une mention de crédit (« Photographies des plats : carte en ligne de Thaï Café ») et laisser le manque dans la mention Maquette KYW.
- **F3-3 · Affirmations du groupe non attribuées** · `src/pages/index.astro:88` (« produits frais, bio et sans pesticides » depuis vingt ans) et `src/data/site.ts:36` (« La première chaîne de restaurants thaïlandais de Belgique ») : ce sont des formules de sabaisabai.be (vérifiées dans `site-actuel/infos.json`), présentées comme des faits. Ajouter « selon le groupe » comme pour le « 22 adresses selon son site » et les 5 millions de boîtes KioBox.
- **F3-4 · Téléphone** : 02/888.80.80 est le numéro central de la chaîne (dossier, `manques`) ; le site le signale entre parenthèses, bien, mais le bouton « Appeler » de la clôture (`Close.astro:13`) n'a pas cette précision. Acceptable pour une maquette ; à confirmer avec le client.
- **F3-5 · 404 et méta** : la 404 du site porte le JSON-LD `Restaurant` complet et un canonical `…/404/` (`dist/…/404.html`) ; retirer les deux de la 404. Le `h1` de l'accueil (« Le lunch thaï, 20 € ») ne contient pas le nom du restaurant (présent dans `<title>` et la nav) : acceptable.
- **F3-6 · URL absolues de production** : canonical et `og:image` pointent vers `https://kyw-test-restaurant.vercel.app/sabai-sabai/legacy/…` (404 en local, normal avant publication) ; à vérifier après publication.
- **F3-7 · Pas d'état de chargement ni `:active`** sur les boutons (sloplint, REFLEX) : détail, sans effet bloquant.

## Ce qui est bien (à ne pas casser à la révision)
1. Le hero « Le lunch thaï, 20 € » : une idée de contenu propre à ce restaurant, un seul appel à l'action, photo du Pad Thai bien cadrée sur 1440 px et 390 px.
2. L'exactitude des données : 100 plats, prix, horaires, adresse, liens de réservation et réseaux conformes au dossier ; aucune note, avis ou récompense inventés ; limites assumées (numéro central, boissons non reprises).
3. La robustesse technique : 0 console, 0 requête en échec, 0 axe sur les trois pages, onglets au clavier (flèches, Home, End), menu popover, reduced-motion sans texte caché, noindex, mention et logo KYW partout.
