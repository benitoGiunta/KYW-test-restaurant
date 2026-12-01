# Revue legacy · Phở Bo · passe 1
Verdict : A_CORRIGER (0 F0, 1 F1, 4 F2, 5 F3)

Lecture en une ligne de l'idée du site (avant DESIGN.md) : un menu de snack imprimé, crème et rouge cerise, titres en slab gras, trame de points de demi-teinte derrière le bol de phở ; carte lisible comme un ticket (code, nom, prix) et un seul geste, commander à emporter.

Base de la revue : `dist/` (21:09) postérieur à `src/` (aucun fichier plus récent), captures du QA (21:17) postérieures au dist, donc réutilisées ; mesures propres refaites sur 3 pages x 5 largeurs (320, 390, 768, 1024, 1440, `404.html` réelle comprise) avec axe-core de `node_modules`, `Range` pour les mots coupés, horloges `page.clock` pour l'état d'ouverture. Captures de preuve : `.shots-pho-bo-legacy-revue1/moi/` (`home-390.png`, `carte_-390.png`, `home-1440.png`, `menu-390.png`).

## Scores /10
- Design 7,5 : identité franche et cohérente (hero 1440 : titre Ultra, bol détouré sur trame, filets noirs), mais les noms de rayons cassent sur mobile et le « ở » tombe en police de repli.
- Usabilité 8 : un CTA clair, menu popover natif qui s'ouvre et se ferme à Esc (testé), focus 3 px visible, 0 débordement de 320 à 1440 px, état d'ouverture juste sur 5 horloges (mardi 10 h, mardi 16 h 30, vendredi 17 h, dimanche, samedi 16 h 10).
- Créativité 6,5 : parti pris net (trame, bande rouge, carte à codes) mais deux pages seulement, pas de photo du lieu ni d'histoire (absents du dossier, voulu).
- Contenu 8,5 : 38 prix confrontés à `donnees.json` par code, 0 écart (les 2 eaux à 3,50 € aussi) ; 0 invention, 0 filler, vouvoiement, pas de tiret cadratin, apostrophes typographiques.
- Technique 7,5 : 0 erreur console, 0 requête en échec, 0 violation axe sérieuse ou critique, LCP mobile 1,2 s (accueil) et 2,1 s (carte), CLS ≤ 0,006 ; manque JSON-LD, OG, canonical ; doublon `contentinfo`.

## Findings

### F1 majeur
- **R1-1 · Mots coupés en plein milieu dans l'index des rayons de l'accueil à 390 et 320 px** (`src/styles/page.css:153`, `.index__name { overflow-wrap: anywhere }`). Preuve : mesure `Range` (« Spécialités » et « vermicelle » coupés à 390 ; « Soupe », « Spécialités », « maison », « paper », « Bobun », « Pâtes », « thaïes », « Extras », « Boissons » à 320) et capture `moi/home-390.png` : « Spécialité / s maison », « Bobun vermicell / e », « Spécialité / s thaïes ». Cause : colonne du nom étroite (vignette + prix `white-space: nowrap`) et casse autorisée n'importe où. Correction attendue : retirer `anywhere` pour `break-word`, et libérer de la largeur (vignette plus petite ou prix sous le nom sous 30 rem, taille du nom réduite à 1,05 rem) ; critère : aucun mot coupé à 320, 360, 390 par `Range.getClientRects`. Le mot « Spécialités » coupé réapparaît aussi dans la rangée de pastilles de la carte à 1024 px (à contrôler après correction).

### F2 mineur
- **R1-2 · Le « ở » du titre n'est pas dans la police d'affichage** : Ultra n'a pas les caractères vietnamiens, le « ở » est dessiné en serif léger de repli (h1 « Phở, bobun… » sur `moi/home-1440.png`, h2 « Soupe phở » sur `moi/carte_-390.png`, nom de rayon dans l'index). Le mot qui fait l'enseigne est le seul à ne pas tenir le poids. Correction : choisir une police d'affichage slab qui couvre le sous-ensemble vietnamien (vérifier le rendu de « ở » aux graisses 400/700 sur capture), ou à défaut composer le glyphe dans une famille de repli de graisse équivalente (`unicode-range`).
- **R1-3 · `landmark-no-duplicate-contentinfo` (modéré) sur les 3 pages** : deux `<footer>` de premier niveau, `Pied.astro:6` (`footer.foot`) et le pied `@kyw/footer`. Preuve : axe-core, 1 nœud sur chaque page et chaque largeur. Correction : le pied du site passe en `<div class="foot">` ou `<section aria-label="Pied de page du restaurant">` (le pied KYW reste le seul `contentinfo`), puis relancer axe pour vérifier qu'aucun `region` n'apparaît.
- **R1-4 · Pas de JSON-LD `Restaurant`** (0 `ld+json` sur `index.html`, `carte/index.html`, `404.html`), exigé par le prompt § C (adresse et horaires). Les données existent déjà dans `site.ts` : adresse Rue du Président 9, 5000 Namur, téléphone 081 400 628, horaires lun 11:00-15:30, mar/mer/jeu/sam 11:00-16:00, ven 11:00-18:00, dim fermé, `servesCuisine` vietnamienne et thaïe, `hasMenu` vers `/carte/`. Ne mettre ni avis ni note.
- **R1-5 · Méta incomplètes** (WARN du `audit.mjs`, confirmés sur le HTML) : pas de `og:title`, `og:description`, `og:image`, `twitter:card`, ni de lien canonique sur accueil et carte. Correction : les ajouter dans `Base.astro` (image : `photos/pho.webp`, déjà en 900 px), canonique relative à `base`. Le `noindex` reste.

