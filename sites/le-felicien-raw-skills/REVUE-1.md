# Revue raw-skills · Le Félicien · passe 1

Verdict : **A_CORRIGER** (F0 : 0, F1 : 4, F2 : 10, F3 : 6)

Lecture en une ligne de l'idée du site : la couverture dessinée de la carte d'automne devient le site (papier crème, vert, doubles filets, croquis de la salle), pour une brasserie de grands classiques.

Base : `QA-revue1.md` et ses planches (accueil, carte, 404) ; mesures ciblées sur les 5 pages du `dist/` (maison, infos et le vrai `404.html` n'étaient pas capturés ; la « 404 » de la planche QA est la réponse brute de `serve.mjs`).

## Scores /10
- Design : 7. Système cohérent sur 5 pages ; pénalisé par les photos floues, le h1 de `maison` et le croquis mal cadré.
- Usabilité : 7. 0 lien interne mort, filtre et index de carte fonctionnels, contenu visible sans JS et en reduced motion ; 12 rubriques sur 13 fermées, défilement latéral au chargement de l'accueil.
- Créativité : 7. La couverture de la carte est un vrai point de départ ; les sections suivent ensuite le même patron (surtitre, titre, bloc).
- Contenu : 7. 68 lignes de carte conformes à `donnees.json` (0 écart de nom, prix ou description), horaires et JSON-LD conformes ; jargon « lignes », suggestions sans plats, titre d'infos vide.
- Technique : 7. LCP 0,8 à 1,3 s et CLS 0 (390 px, DPR 3, CPU x4, 4G lente, 1 passe), 0 erreur console ; débordement horizontal et `sizes` faux.

## Findings

### F1
**F1-1 · Débordement horizontal au chargement de l'accueil** · `src/styles/mouvement.css:20`, `src/pages/index.astro:62`
Preuve : avant tout défilement, `scrollWidth` = 326 (à 320), 367 (360), 398 (390 tactile), 783 (768), 1044 (1024), 1306 (1280), 1958 (1920) ; `scrollTo(100,0)` déplace bien la page (26 px à 1280). Cause : `main figure:not(.est-vu) img { scale: 1.04 }` sur le bandeau panoramique pleine largeur, dont la figure est en `overflow: visible`. Disparaît en reduced motion et après révélation : `CONTROLE.md` (R22, « ne se reproduit pas ») mesurait trop tard.
Correction : `overflow: clip` sur `.bandeau-photo` (ou sur `main figure`), puis remesurer sans défiler.

**F1-2 · Photos agrandies et floues** · `src/pages/carte.astro:57`, `index.astro:24` et `:63`, `maison.astro:26`
Preuve (pixels écran / pixels du fichier chargé, `object-fit: cover`) : jambonneau de la carte x2,07 sur bureau DPR 1 et 2 (fichier 800x222 pour un cadre 612x459) ; salle d'ouverture à 390 DPR 3 x2,73 (1600x813 pour 390x740) ; panorama à 390 DPR 3 x1,98 (accueil et maison). Cause : `sizes` calé sur la largeur alors que le cadre recadre une source 3,6:1 ou paysage en 4:3 ou portrait.
Correction : recadrer des fichiers dédiés à l'import (jambonneau et panorama 4:3, salle en portrait via `<picture media>`), avec `sizes` adaptés.

**F1-3 · Titre d'ouverture peu lisible sur la photo** · `src/pages/index.astro:94` (dégradé .15 / .25 / .78)
Preuve (fond échantillonné texte masqué, encre papier) : à 390, la première ligne « Une brasserie » a un contraste médian de 2,5:1 (1,6:1 sur les 5 % les plus clairs), sous 3:1 ; surtitre « Suarlée · Namur » 1,8:1 sur ses zones claires, chapeau 3,4 à 3,8:1 ; à 1440, h1 1,7 à 2,5:1 devant le pilier et le bar. Visible sur les captures d'ouverture 768 et 390.
Correction : voile nettement plus dense derrière le bloc texte (au moins .55 dès la hauteur du surtitre), ou photo cadrée avec une zone calme sous le titre.

**F1-4 · Le h1 de « La maison » ressemble à un bug d'affichage** · `src/pages/maison.astro:78-80`
Preuve : à 1440 et 390, deux pavés plats de largeurs inégales suivent les lignes du titre, plus clairs que le papier grainé et à cheval sur la photo (marche d'escalier visible).
Correction : retirer le fond du `span` et la remontée négative de la photo, ou un seul cartouche rectangulaire cadré comme les autres filets.

### F2
**F2-1 · « 1 ligne », « 12 lignes » dans la carte** · `carte.astro:87` et `:162`. Vocabulaire de tableur, y compris dans l'annonce du filtre. Correction : « plats », « boissons » ou aucun compteur.
**F2-2 · Carte presque entièrement fermée** · `carte.astro:86`. Au chargement seule « Plats · viandes » est ouverte (12 lignes sur 68), les entrées sont cachées. Correction : tout ouvrir au moins sur bureau, sinon entrées et plats.
**F2-3 · « Les suggestions de la semaine » sans une seule suggestion** · `carte.astro:37-48`. Deux prix seulement, sans dire où lire les plats. Correction : lien vers la source réelle (Facebook ou page suggestions du client).
**F2-4 · Ligne « Croquette de crevettes grises » cassée** · `index.astro:15`. À 1440 le nom tient sur 3 lignes face au prix « 13 € (2 pièces) / 21 € en plat » ; à 390 la composition diffère des quatre autres. Correction : prix sur une ligne dédiée à toutes les largeurs.
**F2-5 · « Boulets à la liégeoise maison » suivi de « maison, avec frites »** · `index.astro:16`. Correction : « frites ».
**F2-6 · Croquis de l'accueil mal cadré** · `index.astro:70`. La couverture portrait recadrée en 4:3 laisse deux doubles traits verticaux orphelins à gauche et à droite (bureau et mobile). Correction : exporter le dessin seul.
**F2-7 · Titre d'« Infos » sans sens et adresse répétée** · `infos.astro:17`. « Avenue d'Ecolys, midi et soir » n'informe pas ; l'adresse complète revient deux fois dans la page et une troisième au pied. Correction : « Horaires, accès et réservation », une occurrence hors pied.
**F2-8 · Faux plan** · `infos.astro:52-56`. Quadrillage sans rue avec un point et des coordonnées : lu comme une carte qui n'a pas chargé. Correction : carte statique réelle (attribution OSM) ou suppression au profit des deux liens d'itinéraire.
**F2-9 · Les mêmes visuels reviennent d'une page à l'autre** : panorama (accueil et ouverture de « La maison »), tartare (accueil et carte), couverture dessinée (accueil, carte, infos). Correction : un visuel d'ouverture propre à « La maison », le croquis sur deux pages au plus.
**F2-10 · Un surtitre encadré de filets au-dessus de presque chaque titre** (4 sur l'accueil, 5 sur maison, 5 sur infos, 3 sur la carte) : le motif devient mécanique. Correction : le garder à l'ouverture de page, le retirer des sections dont le titre se suffit.

### F3
**F3-1** Meta descriptions trop longues : accueil 161, maison 173 caractères.
**F3-2** `landmark-no-duplicate-contentinfo` (axe) sur les 5 pages : pied du site `.pied` et `kyw-footer` sont deux `<footer>` de premier niveau. Correction : passer `.pied` en `div`.
**F3-3** Formules non étayées ou creuses : « la même grande salle », « La couverture de la carte dessine le lieu tel qu'il est » (`index.astro:75`). « Nouvelle équipe » (`maison.astro:13`) s'appuie seulement sur « nouvelle dynamique et une équipe » du site client.
**F3-4** « Carte d'automne · 2026 » figé au pied de toutes les pages (`components/Pied.astro:10`) : à lier à l'édition de la carte, il périmera vite en 2027.
**F3-5** En-tête mobile sur deux rangées (92 px, collant) ; à 320 px « Réserver une table » et le surtitre passent à la ligne, `scrollWidth` 326 (voir F1-1).
**F3-6** Carte mobile : la couverture réduite en vignette (cadre 322x181, `contain`) est illisible ; la masquer ou lui donner sa hauteur.

## Ce qui est bien (à ne pas casser)
- Identité tirée du matériau du client (couverture, filets, vert, logo), tenue jusqu'à la 404 « Cette page n'est pas à la carte ».
- Carte complète et exacte, filtre et index qui fonctionnent, lisible sans JS.
- Socle technique propre : noindex, mention et logo KYW sur 5 pages, JSON-LD avec horaires, 0 erreur console, 0 lien interne mort, pages légères (165 à 305 Ko sur mobile).

## Non vérifié
Liens externes (réservation, réseaux, presse) non ouverts ; survols et transitions non remesurés (QA : 0 cible couverte) ; LCP en une seule passe.
