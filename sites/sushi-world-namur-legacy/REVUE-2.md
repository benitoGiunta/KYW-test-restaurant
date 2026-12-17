# Revue legacy · Sushi World Namur · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site : site de chaîne de sushis « pop » (fuchsia, encre, lime, Bowlby ultra-gras, tuiles de prix inclinées) centré sur les plateaux, la carte de 286 articles et la livraison à 15 km, avec adresse et horaires de Namur. Inchangée depuis la passe 1.

Méthode : `QA-revue2.md` et sa planche (`.shots-sushi-world-namur-legacy-revue2/home/planche.png`) relus ; `dist/` (20:51) postérieur à `src/` et antérieur aux captures (20:55), donc réutilisés, sans rebuild. Vérification de chaque correction de `REVISION-1.md` par grep du `dist/` puis par un script maison (axe-core complet de `node_modules`, console, requêtes, débordement, mots coupés, cibles, landmarks, JSON-LD parsé ; 4 pages dont la vraie `404.html` × 1440, 768, 390, 320 = 16 cas ; port 4872, serveur arrêté par `kill 23840`). Chiffres de perf non remesurés : la révision ne touche que du texte, des marges et des balises `<head>`, et le QA donne LCP mobile 1528 / 688 ms, CLS ≤ 0,008, 0 erreur console.

## Vérification des corrections annoncées

| Point | Verdict | Preuve |
|---|---|---|
| F1-1 plateaux | corrigé | « Tous les plateaux, de 13,90 € à 124,90 € » ; tuile « dès 13,90 € » cohérente ; minima par catégorie recalculés sur `carte.json` (Burgers 13,9, Plateaux 13,9, Accompagnements 0,8…) = valeurs affichées |
| F2-1 « huit » | corrigé | 0 occurrence de « huit » ; « compte plusieurs restaurants en Belgique » |
| F2-2 liens « Voir la fiche » | corrigé sur le libellé, **régression d'accessibilité** (voir F2-1 ci-dessous) | 6 liens avec libellé visible « Page des restaurants » et `aria-label="Gerpinnes, page des restaurants Sushi World"` |
| F2-3 e-mail | corrigé | « (adresse générale de l’enseigne) » sur les 4 pages (accueil, carte, restaurant ×2 : fiche et pied) ; visible sur `m-06-scroll.png` |
| F2-4 double `contentinfo` | corrigé, **mais nouvelle violation `region`** (voir F2-2) | 1 `<footer>` par page, 0 `landmark-no-duplicate-contentinfo` sur 16 cas |
| F2-5 cibles | partiel | lien « Tous les plateaux » 277 × 36 (1440) et 277 × 44 (390, 320) : corrigé. Logo 168 × 24 à 1440 et 768 : corrigé. Logo 116 × 20 à 390 et 100 × 19 à 320 : encore < 24 px, et le « 35 px de haut » de REVISION-1 n'est pas reproductible (padding 5 px + image de 9-10 px = 19-20 px) ; voir F3-1 |
| F2-6 JSON-LD + OG | corrigé | 1 `ld+json` valide par page (parsé, `Restaurant`, adresse Rue de la Monnaie 12 5000 Namur, `+3281614132` = 081/614132, lun-sam 11:30-21:30, dimanche omis) ; 6 `og:*` + `twitter:card` ; `og:image` = `photos/03-plats-fond-rose-large.webp` présent dans `dist/` (120 Ko) ; `<title>` uniques par page |

Maintenu : 0 erreur console, 0 requête en échec, 0 débordement (16 cas), 1 `h1` par page, 1 logo `.kyw-footer__logo` par page, noindex et mention « Maquette KYW, certaines données sont illustratives » sur les 4 pages, 0 violation axe critique, 0 `color-contrast`, 0 lien mort (liens internes inchangés).

## Findings (par gravité)
Aucun F0, aucun F1.

