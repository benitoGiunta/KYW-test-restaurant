# Revue legacy · Phở Bo · passe 2
Verdict : A_CORRIGER (0 F0, 0 F1, 2 F2, 6 F3)

Lecture en une ligne de l'idée du site (avant relecture des captures) : un menu de snack imprimé, crème et rouge cerise, titres en slab ultra-gras, bol de phở détouré sur trame de demi-teinte, carte en lignes code / nom / prix et un seul geste, commander à emporter. Inchangée depuis la passe 1.

Base de la revue : `dist/pho-bo/legacy/` (21:35) postérieur à `src/` (aucun fichier plus récent) et à REVISION-1 ; build non relancé, donc réutilisé. `QA-revue2.md` absent : l'agent captures n'a fourni que `.shots-pho-bo-legacy-revue2/` (accueil complet ; carte et 404 en `shootFailed`, Chromium fermé), dont j'ai lu la planche mobile (m-01 à m-06) et le résumé (accueil : 0 erreur, LCP mobile 1360 ms, CLS 0,001, 0 axe sérieux). Mesures propres sur mon port 4761 : 3 pages (accueil, carte, `404.html` réelle) x 6 largeurs (320, 360, 390, 768, 1024, 1440), axe-core complet de `node_modules`, `Range` sur tous les mots, console, requêtes, cibles, balises ; LCP/CLS sous CPU x4 + 4G lente en 2 passes ; 5 horloges `page.clock` ; reduced-motion ; 18 liens ; sloplint `--url` (genre playful, auto-notation `self`). Captures : `/tmp/claude-0/-home-user-KYW-test-restaurant/42954d70-ac4e-58f4-9899-2dbd677aea98/scratchpad/pho2-shots/` (`p1.png`, `p-desk.png`, `p-qa-mobile.png`).

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constaté | verdict |
|---|---|---|---|
| R1-1 (F1) mots coupés | corrigé | `Range` : 0 mot coupé sur l'accueil à 320, 360, 390, 768, 1024, 1440 (« Spécialités maison », « Rice paper rolls », « Bobun vermicelle » reviennent à la ligne entre les mots, `p1.png`) ; pastilles de la carte à 1024 : 0 ; `scrollWidth` = fenêtre sur 18 cas ; vignette 48 px, prix lisibles | confirmé |
| R1-2 (F2) « ở » | corrigé | `.fonts` charge « Alfa Slab One 400 » latin + vietnamien (2 woff2 gstatic, statut 200), `document.fonts.check('1em "Alfa Slab One"','ở')` vrai sur accueil et carte ; « Phở, bobun » et « Soupe phở » au même poids (`p1.png`). Sur `404.html` le sous-ensemble vietnamien n'est pas demandé : aucun « ở » en police d'affichage dans cette page, sans effet. CLS 0,001, LCP mobile throttlé 2,14 s puis 1,25 s (accueil), 0,8 s (carte) : le swap ne décale rien | confirmé |
| R1-3 (F2) contentinfo | corrigé | 1 seul `<footer>` et 1 seul contentinfo sur les 3 pages ; axe complet : 0 violation sur 18 cas (ni `landmark-no-duplicate-contentinfo` ni `region`) | confirmé |
| R1-4 (F2) JSON-LD | corrigé | 1 `ld+json` valide (`Restaurant`) sur accueil, carte et 404 ; nom, téléphone `+3281400628`, adresse (Rue du Président 9, 5000 Namur, BE), 6 horaires identiques à `donnees.json` (dimanche absent = fermé), cuisines, `hasMenu` ; ni avis ni note | confirmé |
| R1-5 (F2) méta | corrigé | canonical, `og:type/locale/site_name/title/description/image`, `twitter:card`, `noindex` présents sur les 3 pages ; **mais** `canonical` et `og:image` sont relatifs (`/pho-bo/legacy/photos/pho.webp`) | partiel, voir R2-2 |

Corrections F3 de la passe 1 (R1-6 à R1-9, survol) : non traitées, comme annoncé ; toutes toujours présentes (voir F3).

## Scores /10
- Design 7,5 : identité intacte, « ở » maintenant au poids du titre, aucun mot coupé ; mais l'enseigne d'en-tête s'écrase sous 390 px.
- Usabilité 7,5 : menu natif, skip link premier arrêt Tab, 0 opacité 0 en reduced-motion, état d'ouverture juste sur 5 horloges (mar 17 h, sam 16 h 10, dim, lun 15 h 45, mer 10 h) ; logo-lien 70 x 21 px à 360 px.
- Créativité 6,5 : inchangée (deux pages, parti pris net, pas de photo du lieu).
- Contenu 8 : textes inchangés par la révision (diff : CSS, fonte, pied, méta seulement) ; reste « -sweet chili sauce- » et deux coquilles du client dans les descriptions de la carte.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 violation axe (18 cas), 0 lien mort (18), 0 débordement, JSON-LD et méta ajoutés ; og:image non absolue.

## Findings

