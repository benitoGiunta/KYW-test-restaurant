# Revue portfolio · L'Atelier Terroirs · passe 2
Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (sans relire DESIGN.md) : un cahier de cuisine quadrillé où chaque page est une feuille numérotée, avec menu écrit à la main, tampon de période, polaroids et mascotte moulin à poivre ; la passe 1 est inchangée sur ce point.

Méthode et limites : `dist/` (09:56) postérieur à `src/` (aucun fichier de `src/` plus récent, dernier commit c25dc41b), donc pas reconstruit. QA-revue2.md (3 pages seulement, 404 brute de serve.mjs) lu, non réutilisé pour les verdicts. Mesures par script maison sur serveur propre (port 4781, PID 3626, arrêté) : 8 pages x 1440 et 390 px (console, requêtes, débordement, axe-core complet, h1, lang, noindex, mention, logo, JSON-LD, méta), contraste nœud par nœud (canvas + opacité cumulée) sur 5 pages, extraction du texte des 16 rendus comparée à `menus.txt`, `dossier.md` et aux pages du site actuel, 10 captures de fenêtre ciblées (accueil, carte, formules, emporter, origines à 1440 et 390) et 2 captures x2 de la bande du menu. Non revérifiés : survols, transitions, LCP/CLS (inchangés par une révision de contenu et de CSS d'opacité).

## Vérification des corrections annoncées par REVISION-1
| # | Annonce | Résultat | Preuve |
|---|---|---|---|
| 1 | formule 24 € sans règle inventée | confirmé | /carte/ : « Deux services, composition à confirmer auprès du restaurant, du 7 au 20 décembre 2026 » ; accueil : « 2 services 24 € / 3 services 29 € » ; plus de « Entrée et plat, ou plat et dessert » dans le `dist/` |
| 2 | menu du moment avec « ou » | confirmé sur /carte/ ; partiel à l'accueil | /carte/ : 3 lignes « Entrée : soupe à l'oignon… ou calamars à la Romana… », « Plat : hachis Parmentier, ou dos de colin… », « Dessert : soufflé glacé au café, ou bûche rocher vanille », sans numéros 01 à 06 (`s-1440-carte.png`, `s-390-carte.png`), conformes à `menus.txt`. Accueil : un seul choix par service au tableau, l'autre dans « Au choix aussi : … » (lisible, voir F3-3) |
| 3 | commandes à distance | confirmé | /emporter/ : « Les commandes à distance ne sont pas encore possibles ; le restaurant indique qu'elles seront bientôt disponibles sur son site et par téléphone », fidèle à la source |
| 4 | date 11 décembre | confirmé | h2 « Au comptoir, cette semaine » (`s-1440-emporter.png`) ; 0 « semaine du 11 » dans le `dist/` |
| 5 | moutarde locale | confirmé | carte « Moutarde Bister / moutarde Bister » ; 0 « moutarde locale » |
| 6 | note de travail | confirmé | 0 « Photos de bouteilles à confirmer » ; la page /origines/ garde une note de provenance honnête (« producteurs eux-mêmes ne sont pas présentés ») |
| 7 | contraste des annotations | confirmé | `.ligne__annot` : rgb(94,91,85), opacité 1, 20,8 px ; contraste nœud par nœud sur accueil, /carte/, /emporter/, /maison/, /salles/ : aucun nœud Caveat sous 4,5:1 (seul faux positif : le grand « L'Atelier Terroirs » de la bande kraft, 1,12 par erreur de fond, lisible en capture `s-1440-carte-form.png`) |
| 8 | adresse à confirmer | partiel, comme annoncé | RAPPORT.md « Points ouverts » mentionne Floreffe contre Suarlée ; le plan est étiqueté « schématique » dans son `aria-label` seulement |

Aucune régression trouvée sur les pages revérifiées : 0 erreur console, 0 requête en échec, 0 débordement (16 cas), 1 seul h1, `lang=fr`, noindex, mention « Maquette KYW, certaines données sont illustratives » et un seul logo KYW sur les 8 pages, 1 JSON-LD par page, 0 violation axe critique ou sérieuse (une seule : `landmark-no-duplicate-contentinfo` modéré, F3).

## Scores /10
- Design 8 : concept toujours tenu, mobile recomposé ; réserve : un glyphe coupé dans la signature (F2-1).
- Usabilité 8 : formulaire de réservation et menu inchangés, lecture du menu du moment désormais claire sur /carte/.
- Créativité 8 : tampon, tracé manuscrit, polaroids, plan ; inchangé.
- Contenu 8 : les deux erreurs de fond de la passe 1 (règle de formule, « ou » perdu) et les trois paraphrases sont corrigées ; textes confrontés à `menus.txt` et au dossier, aucune invention trouvée dans ce qui a changé ; « le menu change chaque jour » (/emporter/) est sourcé (« varient quotidiennement »).
- Technique 9 : mesures ci-dessus ; 3 reliquats de finition (F3).

## Findings (par gravité)

### F0 : aucun. F1 : aucun.

### F2 mineur
1. **Dernier glyphe des lignes manuscrites coupé (accueil, desktop et mobile).** Le tracé SVG est plus large que son `viewBox` et `overflow: hidden` rogne la fin : « Soufflé glacé au caf(é) » (bbox 282 pour un viewBox de 277, l'accent et la boucle du « é » sont coupés), « croûtons » (475 pour 473). Preuve : `m-1440-jour.png`, `m-390-jour.png`, `s-390-home.png`. Source : `src/lib/manuscrit.ts:29` (`largeur: Math.ceil(x)` ignore le débord de la dernière lettre) ; consommé par `src/components/Manuscrit.astro:8`. Correction : ajouter une marge (par exemple `largeur: Math.ceil(x) + Math.ceil(s * UPM * 0.1)`, au moins 8 unités) ou `overflow: visible` sur `.manuscrit`. C'est la signature du site, sur le premier écran de l'accueil.

### F3 finition (reliquats de la passe 1, non traités par la révision, hors périmètre F0 à F2)
2. Espaces ordinaires avant « : », « ; », « ? » : 3 sur l'accueil et /carte/, 5 sur /origines/, 1 à 3 sur les autres pages ; « 24 € », « 29 € » en espace ordinaire à 3 endroits de l'accueil et de la carte (les lignes du menu sont, elles, en insécables : 30 prix en U+00A0 sur /carte/).
3. Accueil : le menu écrit n'affiche que le premier plat de chaque service ; « Au choix aussi » suffit à comprendre l'alternative mais ne la rend pas lisible service par service. Sur /carte/, le mot « inclus » en regard de chaque ligne laisse entendre que les trois services sont compris dans la formule à 24 €, alors que celle-ci n'en compte que deux : à remplacer par un libellé neutre ou à retirer.
4. `/origines/` : meta description de 163 caractères (> 160) ; deux `footer` de premier niveau sur chaque page (axe `landmark-no-duplicate-contentinfo`, modéré) ; 1 nœud de texte sous 12 px sur l'accueil, 1 sur /reservation/ ; numéros décoratifs 01 à 05 devant les plats à emporter et les suggestions (`s-1440-emporter.png`) ; formulaire de réservation sans champ date (finding 15 de la passe 1).

## Ce qui est bien (à ne pas casser)
1. La page /carte/ : menu du moment par service avec « ou », annotations manuscrites lisibles (contraste mesuré), signets qui se marquent au défilement.
2. Honnêteté des données maintenue : « composition à confirmer » plutôt qu'une règle inventée, commandes à distance décrites comme non disponibles, adresse en point ouvert dans RAPPORT.md.
3. Technique propre sur les 8 pages aux deux largeurs : 0 console, 0 requête en échec, 0 débordement, noindex, mention et pied KYW partout.
