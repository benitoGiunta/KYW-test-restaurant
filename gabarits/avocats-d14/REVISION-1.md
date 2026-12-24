# Révision 1 · avocats-d14 « Le fil à deux voies »

Entrée : `JURY-1.md` (A_REVISER, 2 F1). Corrections faites dans le système du gabarit (tokens, EB Garamond/Karla,
vert bouteille + corail, route 3-4vw). Vérifié par captures ciblées (port 4541, `dist/` reconstruit,
captures dans le scratchpad `d14/shots/`), mesures `getBoundingClientRect` et `grep`. Pas de QA complète.

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | F1 · grille du hero à 33 px | **fait** | `.fourche__scene` définit `--marge: max(var(--gutter), (100% - 76rem) / 2)` ; titre, note et aparté s'y alignent. Mesure 1440 : logo 112, titre 112, note 112, aparté droit 1328 = bord droit du bouton Rendez-vous 1328. Page famille : titre 112, fil d'Ariane 112. |
| 2 | F1 · double titre de la page matière + 9 liens à virgules | **fait** | Le nom de la matière est un surtitre **dans** le h1 (`<span class="fourche__kicker">Droit de la famille<span class="sr"> : </span></span>Comment divorcer ?`) ; plus de second titre d'affiche. Les 9 liens deviennent un fil d'Ariane « Matières / Droit de la famille ▾ » avec liste dépliable (`<details>`, page courante marquée d'un filet corail), sur les 9 pages matières. Mesure : 1 h1, texte « Droit de la famille : Comment divorcer ? ». Captures 1440 (fermé/ouvert) et 390. |
| 3 | F2 · marche entre tronc et fourche | **fait** | `route__jonction` redessinée : l'évasement 43 → 58 commence à x 500 et atteint 58 px à x 598, avant le départ des voies (x 600) ; le bout droit des voies ne dépasse plus. Capture zoomée 480-740 × 380-580 : tracé continu, aucune marche. |
| 4 | F2 · pastilles muettes + liens 14 px (rendez-vous, honoraires, avocats) | **fait** | `Route.astro` : pastille, libellé et détail dans un seul `<a class="jalon">` ; libellé EB Garamond 20-24 px ; survol : pastille vert foncé qui avance de 10 px sur la route et grossit, trait vert tiré sous le libellé ; focus clavier = même trait. Jalons sans lien : même serif. Captures `/rendez-vous/` (survol), `/avocats/`, `/honoraires/`, `/matieres/penal/`. |
| 5 | F2 · sous le pli de l'accueil | **fait** | Intertitres de « Ce que le cabinet fait pour vous » en serif 22-26 px ; `ul.liste` sans puces natives, petit jalon corail du système (toutes les pages) ; colonnes alignées en haut ; grille des matières `cards--3` = 3 × 3 (2 col. < 900 px, 1 col. < 600 px). Capture 1440 : 9 cartes en 3 rangées, pas d'orpheline. |
| 6 | F2 · « Les autres fils » en rectangles plats + divorce répété | **fait** | Le panneau Divorce (2 rectangles) est retiré : la fourche est déjà le hero. Restent Créance impayée (ouvert par défaut) et Fin de bail ; chaque onglet porte sa petite forme en SVG (suite : route droite à 3 jalons ; cas : même tracé de fourche que le hero, réduit), grisée quand l'onglet n'est pas choisi ; trait d'onglet tiré au survol. Capture 1440. |
| 7 | F2 · mobile : peigne et rail collé au titre | **fait** | 390 px : la route descend du titre avec 24 px d'air (marge 48 px, rail -24 px), la première voie s'en détache par une courbe (rayon 34 px), la seconde termine la route par une courbe ; la voie non choisie passe en brume avec son raccord (`:has`). L'animation `bande` garde les raccords (clip-path étendu vers le haut). Captures accueil et famille à 390 ; `scrollWidth - innerWidth` = 0 à 360 et 390. |
| 8 | F2 · survols manquants | **fait** | Logo : trait vert tiré dessous ; « Exposer ma situation » (aparté du hero) : flèche qui avance de 8 px ; onglets : trait tiré. L'onglet « Divorce » cité n'existe plus (n° 6). Capture survol du logo. |
| 9 | F2 · « collaborateur » pour 4 avocates | **fait** | `src/data/site.ts` : 4 × `"role": "collaboratrice"` (Bayet, van Helleputte, Colot, Pierard) ; visible sur `/avocats/`. |
| 10 | F3 · 404 contraste, ancres sans focus, lien de saut | **fait en partie** | Contraste : `.kyw-footer__note` passe à `--c-muted` #55605c sur #fbfbf9 (≈ 6,3:1), mesuré sur `/404.html`. Ancres `#voie-accord` / `#voie-juge` : supprimées avec le panneau Divorce. Lien de saut : **non fait, faux positif** : « Aller au contenu » est déjà le premier élément du `<body>` ; la règle `skipLinkFirst` de `shoot.mjs` ne reconnaît que `skip|#main|#content` dans le libellé (anglais). |
| 11 | F3 · phrases répétées, « Tout le mode de calcul » collé | **fait en partie** | Espacement : `.apres-table` (marges) sous le tableau. Phrases répétées sur les pages matières : non traité (ce sont les réponses des FAQ du cabinet affichées dans le fil puis dans « Questions et réponses » ; plus d'une ligne). |

## Mesures après passe

- Build : `node scripts/build-site.mjs gabarits/avocats-d14` OK, 17 pages (`.logs/d14-rev-build.log`).
- 0 erreur console sur les pages capturées (accueil, famille, pénal, rendez-vous, avocats, honoraires, 404).
- Débordement horizontal : 0 à 360 et 390 (accueil, famille).
- Hauteur de l'accueil à 390 : 8 052 px ; le panneau Divorce retiré la fait baisser, aucun contenu ajouté.

## Reste pour le jury 2

- Doublon visuel léger sur les pages matières : « Droit de la famille » dans le fil d'Ariane puis en surtitre.
- Pénal (5 jalons à questions longues) : libellés serif sur 4-5 lignes entre 1100 et 1440 px, à juger.
