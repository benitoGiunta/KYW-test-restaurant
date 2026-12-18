# Revue awwwards · Lunch Garden (Jambes) · passe 2
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : la journée d'ouverture 8 h 30 à 21 h 30 devient une « règle » horaire vivante (bandes Ontbijt / Pannenkoeken / soirs de deal, curseur à l'heure de Bruxelles) qui ouvre et ferme chaque page, sur un vert profond et un grand condensé crème. Inchangé depuis la passe 1.

Scores /10
- Design 8 : signature tenue sur 5 pages, étiquette d'heure désormais dégagée du texte (`lg-aw-r2-res-planche.png`, reservation 1440 et 390 px). F3 de la passe 1 non traités (hero 1440 x 900, photo mascottes sur noir).
- Usabilité 8 : l'état « ouvert maintenant » est juste les jours de fêtes (14 horloges simulées, voir F1-1 ci-dessous) ; 0 cible < 24 px, 0 débordement sur 15 cas page x largeur.
- Créativité 9 : inchangé, l'horaire comme objet graphique vivant.
- Contenu 8 : 0 fait faux, 0 invention ; les messages d'état nouveaux sont conformes à `donnees.json` (`horaires_feestdagen`) ; alts sans notes d'éditeur.
- Technique 7 : build à jour, 0 console, 0 requête en échec, mais CLS mobile 0,11 à 0,13 sur 3 pages sur 4 (> 0,05) et une violation axe `region` introduite par la correction du double `contentinfo`.

## Vérification des corrections annoncées (REVISION-1.md)
Fraîcheur : `dist/` (13:01) postérieur à `src/` (`find src public -newer dist/index.html` vide) ; mesures refaites par moi sur mon port (4781), `histoire/` et `reservation/` absentes du QA-revue2 donc mesurées ici.

| id | annoncé | constat | statut |
|---|---|---|---|
| F1-1 jours de fêtes | corrigé | Horloge simulée Europe/Brussels, texte `[data-etat]` et curseur « maintenant » : 25/12 12 h et 23 h 30 « fermé, réouverture demain à 8 h 30 » ; 24/12 17 h « fermé, réouverture samedi 26 décembre à 8 h 30 » ; 24/12 10 h « ouvert jusqu'à 15 h 30 » (curseur visible) ; 24/12 7 h 30 « fermé, réouverture aujourd'hui à 8 h 30 » ; 31/12 16 h « réouverture demain à 11 h » ; 1/1 9 h « aujourd'hui à 11 h » ; 1/1 12 h « ouvert jusqu'à 20 h » ; 1/1 20 h 30 « demain à 8 h 30 » ; mardi 22/12 12 h ouvert jusqu'à 21 h 30, 22 h 30 fermé. 14 cas, 0 écart avec `donnees.json:40` et `dossier.md:31` ; curseur masqué dès que fermé. | CORRIGÉ |
| F2-1 CLS mobile | corrigé accueil, partiel carte | CPU x4 + 4G lente, 2 passes, `layout-shift` avec `sources` : accueil 0,001 / 0,001 (OK). Carte 0,108 / 0,108 (annoncé 0,093 : pire), histoire 0,134 / 0,134, reservation 0,113 / 0,113. Cause mesurée (script de journalisation par image) : au passage `is-booted` (t ≈ 1,8 à 2,0 s) le découpage SplitText du `h1.entree__titre` fait passer son `offsetTop` de 109 à 95 px et sa hauteur de 387 à 401 px sur histoire (77 à 92 px sur carte), soit 14 à 15 px de décalage du titre ; la source du décalage est `div.wrap` (prev y 94, cur y 95). Le correctif `.entree__titre .split-line { padding-bottom: 0 }` (site.css:275) ne traite que le bas : c'est le haut (padding/marge de `.split-line` ou ligne de `line-height: 0,86` réinitialisée) qui bouge. | NON RÉSOLU (voir F2-1) |
| F2-2 deux contentinfo | corrigé | `grep -o "<footer"` : 1 par page (pied KYW) sur les 5 pages ; axe : `landmark-no-duplicate-contentinfo` disparu. Mais effet de bord : voir F2-2 ci-dessous. | CORRIGÉ avec régression |
| F2-3 espaces sécables | corrigé | grep `\d h \d\d` sur dist : 0 ; `innerText` de /reservation/ à 1440 et 390 : 0 heure en espace sécable ; titre « Chaque jour, 8 h 30 à 21 h 30 » non coupé (`lg-aw-r2-res-planche.png`). | CORRIGÉ |
| F2-4 alts avec notes | corrigé | `grep -ril "légende à confirmer" dist/lunch-garden/awwwards` : 0. | CORRIGÉ |
| F2-5 étiquette d'heure | corrigé (non capturé) | Chevauchement tag / texte de page (nœuds texte hors règle) mesuré à 360, 390 et 412 px sur reservation, histoire, accueil, carte : 0 recouvrement visible. Histoire 390 : bas du h1 à 496 px, haut du tag à 510 (14 px) ; 412 : 515 / 530 (15 px) ; reservation : tag nettement sous le chapeau. Le « hit 1966 » du script à 412 px est la boîte de ligne du Range, pas le tracé des glyphes (capture `lg-aw-r2-histoire-412.png` : aucun contact). | CORRIGÉ |

