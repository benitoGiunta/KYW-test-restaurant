# Revue awwwards · Grains de Folie · passe 3
Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 3 F3)

Lecture en une ligne de l'idée du site : un traiteur dont les pages se déroulent comme une soirée minutée de 16:00 à 00:00, avec une horloge qui avance au défilement, des lignes horaires pour les cinq formules et une aiguille sur la feuille de route du hero ; beige, noir et orange brique, grande typographie, photos de service très cadrées (idée inchangée depuis la passe 2, non relue dans DESIGN.md).

Base : `dist/` (09:22) postérieur à `src/` et `public/` (`find -newer` vide) ; captures de `QA-revue3.md` (09:29) postérieures au `dist/`, réutilisées (planche accueil lue en entier : bureau, transitions, mobile m-01 à m-06 ; la « 404 » du QA reste la réponse brute de serve.mjs). Le QA ne couvre que accueil, carte et 404 : mesure maison par script (axe-core de `node_modules`, console, requêtes, débordement, balises, cibles, 5 pages x 1440/390/360 px, défilement par pas de 300 px), planche PIL de 4 bandes mobiles, LCP/CLS CDP CPU x4 + 4G lente en 2 passes, Tab, reduced-motion, 158 liens internes confrontés aux fichiers du `dist/`. Serveurs propres 4851 (PID 18227) et 4852 (PID 19152), arrêtés par `kill`.

## Vérification des corrections annoncées (REVISION-2)

| id | statut | preuve |
|---|---|---|
| F1-1b horloge en bande | **confirmé** | `.horloge` mesurée : `position: fixed`, 48 px de haut, pleine largeur (1440, 390, 360) sur 5 pages. Planche des bandes (accueil 390 à y = 900, 1500, 2700, 4200 : 17:06, 17:51, 19:20, 21:11) : horloge seule dans la bande, filet bas net, contenu coupé par une arête horizontale, plus aucun mot tronqué par une boîte au milieu du texte. Les « lignes coupées » du script (2 à 15 par cas) sont ce défilement sous une barre fixe, sans titre ni bouton effacé en son milieu. Au retour du focus, marque et Menu réapparaissent (opacité 1, 390 et 1440 px). |
| F2-1 phrase fautive | **confirmé** | `dist/histoire` : « …du Domaine de Béronsart au Château-fort de Feluy. » (point). La redite en bas de page est retirée ; les concepts d'hiver ne sont plus cités qu'une fois (section 2022), « ferme de Mehaignoul, à Meux » conforme au dossier. |
| F2-2 comptoir répété | **confirmé** | `grep -o comptoir dist/.../reservation/index.html` : 1 occurrence (le pied). |
| F2-3 cibles < 24 px | **confirmé** | script : 0 lien ou bouton < 24 px sur 15 cas (5 pages x 3 largeurs), « Accueil / Formules / Histoire / Devis » compris (le QA en voyait encore 1 sur sa « 404 » brute : réponse de serve.mjs, la vraie `404.html` donne 0). |
| F3-1 liens de formules mobile | **confirmé** | `.index a.n` : 0 cible < 24 px à 390 et 360 px. |

## Scores /10
- Design 7 : concept et palette intacts, la bande d'horloge est propre et assume le thème (planche bandes) ; photos de service fortes ; pas de nouvelle idée visuelle par rapport à la passe 2.
- Usabilité 8 : 0 violation axe sur 15 cas (2 positions de défilement chacun), 0 cible < 24 px, focus visible, marque et Menu réapparaissent au focus, devis honnête (formulaire qui n'envoie rien, dit).
- Créativité 7 : minutage tenu sur les 5 pages, aiguille de repos visible, horloge qui rythme la lecture sans masquer de mot.
- Contenu 8 : faits conformes à `donnees.json` et au dossier, 0 prix, avis ou horaire inventé, réserves visibles (portraits, adresse et téléphone, date, horaires d'exemple), 0 tiret cadratin.
- Technique 8 : 0 erreur console, 0 requête en échec, scrollWidth = fenêtre sur 15 cas, 158 liens internes 0 mort et 0 ancre cassée, LCP mobile 2208 et 2212 ms (CPU x4 + 4G), CLS 0, reduced-motion 0 texte caché (accueil, histoire), build OK (QA).

## Findings
Aucun F0, F1 ni F2.

### F3 finition (non bloquants)
- **F3-a** `histoire` : « Les Serres d'Hiver » est cité dans deux paragraphes consécutifs (`site.ts:61` puis `:62`). Correction : dans le second, écrire « Le site cite aussi Le Cocon d'Hiver à la ferme de Mehaignoul, à Meux » ou « un second concept d'hiver ».
- **F3-b** Portraits de `histoire` étirés (288 → 319 px à 1440), serre de faible définition venant du site client (déjà noté en passe 2, `reservation`/`histoire` non retouchés).
- **F3-c** Mobile, bas de `histoire` : demi-colonne vide sous le paragraphe « L'équipe choisit avec vous… » (déjà noté F3-3 en passe 2, non vérifié à nouveau ici faute de capture de cette page ; à contrôler si une passe suit).

## Vérifié sans défaut (passe 3)
- Mention « Maquette KYW, certaines données sont illustratives », un seul logo KYW, un seul `footer`, `noindex` (conforme au prompt), `lang="fr"`, un `h1` : présents sur 15 cas sur 15.
- Liens externes : `www.grains-de-folie.be`, `www.openstreetmap.org`, `kyngroup.be`, `kyw-test-restaurant.vercel.app` ; aucun outil de réservation ni réseau inventé.
- Axe : 0 violation, y compris `landmark-no-duplicate-contentinfo`, `region`, `scrollable-region-focusable` et `color-contrast` (la violation « 404 » du QA vient de la réponse brute de serve.mjs).
- Le `audit.mjs` du QA : 0 FAIL ; ses 2 WARN (robots.txt, sitemap) sont les faux positifs connus sous `base` (`robots.txt`, `sitemap-index.xml` présents dans `dist/`).

## Ce qui est bien (à ne pas casser)
1. La bande d'horloge pleine largeur : lecture propre, concept du minutage préservé.
2. L'honnêteté du contenu : réserves visibles, aucune donnée inventée, phrases d'histoire datées « selon son site ».
3. L'accessibilité mesurée : 0 axe, cibles de 24 px, régions défilantes focalisables, un seul contentinfo.