- **F2-1 · `label-content-name-mismatch` (serious), 6 nœuds × 4 largeurs, page restaurant, introduit par la correction de F2-2.** `restaurant.astro` (liste des autres restaurants) : texte visible = `<h3>Gerpinnes</h3><span>Page des restaurants</span>` (sans espace entre les deux), nom accessible = « Gerpinnes, page des restaurants Sushi World ». axe : « Text inside the element is not included in the accessible name » (WCAG 2.5.3, un utilisateur de commande vocale qui dit « Page des restaurants » ne cible pas le lien). REVISION-1 affirme que l'`aria-label` « contient le libellé visible » : faux au sens d'axe. Absent des 3 autres pages. Correction : retirer l'`aria-label` et donner le contexte par un texte masqué (`<span class="sr-only">, Gerpinnes</span>` ne suffit pas à lui seul : plus simple, `aria-label="Gerpinnes Page des restaurants"` en mettant ville puis libellé visible exactement, séparés par une espace, ou une espace réelle entre le `<h3>` et le `<span>`), puis relancer axe sur `restaurant/`.
- **F2-2 · `region` (moderate), 1 nœud sur chacune des 4 pages × 4 largeurs, introduit par la correction de F2-4.** `.foot` (pied du site, `Footer.astro`) devenu `<div>` n'est plus dans aucun landmark : « Some page content is not contained by landmarks ». REVUE-1 proposait `<div class="foot">` **ou** `<section aria-label>` ; le `<div>` seul déplace la violation. Correction : `<section class="foot" aria-label="Coordonnées et liens">` (pas de `<footer>`, donc `kyw-footer` reste le seul `contentinfo`).
- **F3-1 · logo encore < 24 px sur mobile** (116 × 20 à 390, 100 × 19 à 320, accueil, carte, restaurant, 404). Atteint le seuil de 24 px à partir de 768 px. WCAG 2.5.8 est probablement respecté par l'exception d'espacement (aucune cible voisine à moins de 12 px du centre du logo), d'où F3. Pour fermer : `padding-block: 8px` sous 600 px.
- **F3-2 · JSON-LD `Restaurant` aussi sur la 404** (`404.html`) : inutile, à réserver à l'accueil et à la page restaurant.
- **F3-3 à F3-7 · repris de la passe 1, non traités (hors liste de révision), inchangés** : mots coupés à 320 px (« Accompagnements », « restaurant », « Louvain-la-Neuve », « introuvable », remesurés) ; carte mobile trop aérée ; page restaurant au bloc d'en-tête sans visuel ; photo du néon rognée (`object-position`) ; polices Google hotlinkées et 15 photos livrées non utilisées (1,86 Mo).

Note QA : la « 404 » de `QA-revue2.md` (color-contrast serious, 2 nœuds) est la réponse brute de `serve.mjs`, pas la page du site ; la vraie `404.html` a 0 `color-contrast`.

## Ce qui est bien (à ne pas casser)
1. Hero fuchsia + bento de prix (38,90 / 59,90 / 99,90 / 124,90 €) : identité forte, prix exacts, désormais sans contradiction sur le prix de départ des plateaux.
2. Données fiables : horaires lun-sam 11:30-21:30, dimanche « fermé (à confirmer) » sur la page et omis du JSON-LD, mention « Prix de l'enseigne, à confirmer pour Namur », e-mail désormais qualifié.
3. Robustesse : 0 erreur, 0 débordement, menu popover, jour courant surligné, tout contrôle de lien et de méta propre ; le méta (title, description, OG, JSON-LD) est maintenant complet.

Scores /10 : design 7,5 (inchangé, captures `planche.png` home) · usabilité 8 (cibles desktop corrigées, nom accessible des 6 liens dégradé) · créativité 7 · contenu 8 (0 fait faux, 0 invention, incohérences levées) · technique 8 (méta complète ; 1 serious et 4 moderate axe introduits par la révision).