### F3 finition
- **R1-6 · Statut d'ouverture coupé en « 11 h / 00 » à 390 px** (`Horaires.astro`, script, `fmt()` : `hh+' h '+mm` avec espaces simples ; capture `moi/home-390.png`, « Ouverture demain à 11 h / 00 »). Correction : U+00A0 entre « h » et les minutes et entre le nombre et « h ».
- **R1-7 · Phrase de livraison répétée dans la même page** : `site.note` s'affiche dans la bande rouge et dans le pied (`Pied.astro:22`), signalé par l'audit (« répétée 2x »). Correction : garder la bande, remplacer dans le pied par « Retrait sur place » ou retirer la ligne.
- **R1-8 · « Quarante articles, de 3,00 € à 20,00 € »** (`index.astro`, `h-rayons`) : les 40 articles incluent le supplément œuf à 1,00 € (`M2`), donc la fourchette annoncée est inexacte. Correction : « Quarante articles, du riz blanc à 3,00 € au plat à 20,00 € » ou compter 39 plats plus un supplément.
- **R1-9 · Crédit photo : « plats détourés par le restaurant »** (`Pied.astro:24`) : le dossier dit seulement « 12 plats détourés » et « site actuel » ; qui a détouré est une déduction. Correction : « Photos : site phobo.be, plats détourés. ».
- Survol : le logo d'en-tête et le lien « Soupe phở » de l'index n'ont aucun retour au survol (`h-05`, `h-07` du QA) ; 5 à 6 retours par couleur seule sur les 7 cibles. Correction : souligner le logo ou en baisser légèrement l'opacité, filet sous l'index. (Mineur, fusionné ici en 4e F3.)

## Vérifications sans écart
- Faits : nom, adresse, 081 400 628, horaires, lien de commande `https://www.phobo.be/shop/` (= `reservation.url`), moyens de paiement, « pas de livraison », photo de boîte à emporter légendée sans nom de personne ou de plat inventé : tous conformes au dossier. Aucune donnée « illustrative » à marquer (rien d'inventé : pas d'avis, d'histoire, d'équipe, de réseaux, d'e-mail).
- Carte : 40 articles, 8 rayons, 38 codes confrontés (prix identiques, drapeaux végétariens identiques aux `🍃`/« vegi » de la source) ; les deux eaux n'ont pas de code, prix 3,50 € conforme. Les fautes du client (« maintenat », « spécialistés », « legumes ») sont corrigées ; l'allégation « Bœuf charolais numéro 1 de France » n'est pas reprise (prudent).
- Mention « Maquette KYW, certaines données sont illustratives », logo KYW (1) et `noindex` présents sur les 3 pages ; `lang="fr"`, un seul `h1` par page, `<title>` distincts, 404 conçue (« Cette page n'est pas au menu. ») avec liens `base`-corrects.
- Reduced-motion et sans JS : les blocs `data-reveal` sont à l'opacité 1 ; lien d'évitement premier arrêt Tab (le `skipLinkFirst: false` du QA est le faux positif connu) ; liens d'ancre `carte/#id` valides.
- Poids : images les plus lourdes 127 Ko (webp), aucune > 300 Ko ; 0 débordement horizontal (`scrollWidth` = fenêtre) de 320 à 1440 px. Les 10 « contraste à vérifier » d'axe portent sur du texte clair sur la bande rouge à trame : pire cas calculé (texte `accent-ink` sur les points `accent`) 5,05:1, au-dessus de 4,5:1. La violation `color-contrast` de la « 404 » du QA vient de la réponse brute de `serve.mjs` : sur `404.html` réelle, 0 violation.
- Non vérifié : liens externes (phobo.be, OpenStreetMap) non testés hors réseau du dépôt ; polices Google chargées à distance (les 4 TTF/OTF du WARN d'audit n'ont pas été investiguées, hors périmètre de la passe).

## Ce qui est bien (à ne pas casser à la révision)
1. Le hero desktop : titre Ultra, bol détouré sur trame de demi-teinte rouge, deux actions seulement ; LCP 564 ms desktop.
2. La carte en lignes code / nom / prix à droite avec bandeau de rayons collant, exacte au centime et sans filler.
3. La ligne d'état d'ouverture calculée en Europe/Brussels, juste sur 5 horloges, et la pastille « Aujourd'hui » dans l'agenda.
