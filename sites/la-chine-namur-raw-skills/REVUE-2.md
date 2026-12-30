# Revue raw-skills · La Chine · passe 2

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 1 · F2 : 1 · F3 : 10)

Les 13 corrections annoncées par REVISION-1.md tiennent sur le build (dist du 30/12, 17:27, postérieur à la révision). Restent un chevauchement non vu en passe 1 et une coupure typographique.

Lecture de l'idée : la table ronde à plateau tournant et la carte numérotée organisent tout le site.

## Scores /10
- Design : 7,5. Palette et jetons tenus sur les 5 pages ; index en arc qui mord sur la carte entre 961 et 1100 px.
- Usabilité : 7,5. Recherche, ancres et index réparés ; « n° 74 » reste sans résultat.
- Créativité : 7,5. Couronne, plateau et carte numérotée viennent de ce restaurant.
- Contenu : 8. 104 noms et prix conformes à `donnees.json` (0 écart), 14 plats et 7 choix de menus piquants conformes aux 21 « ● » du site client, menu Ti Pan complet.
- Technique : 8. 5 pages x 1440/1024/768/390/320 : 0 débordement de page, 0 erreur console, 0 violation axe ; 22 liens internes, 0 mort ; CLS 0, LCP mobile 1,0 à 1,1 s (QA).

## Corrections de la révision 1

| id | état | mesure de contrôle |
|---|---|---|
| F1-1 | tient | boeuf = bœuf = 11 plats, crevettes = 17, placeholder « canard, scampis, 74… » |
| F1-2 | tient | 320, 390, 768, 959 px : titre à 182 px, visible, par ancre et par l'index |
| F1-3 | tient | sélection : n° 93, 25,00 €, photo du nid |
| F1-4 | tient | 14 marques dans la liste (n° identiques au client), 5 + 2 dans les menus, légende |
| F2-1 | tient | « 1 », « 7 », « 46 », « 74 », « 145 » = 1 plat |
| F2-2 | tient | « canard » puis Potages, « potage » puis Canard : champ vidé, volet ouvert, titre visible |
| F2-3 | tient | disque 320 à 1440 px : « Ven. et sam. jusqu'à 23 h 30 », texte dans le disque |
| F2-4 | tient | n° 75 et 86 réduits au complément, n° 93 sans doublon |
| F2-5 | tient | 8 choix du Ti Pan |
| F2-6 | tient | en-tête : dragon seul + « La Chine » |
| F2-7 | tient | « la famille Chen » (captures) |
| F2-8 | tient | axe 390 px : 0 violation ; contour de focus 3 px sur les deux listes |
| F2-9 | tient | accueil : n° 30 (10,50 €) et n° 24 (10,00 €), liens vers `carte/#entrees` |

## Findings

### F1
- **F1-1 L'index en arc recouvre la liste des plats entre 961 et 1100 px.** `src/styles/site.css:133-137` et `src/pages/carte.astro:17-18` (décalage `--x` jusqu'à environ 26 rem dans une colonne de 4/12). Mesure à hauteur 800 px : recouvrement maximal de 53 px à 961, 31 px à 1024, 5 px à 1100, 0 à partir de 1152. « Vermicelles de riz » s'imprime sur le jeton 145 et le nom du plat ; « Potages » touche aussi la liste. Largeur d'un iPad en paysage. Antérieur à la révision, non vu en passe 1. Correction : borner `--x` à la largeur de la colonne (par exemple `min(var(--x), …cqi)`) ou supprimer l'arc sous 72 rem.

### F2
- **F2-1 « -10 % » coupé en fin de ligne.** `src/data.js:52` et les phrases qui le reprennent : sur Horaires et accès, au bloc « Réserver une table », « -10 » finit la ligne et « % » ouvre la suivante, à 1440 comme à 390 px (`infos` en captures de fenêtre). Correction : espace insécable avant « % » partout, et signe « − » comme le client.

### F3
- « Menu à 26,50 € » et « Menu à 29,50 € » répètent le prix affiché juste au-dessus (non traité).
- La maison : photo d'ouverture rognée par la vague brune, 390 et 1440 px (non traité).
- La maison : jetons « 80 » et « 00 » décoratifs (non traité).
- La maison : « 2000 … ouvre chaussée de Louvain », l'adresse d'origine n'est pas prouvée (non traité).
- Accueil : au survol le plateau tourne mais montre toujours le canard à l'orange (non traité, code inchangé).
- Accueil : la liste « Numéros des plats signatures » n'a que des éléments `aria-hidden`, `src/pages/index.astro:25` (non traité).
- Horaires et accès : plan dessiné sans mention « schéma » (non traité).
- À 320 px, le nom de l'en-tête passe sur deux lignes (« La / Chine »).
- Carte : « n° 74 », écriture employée par le site lui-même, donne « Aucun plat ne correspond » ; `src/motion.js`, retirer le préfixe « n° » avant le test numérique.
- Carte à 1440 px : `.selection` et `.menus` ne défilent pas mais prennent chacune un arrêt de tabulation ; poser `tabindex` seulement quand `scrollWidth > clientWidth`.

## Ce qui est bien
- La carte complète : 104 plats exacts, piment lisible en texte et pictogramme, recherche tolérante, ancres qui tombent sous l'index au téléphone.
- L'accueil : assiette, jetons numérotés, cinq plats avec prix et « Réserver une table » dès le premier écran.
- Sobriété technique : aucun débordement de 320 à 1440 px, aucune violation axe, horaires avec jour courant.

## Méthode et hypothèses
- Planches de QA-revue2 pour accueil et carte ; `/maison/`, `/infos/` et la vraie `404.html` du site capturées par script ciblé. La violation de contraste que QA-revue2 signale sur « la 404 » ne se reproduit pas sur `la-chine-namur/raw-skills/404.html` (0 violation) : hypothèse, le QA a mesuré la 404 racine.
- WARN de l'audit « robots.txt et sitemap absents » : faux, les deux fichiers sont dans `dist/`.
- Liens externes non testés en ligne ; reduced motion et survols non rejoués (code de mouvement inchangé hors filtre).
