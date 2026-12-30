# Revue raw-skills · La Chine · passe 3

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 12)

Les 2 corrections annoncées par REVISION-2.md tiennent sur le build (dist du 30/12, 17:43).

Lecture de l'idée : la table ronde à plateau tournant et la carte numérotée organisent tout le site.

## Scores /10
- Design : 8. L'index en arc ne mord plus sur la carte ; arc complet à 1440, presque plat à 961.
- Usabilité : 8. Aucun recouvrement ni débordement ; « n° 74 » reste sans résultat (code inchangé).
- Créativité : 7,5. Couronne, plateau et carte numérotée viennent de ce restaurant.
- Contenu : 8. Remise typographiée comme chez le client ; prix et plats inchangés depuis la passe 2 (0 écart alors).
- Technique : 8,5. 5 pages x 1440/1024/390/320 : 0 violation axe, 0 erreur console, 0 débordement ; 22 liens internes, 0 mort ; CLS 0, LCP mobile 1,0 à 1,1 s (QA-revue3).

## Corrections de la révision 2

| id | état | mesure de contrôle |
|---|---|---|
| F1-1 arc sur la liste | tient | bord droit des liens (et de leur texte) moins bord gauche de la liste, à 3 positions de défilement : -75 px à 961 (hauteur 800 et 600), -95 à 1024, -79 à 1100, -82 à 1152, -55 à 1280 et 1440, -54 à 1366, -58 à 1920 (négatif = libre) ; captures lues à 961, 1024, 1440 |
| F2-1 « -10 % » coupé | tient | signe « − » et U+00A0 dans les HTML ; aucune occurrence coupée (rectangles de `Range`) sur 5 pages x 4 largeurs |

## Findings

### F3 nouveaux
- **F3-1 « Vermicelles de riz » passe sur deux lignes dans l'arc.** `src/styles/site.css:137` : lien de 52,7 px au lieu de 44 à partir de 1100 px (capture 1440). Correction : réduire un peu l'amplitude maximale (15,8 rem).
- **F3-2 Index collant plus haut que les petites fenêtres.** `src/styles/site.css:134` : 638 px de haut sous l'en-tête ; à 1366 x 650 le dernier lien sort de l'écran tant que l'index colle (bas à 706 px), à 961 x 600 les deux derniers (bas à 698 px). Ils reviennent en fin de section. Correction : resserrer les liens sous une hauteur d'environ 720 px.

### F3 repris de REVUE-2 (non traités ; seuls `carte.astro`, `site.css` (index) et `data.js` ont changé pour la révision)
- « Menu à 26,50 € » et « Menu à 29,50 € » répètent le prix affiché au-dessus.
- La maison : photo d'ouverture rognée par la vague brune.
- La maison : jetons « 80 » et « 00 » décoratifs.
- La maison : « le restaurant de Namur ouvre chaussée de Louvain » en 2000. Le site client dit « à Namur depuis 2000 » et donne cette adresse, sans dire explicitement que c'est celle d'origine ; simple réserve.
- Accueil : au survol, le plateau tourne mais montre toujours le canard à l'orange.
- Accueil : la liste « Numéros des plats signatures » n'a que des éléments `aria-hidden`.
- Horaires et accès : plan dessiné sans mention « schéma ».
- À 320 px, le nom de l'en-tête passe sur deux lignes.
- Carte : la recherche « n° 74 » ne trouve rien (`src/motion.js:65`, test numérique sans retrait de « n° »).
- Carte à 1440 px : `.selection` et `.menus` prennent un arrêt de tabulation sans défiler.

## Ce qui est bien
- La carte complète : numéros, prix, piment lisible en texte, recherche, ancres.
- L'index en arc, qui s'adapte maintenant à la largeur de sa colonne.
- Sobriété technique : aucun débordement de 320 à 1440 px, aucune violation axe, mention, logo KYW et `noindex` sur les 5 pages.

## Méthode et hypothèses
- Planches de QA-revue3 (accueil, carte) lues ; un script de mesure maison pour les 5 pages (dont `/maison/`, `/infos/` et la vraie `404.html`, non capturées par le QA) et l'arc.
- La violation de contraste que QA-revue3 signale sur « la 404 » ne se reproduit pas sur `la-chine-namur/raw-skills/404.html` (0 violation à 4 largeurs) : hypothèse, le QA a mesuré la 404 racine.
- WARN de l'audit « robots.txt et sitemap absents » : faux, les fichiers sont dans `dist/`. WARN tirets : aucun tiret cadratin dans les HTML.
- Liens externes non testés en ligne ; survols non rejoués.
- Build non relancé (celui de QA-revue3, exit 0). Page de suivi des items non publiée (hors de l'étape confiée).