## Findings

### F1 (majeur)
Aucun. F1-1 est levé.

### F2 (mineurs)
**F2-1 · CLS mobile toujours > 0,05 sur carte, histoire et reservation** — carte 0,108, histoire 0,134, reservation 0,113 (accueil 0,001), identique sur deux passes, `layout-shift` source `div.wrap`. Preuve : journal image par image, histoire : t=855 ms `h1` offsetTop 109 / hauteur 387 / 0 `.split-line` ; t=1977 ms offsetTop 95 / hauteur 401 / 5 `.split-line`. Même chose sur carte (77 puis 92 px). Le décalage naît du découpage SplitText du titre des pages intérieures (`.entree__titre`, `data-split="lines"`), pas de la police (`font-display: optional` déjà en place, polices `loaded` à t=852 ms). Correction : comparer le `h1` avant et après découpage (`getComputedStyle(.split-line)` : padding-top, margin, line-height) et annuler le haut comme le bas (`.entree__titre .split-line { padding: 0; margin: 0 }` dans site.css:275), ou découper avant le premier rendu (SplitText dans un script bloquant, ou titre masqué par `visibility` jusqu'au découpage avec hauteur réservée). Critère : `layout-shift` cumulé < 0,05 à 390 px, CPU x4 + 4G, sur carte, histoire, reservation.
**F2-2 · Violation axe `region` (moderate) sur les 5 pages** — apparue avec le passage de `footer.pied` en `div.pied` : axe 4.x `region` sur 4 nœuds par page, à 1440, 390 et 360 px (15 cas sur 15) : `.regle--pied` (la règle du pied), `.pied__tel`, `.pied__adresse`, `.pied__bas`, c'est-à-dire téléphone, adresse et horaires hors de tout repère. Correction : `div.pied` devient `section.pied aria-label="Contact et horaires"` (`components/Footer.astro:6`), le pied KYW restant le seul `contentinfo`. Critère : 0 violation axe complet (hors `color-contrast` « à vérifier »).

### F3 (finition)
- **F3-1 à F3-6 de la passe 1** : non traités (hors périmètre de la révision), toujours valables ; F3-5 (dépôt de bilan / CIM Capital, « à confirmer ») à faire valider par l'humain avant présentation au restaurant.
- **F3-7** Message d'état généré en JS (`motion/journee.ts`) : « Il est 12 h à Jambes : c’est fermé » avec espace sécable avant « : » ; U+00A0 pour la typographie française (le reste du site l'utilise).

## Texte et exactitude
La révision n'a touché que des espaces insécables, des alts et le message d'état ; le texte extrait du `dist/` reste conforme à `donnees.json` et `dossier.md` (aucun fait nouveau, aucune donnée inventée, 0 tiret cadratin sur 4 pages). Mention « Maquette KYW, certaines données sont illustratives », logo KYW (1 par page), `noindex`, `lang="fr"`, un h1 : présents sur les 5 pages aux 3 largeurs.

## Mesures de contrôle (script maison, axe-core de node_modules, 5 pages x 1440 / 390 / 360 px)
Console 0 et requêtes en échec 0 sur 15 cas ; débordement horizontal 0 (scrollWidth = clientWidth, aucun nœud hors fenêtre) ; cibles < 24 px 0 ; un seul `footer` par page ; axe : seule violation `region` (moderate) ; LCP mobile CPU x4 + 4G lente : accueil 0,85 s, carte 2,22 s (paragraphe d'entrée, < 2,5 s). Contraste : les couleurs n'ont pas changé depuis la passe 1 (0 nœud insuffisant mesuré par canvas) ; les « à vérifier » d'axe (20 à 39 par page) n'ont pas été remesurés.

## Pourquoi pas PUBLIABLE
Le critère « 0 violation axe » n'est pas tenu à cause d'une violation moderate introduite par la révision, et le CLS mobile (> 0,05) reste hors seuil sur trois pages. Aucun F0 ni F1 : une passe de correction très courte (deux points CSS / HTML) suffit.

## Ce qui est bien (à ne pas casser)
1. La logique d'état par date : table d'exceptions partagée entre `site.ts` et `journee.ts`, messages « réouverture samedi 26 décembre à 8 h 30 » justes sur 14 horloges.
2. L'étiquette d'heure dégagée du texte à 360, 390 et 412 px sans casser la composition mobile.
3. La règle horaire et l'honnêteté du contenu (prix inconnus affichés comme tels, photos créditées « Lunch Garden »).