### F2 mineur
- **R2-1 · Logo d'enseigne écrasé sous 390 px** (`src/styles/page.css:21` et `:149`, `.nav__logo img { width: 104px }` dans un flex où « Commander » (135 px) et « Menu » (91 px) ne rétrécissent pas). Mesure : image du logo 100 x 30 px à 390, 85 x 25 à 375, **70 x 21 à 360, 50 x 15 à 340, 30 x 9 à 320** (104 x 31 seulement dès 412) ; capture `p1.png` (colonne 320 px : « Phở Bo » en miniature illisible). Le lien-logo mesure 21 px de haut à 360 px (< 24 px). Défaut antérieur à la révision, non vu en passe 1 (mesure faite sur les boutons, pas sur le logo). Correction : `flex-shrink: 0` sur `.nav__logo`, et sous 26 rem réduire « Commander » (padding horizontal, gap `--space-xs`, ou libellé « Commander » seul déjà court) pour garder le logo à 90 px au moins ; critère : logo >= 90 x 26 px de 320 à 412 px, cible >= 24 px de haut.
- **R2-2 · `og:image` et `canonical` relatifs** (`src/layouts/Base.astro:27` et `:33`, `og:image` = `/pho-bo/legacy/photos/pho.webp`). Les robots de partage (Slack, WhatsApp, LinkedIn, Facebook) n'acceptent pas une URL relative pour `og:image` : l'aperçu du lien de la maquette n'aura pas d'image. `astro.config.mjs:7` définit déjà `site` (`https://kyw-test-restaurant.vercel.app`, surchargé par `KYW_SITE`) : préfixer `og:image` (et le canonique) par `Astro.site`, en gardant `base`. Le canonique de `404.html` pointe vers `/pho-bo/legacy/404/` qui n'existe pas : le retirer sur la 404.

### F3 finition
- **R2-3 · Fourchette de prix inexacte** (reprise de R1-8, non traitée) : « Quarante articles, de 3,00 € à 20,00 € » (`index.astro`, `h-rayons`), les 40 articles comptent le supplément œuf à 1,00 € (`M2`). Corriger la phrase ; de plus, espace insécable (U+00A0) avant « € » : sur `p1.png` le « € » passe seul à la ligne à 390 et à 320 px (« 20,00 / € »).
- **R2-4 · Statut d'ouverture sans espaces insécables** (reprise de R1-6) : « Ouverture demain à 11 h 00 », `fmt()` du script de `Horaires` produit `h + ' h ' + mm` avec espaces simples (`nbsp=false` sur 5 horloges) ; la coupure « 11 h / 00 » reste possible à 390 px. U+00A0 entre le nombre, « h » et les minutes.
- **R2-5 · Phrase de livraison répétée** (reprise de R1-7) : « Pas de livraison à domicile pour le moment : commande en ligne, retrait sur place. » apparaît dans la bande rouge et dans le pied (`p-qa-mobile.png`, colonnes 4 et 6) ; garder la bande, remplacer le pied par « Retrait sur place. ».
- **R2-6 · Crédit photo déduit** (reprise de R1-9) : « Photos : Phở Bo (site phobo.be), plats détourés par le restaurant. » ; le dossier ne dit pas qui a détouré. Écrire « Photos : site phobo.be, plats détourés. ».
- **R2-7 · Descriptions de la carte : tirets du client et coquilles** (`carte` : `-sweet chili sauce-`, `-sauce citronnelle-`, `-hoisin sauce-`, `-sésames mayonnaise-`, 5 descriptions ; le tiret initial se retrouve en début de ligne, mesuré par `Range` sur la carte à toutes les largeurs ; « Ananas arachide cocasseries menthe fraîche perils fraîche miso mayonnaise » au rayon des spécialités). Les tirets encadrants sont la notation du client reprise telle quelle : les retirer (« sauce sweet chili ») ; « cocasseries » n'est pas un ingrédient et « perils » est une coquille probable (périlla), les deux absents de la liste corrigée en passe 1 : ne pas deviner, les neutraliser ou les marquer « à confirmer ».
- **R2-8 · Survol sans retour** (reprise passe 1) : QA revue 2, `noHoverChange: 1`, `colorOnly: 6` sur l'accueil ; logo d'en-tête et lien de l'index sans retour visible.
- Sloplint (auto-notation `self`, `--url` sur le build servi, genre playful, accueil et carte) : 0 FAIL sur l'accueil, 1 WARN 58 (88 mots sur un écran) ; carte : FAIL 58 (138 mots sur un écran à y = 2400, une carte de menu est dense par nature, à renoter en dérogation dans `DESIGN.md`) et REFLEX 44c déjà dérogé.

## Vérifications sans écart
- Build non relancé (dist postérieur à src) ; 0 erreur console, 0 requête en échec sur 18 cas ; polices Google chargées (200).
- Liens : 18 uniques sur 3 pages (internes 200, ancres valides, `tel:`, `phobo.be/shop/`, OpenStreetMap, kyngroup.be) ; externes non testés hors réseau du dépôt.
- Mention « Maquette KYW, certaines données sont illustratives », logo KYW (1), `noindex`, `lang="fr"`, 1 `h1`, `<title>` distincts sur les 3 pages ; 404 conçue (« Cette page n'est pas au menu. »).
- Reduced-motion : 0 bloc de texte à l'opacité 0 ; premier Tab = « Aller au contenu ».
- Contraste : 10 « à vérifier » axe sur la bande rouge à trame (calcul de la passe 1 : 5,05:1) ; 4 sur la carte, mêmes zones.

## Ce qui est bien (à ne pas casser à la révision)
1. L'index des rayons de l'accueil : vignette, nom, prix, tenu de 320 à 1440 px sans mot coupé, et « Phở » enfin au même poids que le titre.
2. Le hero desktop : titre slab, bol détouré sur trame, deux actions ; la carte en lignes code / nom / prix, exacte au centime.
3. L'état d'ouverture calculé et juste, le JSON-LD fidèle à `donnees.json`, 0 violation axe sur 18 cas.
