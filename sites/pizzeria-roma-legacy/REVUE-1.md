# Revue legacy · Pizzeria Roma · passe 1
Verdict : A_CORRIGER (0 F0, 1 F1, 2 F2, 3 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : papier crème et bleu outremer, titres en gothique (Grenze Gotisch), filets doubles et tableaux de carte : une pizzeria de quartier présentée comme un menu imprimé de brasserie, sobre, lisible, deux actions (réserver, appeler) toujours visibles.

Méthode : QA-revue1.md (build OK, 8 pages, 0 FAIL audit) et planches home/menu relues ; script maison (launch, axe-core de node_modules complet, console, requêtes, débordement, balises, JSON-LD, 8 pages dont `404.html` réel x 1440/390) ; liens (22 internes, 0 mort ; externes tel/Facebook/Instagram/kyngroup conformes au dossier) ; menu mobile (popover, `aria-expanded`, Echap) ; formulaire (envoi à vide : « 4 champs sont à corriger », envoi valide : message « Rien n'a été envoyé » honnête) ; 94 plats et prix de `carte.json` confrontés à `donnees.json` par script ; texte des 6 pages confronté à `site-actuel/pages/*.html` ; planches des 6 pages non couvertes par le QA (1440 et 390).

## Scores /10
- Design 7 : cohérence nette (papier, double filet, bleu unique, gothique en titres seulement), hiérarchie claire sur `home/d-01-hero.png` ; retenue par les bandes blanches des photos (F1) et une page d'accueil un peu austère.
- Usabilité 8 : « Je réserve » et « Appeler » présents dans l'en-tête de chaque page ; menu mobile fonctionnel (`aria-expanded` true puis false à Echap, 6 liens) ; carte en onglets lisible à 390 px (`m-03-scroll.png`) ; lien d'évitement en premier arrêt Tab.
- Créativité 6 : parti pris typographique réel mais gabarit classique (hero texte + photo, liste à filets) ; rien de mémorable au-delà du titre gothique.
- Contenu 8 : 94 plats, 0 écart de nom ou de prix ; horaires, zones de livraison (12 + 4), adresse, TVA et téléphone conformes ; aucune invention (avis, e-mail, équipe, presse absents) ; coquilles client restantes dans la carte (F2).
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement (scrollWidth = fenêtre, 16 cas), un seul h1 par page, `lang="fr"`, `noindex`, JSON-LD Restaurant avec adresse et `openingHoursSpecification` sur les 8 pages, LCP mobile 1,7 s et CLS 0 (QA) ; réserve : axe moderate sur toutes les pages (F2).

## Findings (par gravité)

### F1-1 · Bandes blanches cuites dans quatre photos, visibles à l'écran
- Preuve : `.shots-…/home/d-04-scroll.png` : la photo des pizzas alignées (`comptoir.webp`) occupe 1440 x 547 px en pleine largeur avec deux piliers blancs d'environ 163 px de chaque côté ; mêmes piliers sur `Notre histoire` (cadre blanc autour de la photo, `p-desk.png`), sur le héros de `Sur place` (`salle.webp`, bandes blanches larges et image inclinée) et sur la photo des ravioles de `Sur place`. Mesure par PIL sur `dist/pizzeria-roma/legacy/photos/` : `comptoir.webp` 128 px blancs à gauche et 129 à droite sur 1140 (11 % par côté), `ravioles.webp` 133/135, `salle.webp` 133/103, `camionnettes.webp` 167/61. Les JPG sources de `data/restaurants/pizzeria-roma/photos/` portent déjà ces bandes (05 : 128 px, 06 : 134, 07 : 268).
- Cause : `object-fit: cover` ne les rogne pas car le cadre est plus étroit que le rapport utile de la photo ; la bande de l'accueil est en pleine largeur.
- Correction attendue : rogner les marges blanches à l'export (sharp `extract` ou `trim` sur les 4 fichiers, dans le dossier du site, sans toucher aux sources), puis ajuster `width`/`height` dans `src/data/site.ts` (lignes de `comptoir`, `ravioles`, `salle`, `camionnettes`) ; contrôle : aucun pixel blanc (> 240) sur les 20 premières et dernières colonnes de chaque webp, recapture de `/`, `/pizzeria-roma/` et `/sur-place/` à 1440 et 390.

### F2-1 · Coquilles du client conservées dans la carte
- Preuve : texte de `/menu/` (ligne 237-238 de l'extraction) « Salades de pates » et « Pates, haricots, mozzarella, jambon, olives, œuf, tomates cerises, moyonnaise » ; « Traditionnel ossobuco de veau ,braisé au vin blanc » (espace avant la virgule, ligne 252) ; « Meridional » (ligne 222). Le DESIGN.md annonce le texte client « sauf coquilles » : le « oeuf » a été corrigé en « œuf », « chaire » en « chair », mais pas ceux-ci.
- Correction attendue dans `src/data/carte.json` : « Salade de pâtes » (nom de plat à garder tel que le client le nomme si doute, mais « Pâtes » et « mayonnaise » sont des fautes sûres), « veau, braisé », « Méridional ». Ne pas toucher aux noms propres (Alcapone, Sole mio).

### F2-2 · Axe `landmark-no-duplicate-contentinfo` (moderate) sur les 8 pages, 2 largeurs
- Preuve : script axe complet, 16 cas sur 16, 0 autre violation. Cause : `src/components/Footer.astro:7` pose un `<footer class="colophon" id="pied">` en plus du `<footer>` du paquet `kyw-footer` (2 `footer` par page).
- Correction attendue : garder le composant `kyw-footer` tel quel et passer le pied du site en `<div class="colophon" id="pied">` (ou `<section aria-labelledby>` avec un titre existant) ; relancer axe complet : 0 violation, et vérifier qu'aucun `region` n'apparaît.

### F3-1 · Aucune image Open Graph
- Preuve : `meta[property="og:image"]` absent sur 8 pages sur 8. Correction : une `og:image` (hero 1200 x 630 recadré) dans `Base.astro`, avec `twitter:card` si absent.

### F3-2 · Lien téléphone de 21 px de haut
- Preuve : `/contactez-nous/`, « +32 (0)81 73 49 38 » : 131 x 21 px à 1440 et 390 (seule cible < 24 px des 8 pages). Correction : `display: inline-block; min-height: 24px; padding-block: 2px` sur ce lien du bloc adresse.

### F3-3 · Numéros décoratifs 1 à 4 devant les quatre slogans de l'accueil
- Preuve : `home/d-02-scroll.png`, `.index__n` : chiffres bleus sans fonction (ce n'est pas une suite d'étapes) ; axe laisse 13 contrastes « à vérifier » sur l'accueil (fond de texture en pseudo-élément, non mesurable par axe ; tokens `--color-accent` 43 % sur `--color-paper-2` 90 % : contraste attendu > 7, sans risque). Correction : supprimer `.index__n` (ou les remplacer par un filet) ; aucun risque de contraste à traiter.

Non retenus (vérifiés, pas des défauts) : `skipLinkFirst: false` de shoot.mjs (le lien d'évitement est bien le premier Tab) ; violation `color-contrast` de la « 404 » du QA (réponse brute de serve.mjs ; la vraie `404.html` mesurée : seul `landmark-no-duplicate-contentinfo`) ; formulaire sans envoi (annoncé comme maquette et message honnête, pas de faux « merci ») ; absence de `og:locale`, d'e-mail et d'avis (non fournis par le dossier).

## Ce qui est bien (à ne pas casser à la révision)
1. Carte exacte et lisible : 94 plats, 0 écart avec `donnees.json`, prix en deux colonnes 33 cm / maxi 50 cm, onglets sticky corrects à 390 px.
2. Honnêteté du contenu : aucune donnée inventée, formulaire qui dit clairement qu'il n'envoie rien, mention « Maquette KYW, certaines données sont illustratives », logo KYW unique, `noindex` et JSON-LD complets sur 8 pages.
3. Mobile pensé : en-tête compact avec « Je réserve » conservé, menu popover accessible (Echap, `aria-expanded`), 0 débordement à 390 px, légendes de photos fidèles au champ `sujet`.
