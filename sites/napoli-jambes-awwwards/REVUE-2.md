# Revue awwwards · Pizzeria Napoli Jambes · passe 2
Verdict : A_CORRIGER (0 F0, 0 F1, 1 F2, 6 F3)

Lecture en une ligne de l'idée du site : une pizzeria qui se choisit par son diamètre, « Trente ou cinquante », avec un disque 30/50 cm, en beige carton, vert sapin, rouge tomate, titres condensés (inchangé depuis la passe 1).

Scores /10 (preuves) :
- Design 8 : système intact, aucune régression visuelle (planches 1440 et 390 des 4 pages, hero avec réserve du numéro encore lisible sous les CTA).
- Usabilité 8 : commander reste à deux clics ; téléphone désormais assorti d'une réserve ; page Commander cohérente avec le dossier (en ligne, livraison, emporter).
- Créativité 8 : concept 30/50 cm conservé.
- Contenu 7 : 143 prix sans écart ; invention « porte de Namur » et procédures téléphone/paiement retirées ; reste une virgule parasite (F2-5) et les fautes d'origine (F3).
- Technique 9 : build identique au `dist/` du site, 0 erreur console et 0 requête en échec (5 pages x 1440/390), 0 violation axe (complet, 2 positions de défilement, 10 cas), 0 débordement de page, LCP mobile 1 276 ms (accueil) et 1 824 à 1 836 ms (carte) sous CPU x4 + 4G lente en 2 passes, CLS 0,002 et 0, reduced-motion 0 texte caché.

Méthode et fraîcheur : `QA-revue2.md` absent (l'agent captures n'a rien produit) ; `.shots/` date d'avant la révision (22:54) et n'a pas été réutilisé. `find -newer` vide sur `src/` et `public/` par rapport à `dist/` (01:14, identique à `dist/napoli-jambes/awwwards/` : `diff -rq` vide). Mesures propres sur le port 4763 (serveur tué) : axe-core complet, console, requêtes, débordement, cibles, balises, extraction du texte du `dist/`, prix de la carte confrontés à `donnees.json` (143 contre 143, 0 écart), captures 1440 et 390 des 4 pages.

## Vérification des corrections annoncées par REVISION-1
| id | verdict | preuve |
|---|---|---|
| F1-1 | confirmé | texte du `dist` : 0 « Votre commande » ; « 143 références » (accueil, carte, a-propos), Boissons « 20 références », Pâtes « 21 » (valeur légitime) ; 143 prix = 143 de `donnees.json` |
| F1-2 | confirmé, avec une régression (F2-5) | 0 « porte de Namur », 0 « par téléphone / au téléphone / en appelant », 0 « Paiement » ; page Commander : « En ligne », « Livraison », « À emporter » (livraison et emporter documentés dans `dossier.md` l. 23 et 45) ; « Réservation de table : Non » conforme à « Aucune réservation de table » |
| F2-1 | confirmé | 1 seul `<footer>` par page, axe : plus de `landmark-no-duplicate-contentinfo` |
| F2-2 | confirmé | « Numéro à confirmer, relevé dans les annuaires publics. » sous le CTA du hero (accueil) et dans le pied des 5 pages ; contraste rgb(84,69,47) sur beige, 14 px |
| F2-3 | confirmé | 20 libellés de boissons propres (« Coca-Cola 33 cl », « Fanta orange 1 L »), 0 « Soft drink / SLEEKCAN / Lemonade » ; prix inchangés |
| F2-4 | confirmé | 0 espace sécable avant « : » dans le texte visible (92 nbsp sur la carte, 6 a-propos, 3 commander, 2 accueil) ; la réserve annoncée sur les méta-descriptions est exacte et sans effet visible |

## Findings

### F2 (mineur)
- **F2-5 · Typographie · Virgule parasite avant le deux-points, introduite par la révision.** `src/pages/a-propos.astro:10` : « …Jean Materne, à Jambes,&nbsp;: emporter ou livraison, le midi comme le soir. » rendu « à Jambes, : emporter » sous le h1 de a-propos (visible sur la planche mobile et desktop). Correction : « Avenue du Bourgmestre Jean Materne, à Jambes&nbsp;: emporter ou livraison, le midi comme le soir. » (supprimer la virgule après « Jambes »). Seul cas trouvé par la recherche `[,;.]\s*[:;?!]` sur les 5 pages.

### F3 (finitions, non bloquants)
- **F3-1** Avis de l'accueil : hauteurs de cartes inégales (non retraité, non revérifié).
- **F3-2** Accueil et a-propos mobile : grands vides de 150 à 250 px sous le chapeau avant « Deux ronds, un choix » (planche mobile, a-propos) ; à resserrer.
- **F3-3** « Moeleux au chocolat » et « carpaccio de boeufs » conservés à la carte et à l'accueil alors que a-propos écrit « moelleux » : incohérence visible ; corriger « Moelleux » et « bœuf » (prix inchangés).
- **F3-4** `og.png` inchangée (capture du haut de l'accueil coupée), à recadrer.
- **F3-5** Méta-description de a-propos : « Ce que l'on sait de la maison, sans rien inventer. » parle du processus, pas de la pizzeria ; celle de Commander : « à emporter avenue du Bourgmestre… » lourde. Reformuler.
- **F3-6** Libellés de boissons encore hétérogènes : « Eau pétillante 1L » / « Sprite 1 L », « 50cl » / « 33 cl », « Red bull », « Oasis Tropical » sans contenance (la donnée d'origine n'en donne pas). Uniformiser l'espace avant l'unité et la casse. Sur la page Commander, deux boutons « Commander en ligne » côte à côte (cartes En ligne et Livraison) font doublon.

### Faux positifs écartés
- 3 « débordements » de la carte à 390 px (liens « Salades », « Desserts », « Boissons » à droite > 390) : barre d'onglets `nav.sauts` en `overflow-x: auto` voulue (scrollWidth 737 pour 390 de largeur, liens focusables, axe sans `scrollable-region-focusable`), pas de débordement de page (scrollWidth 390).
- « needs review » contraste d'axe (93 à 350 nœuds, 1440) : tous sur textes en reveal ou fonds pilotés par le défilement ; aucune violation confirmée, contraste du texte de réserve vérifié par les couleurs calculées.
- `404` : vraie page `404.html` mesurée (title « Boîte vide », h1, lang fr, noindex, mention, 1 logo).

## Ce qui est bien (à ne pas casser)
1. Le concept 30/50 cm et la page Commander clarifiée : trois cartes En ligne, Livraison, À emporter sans procédure inventée.
2. Exactitude : 143 articles, 0 écart de prix, JSON-LD Restaurant avec adresse, téléphone et 12 plages d'horaires.
3. Robustesse : 0 console, 0 requête en échec, 0 débordement, un seul `<footer>`, un seul logo KYW, mention et noindex sur chaque page, LCP mobile < 1,9 s sous contrainte.
