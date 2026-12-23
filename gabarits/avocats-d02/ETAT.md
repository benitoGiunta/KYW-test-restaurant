# État de `avocats-d02` « Phrase et réponse »

## Phase 1 (structure et contenu) : faite, build OK
- `DESIGN.md` (concept, système, wireframes), socle copié, paquet `gabarit-avocats-d02`, polices auto-hébergées (Sofia Sans Extra Condensed 700/800, Literata 400/400i/600).
- Données dans `src/data/site.ts` (contrat du socle + `memos` (111), `accroches`, `d02`). Chiffres d'expérience et Eurojuris neutralisés.
- Portraits 390x520 WebP ; van Helleputte 172 px (arche limitée à 14rem) ; Colot et Pierard en initiales.
- Pages : /, /matieres/, /matieres/[id] (9), /avocats/, /avocats/[id] (5), /honoraires/, /rendez-vous/, /contact/, /mentions/, 404 (22 pages).
- Build : `scripts/q.sh d02-build node scripts/build-site.mjs gabarits/avocats-d02`.

## Phase 2 (signature, art direction, mouvement) : faite, build OK, 0 erreur console
- **Signature** (`components/Phrase.astro`, `styles/base.css`, `motion/setup.ts`) : une seule variable CSS `--ouvre` (0 fermé, 1 écarté) sur `[data-phrase]` ; le CSS en tire l'écart des demi-lignes (`translate` des `.g`/`.d`) et la montée de l'arche (`translate` 40 %, `scale` 0,9 → 1, légende qui apparaît). Statique, sans JS et reduced motion : `--ouvre: 1` (phrase écartée). `html.motion` pose `--ouvre: 0` dès le premier rendu (aucun saut au chargement, titre et portrait peints).
- Bureau (≥ 768) : scène collante `.phrase__stage` (sticky, pas de pin GSAP) ; `.phrase` = 100svh + 120vh avec portrait (`.phrase--long`), + 60vh sinon ; scrub 0,6, ouverture sur 82 % de la course.
- Mobile : pas d'épinglage ; phrase 12,5vw centrée en haut, arche 70vw en bas de l'écran (initiales 52vw), elle monte de 16 % pendant que la phrase quitte l'écran (scrub, fin à « bottom 35% »). Écart assumé avec la leçon « à 390 px, côte à côte » : le cahier impose « phrase en 3 à 4 lignes 13vw, arche 70vw sous la phrase ».
- Typo : colonne centrale `--ecart-col` = 0,85 × arche + 2 gouttières (l'arche passe entre les mots sans les couvrir) ; taille = min(13vw, largeur de demi-ligne / (demi × 0,41 em), hauteur / lignes) : 109 px à 1440, 155 px à 1920, 96 px à 1280, 76 px à 1024, 60 px à 820. `lib/phrase.ts` : 4 lignes dès 53 caractères, pénalité aux fins de ligne sur un mot-outil (de, la, d'un…) et aux phrases finies en milieu de ligne.
- Entrée : les mots tombent ligne à ligne (`--chute` -0,45em → 0, intro, stagger 0,09) ; jamais masqués.
- Réponse : l'étiquette de matière `.reponse__tag[data-flip-tag]` part de la pilule (FLIP manuel : x, y, échelle, couleur) quand la réponse atteint 72 % de l'écran ; étapes en `data-reveal`. Tous les `h2.titre` (22) en `data-split="lines"`.
- Repos : le portrait de l'arche respire (scale 1 → 1,01, 3,2 s, yoyo).
- Transition de page : l'aplat blé monte en arche (border-radius 50 % / 34 % → 0), 0,8 s, puis se lève.
- Survols et focus par rôle : pilule (fond vert), étiquette de matière, boutons (`:active` 0,97), liste des phrases (vert + flèche qui avance, filet barré au clic), rangée d'arches (montée 0,5rem, nom souligné, aussi au focus).
- Retiré (« un accessoire ») : le suiveur de curseur du socle (`#cursor` ôté du layout). Pas de préchargeur (décision phase 1 maintenue).
- Contrôles (captures ciblées, port 4502, script `.shots/d02-p2/capture.mjs`) : aucune demi-ligne qui déborde à 820, 1024, 1280, 1440, 1920 ; `scrollWidth` = largeur à 390 et 1440 ; reduced motion = phrase écartée ; planches `.shots/d02-p2/d02-planche-*.png` (dont la planche à deux avec l'étalon leandra-isler).

## Phase 3 (QA) : faite (FICHE.md, RAPPORT.md, apercu.png)
Build OK, audit 0 FAIL, 404 sans violation axe. Reste : voir RAPPORT.md « Manque ».

## Révision 1 (JURY-1) : faite, build OK (voir REVISION-1.md)
- Arche jamais vide : `d02.portraits` (Honoraires Vranckx, Rendez-vous Laloux, Contact secrétariat, Mentions et Pénal équipe, 404 Fauconval). Photos en bichrome chaud (encre → craie), regénérées depuis `data/portfolio-avocats/client/photos/`.
- Phrases tronquées corrigées (circulation, voisinage, famille, pénal, protection juridique) ; « collaboratrice » ; Mercredi « bureau fermé ».
- Colonne `.cle` à droite (Honoraires, accueil, FAQ Matière) ; liste des phrases sur deux colonnes ≥ 1024 ; Matière : 4 situations voisines + lien.
- En-tête fixe qui se cache à la descente et revient à la remontée (`Header.astro`).
- Honoraires : provision (exemple), indemnité de procédure, aide juridique (exemple), contestation.
- Reste : portraits limités à 390 px de large par la source (netteté en 390) ; fiches Colot et Pierard en initiales ; lien FAQ en double (F3).

## Révision finale (revue de collection) : faite, build OK (voir REVISION-collection.md)
- Bureau : ouverture de la phrase jouée à l'arrivée, défilement qui la prolonge (`--ouvre` 1 → 1,12), scène collante +50vh / +30vh ; arche du hero 30vw (entière, 576 px de haut à 1440) ; taille de la phrase ajustée à la mesure (script de `Phrase.astro`) : couverture 80 à 93 %.
- `lib/phrase.ts` : plus de demi-ligne orpheline ni vide (0 sur 30 phrases).
- Barre « Rendez-vous » mobile : s'efface à la descente et quand un autre accès au rendez-vous ou le pied est visible.
- `apercu.png` régénéré.

## Pièges et points à vérifier
- Phrases longues (construction, 6 lignes) : demi-lignes d'un seul mot court (« DE », « OU DE ») ; lisible mais moins tenu que l'accueil. Une césure à la main par matière (`accroches`) serait mieux.
- Tablette portrait 820x1180 : phrase à 60 px, beaucoup de blé sous le texte ; à regarder en phase 3.
- Bouton « Rendez-vous » fixe : il passe sur la phrase pendant qu'elle sort de l'écran (bureau) ; vérifier qu'il ne couvre pas la nav entre 768 et 900 px.
- Le FLIP ne part que si la pilule est encore à l'écran ; sinon l'étiquette est simplement en place.
- `public/og.jpg` et `favicon.svg` sont encore ceux du socle.
- Placeholders marqués « exemple » : étapes et documents du rendez-vous, durée et coût, visio, disponibilités, assurance RC.
- Accueil : Me Bayet répond à la phrase circulation (cahier) ; la page matière circulation désigne Me de Fauconval (données). Pénal : aucun avocat désigné.
- `.logs/` et `.shots/` sont partagés : préfixe `d02-`.
- Rien n'est commité.
