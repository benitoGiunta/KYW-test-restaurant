# Revue awwwards · L’Eau Vive (Profondeville) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l’idée du site (sans avoir lu DESIGN.md) : un site sombre et sobre dont les ondes concentriques rouges, nées de l’assiette du héros, font de « l’eau vive » le fil conducteur, avec une typographie serif en italique contrastée et une transition de page en disque rouge.

Preuves : QA-revue1.md (captures de l’accueil, de la carte et de la 404 brute) ; relecture propre sur `dist/` servi sur le port 4871 (PID 27983, arrêté) : axe-core complet de `node_modules`, 5 pages réelles (dont `404.html`) × 1440 et 390 px après défilement par 300 px, console, requêtes, débordement, balises, JSON-LD ; planches de fenêtres de la carte, de la maison, de la réservation et de la 404 réelle ; LCP/CLS sous CDP (CPU ×4, 1,6 Mbit/s, 150 ms) en 2 passes ; menu mobile, Tab, reduced-motion, pixels de contraste. Texte extrait du HTML servi et confronté à `donnees.json` et `dossier.md`.

Mesures sans écart : 0 erreur console, 0 requête en échec ni 4xx sur 10 cas, `scrollWidth` = fenêtre partout, 1 seul `h1`, `lang="fr"`, `noindex, nofollow` (conforme au prompt de production § 3.3), mention « Maquette KYW, certaines données sont illustratives » et logo KYW sur chaque page, cibles tactiles < 24 px : aucune, liens internes et externes cohérents avec le dossier (tel, e-mail, Facebook, Instagram, bonkdo, Google Maps), `robots.txt` et `sitemap-index.xml` présents dans `dist/` (le WARN de l’audit est un faux positif), `404.html` réelle avec `h1`, `title` et `lang` (la « 404 » du QA est la réponse brute du serveur, son contraste grave n’est pas reproduit sur la vraie page), reduced-motion : aucun texte caché, skip link premier arrêt de Tab, menu mobile ouvert et fermé par Échap, focus visible (outline 2 px rouge), LCP mobile 988 / 992 ms, CLS 0. 55 nombres et noms de la carte (4 entrées, 5 plats, fromages, 5 desserts, 3 menus) : 0 écart de prix, horaires et JSON-LD d’horaires conformes au dossier.

Scores /10
- Design 8 : héros à titre serif géant et assiette dans des ondes (d-01-hero), cohérent sur toutes les pages ; points faibles : zones noires vides sous « Un moulin, une rivière » (d-03) et dans la citation (histoire).
- Usabilité 7 : réservation et téléphone à portée en permanence, menu mobile correct ; mais le mur de photos mobile défile en horizontal sans accès clavier (axe sérieux) et les horaires de la page Réserver cassent « 21 h ».
- Créativité 8 : transition en disque rouge (d-90-transition-b), ondes qui reviennent au pied et sur la 404 (« Cette page est partie au fil de l’eau »), plaque ronde sticky sur la carte.
- Contenu 8 : texte propre à la maison (moulin, chute d’eau, Pierre et Anne Résimont, produits « simplement »), vouvoiement, pas de tiret cadratin ni de filler, 0 invention hors carte ; réserves ci-dessous sur la ligne du Black Angus et un alt.
- Technique 7 : build propre, perf très bonne ; 1 violation axe sérieuse (mobile), 1 modérée répétée (pied doublé), quelques images de plus de 300 Ko.

## Findings

### F0 bloquants
Aucun.

### F1 majeurs
- **F1-1 · `scrollable-region-focusable` (axe, sérieux), accueil à 390 px.** `src/pages/index.astro:71` : `<ul class="mur__liste">` fait 1446 px de large pour une fenêtre de 390 px (défilement horizontal tactile, m-04-scroll : assiettes coupées au bord), sans `tabindex`, sans `role` ni `aria-label` ; un utilisateur du clavier ne peut pas le faire défiler. Preuve : axe complet, home @390, 1 nœud ; mesure `sw 1446 / cw 390`. Correction : rendre la région focusable (`tabindex="0"` + `role="region"` + `aria-label` en français, par exemple « Photos de la maison »), ou passer ce mur en défilement lié au scroll vertical sans `overflow` propre.

### F2 mineurs
- **F2-1 · `landmark-no-duplicate-contentinfo` (axe, modéré) sur les 5 pages à 1440 et 390 px.** `src/components/Footer.astro:9` (`<footer class="pied">`) s’ajoute au `<footer>` du paquet `packages/kyw-footer`. Correction : passer le pied du site en `<div class="pied">` avec `aria-label` ou `<section aria-label="Coordonnées">` (ne pas toucher au paquet KYW) puis relancer axe pour vérifier qu’aucun `region` n’apparaît.
- **F2-2 · Carte, Filet pur Black Angus : le doute du dossier a disparu.** `src/data/site.ts:70` : « Tartare, pomme soufflée, caviar Osciètre impérial ; ou grillé, frites, béarnaise ; ou la joue confite ». `donnees.json` écrit « à confirmer : lecture du PDF en colonnes mélangées » et sans « ou ». Le site transforme trois colonnes mélangées en trois options affirmées. Correction : ne garder que « Tartare, pomme soufflée, caviar Osciètre impérial » (la partie lisible), ou garder les trois éléments sans « ou » avec une note « à confirmer » visible.
- **F2-3 · Page Réserver, horaires : « 21 h » coupé et majuscules aux jours.** `reservation/` à 1440 et 390 px (ev-planche-reservation) : la ligne « 12 h à 14 h · 19 h à 21 h » passe à la ligne entre « 21 » et « h » ; les jours sont écrits « Lundi, Jeudi, Vendredi, Dimanche » (majuscules abusives, et incohérent avec « lun., jeu., ven., dim. » du pied). Correction : U+00A0 entre nombre et « h » (et dans « à »), jours en minuscules ou en abréviations comme le pied, ou une ligne par service.
- **F2-4 · Texte sur photo « La salle, sa cave vitrée » : contraste limité sur les zones claires.** Accueil, d-05-scroll (1440) : sans texte, les 5 % de pixels les plus clairs sous le paragraphe (bouteilles éclairées, voilage) donnent 4,5 : 1 à 1440 px et 3,8 : 1 à 390 px (texte `rgb(236,232,223)`, corps 17 px) ; 1 % les plus clairs : 3,7 et 3,3 : 1. Axe classe 24 contrastes de l’accueil « à vérifier » (20 à 390) : seuls ce paragraphe et les pieds ont été mesurés ici, les autres restent non tranchés. Correction : renforcer le dégradé sombre sous ce bloc (ou descendre le texte sur la partie sombre), puis recontrôler les pixels.

### F3 finitions
- **F3-1 · alt qui ajoute un fait.** `src/lib/photos.ts:57` : « crème versée à la table » ; `photos/index.json` dit seulement « crème versée ». Retirer « à la table ».
- **F3-2 · Carte : même assiette décorative pour Entrées, Plats, Fromages et Desserts** (ev-planche-carte-1440 : plaque ronde sticky identique, cercle rouge pâle qui traverse le texte de « Filet pur Black Angus » et de « Pomme Golden »). Décor `aria-hidden`, donc sans effet d’accessibilité, mais une assiette de Saint-Jacques en face des fromages et des desserts est incohérente. Utiliser une photo par rubrique (dessert-chocolat, dessert-fleurs existent dans `src/assets/photos/`) ou la masquer sur ces deux rubriques.
- **F3-3 · Accueil, menus : la colonne de description n’est pas alignée** (début à x = 641, 644 et 633 px à 1440, d-04-scroll). Fixer la colonne de la grille (`grid-template-columns`) pour aligner les trois descriptions.
- **F3-4 · Poids des images.** 9 fichiers de plus de 300 Ko dans `dist/_astro/` ; `cascade.…_ZgQOA1.webp` (628 Ko) est plus lourd que le JPG source (497 Ko) ; `terrasse-voile` 567 Ko, `aerienne-terrasse` 498 Ko. Sans effet sur le LCP mesuré (≈ 1 s) mais à recompresser (qualité webp 70–75).
- **F3-5 · Vides noirs.** d-03-scroll : colonne de droite vide sous « Un moulin, une rivière » et ~160 px de noir avant la bande crème ; histoire : le bloc de citation laisse une page entière presque vide et l’attribution « Pierre Résimont, L’Avenir, 22 novembre 2021 » est minuscule (~11 px). Resserrer le rythme vertical et agrandir l’attribution.
- **F3-6 · `canonical` et `og:url` de `404.html` pointent vers `/eau-vive-profondeville/awwwards/404/`** (adresse inexistante) : `src/layouts/` ligne 15, ne pas poser de canonical sur la 404.
- **F3-7 · « plus jeune chef étoilé de Belgique »** (`histoire`) est affirmé sans date ni réserve alors que le dossier note 1992 (L’Avenir) contre 1994 (Michelin, « à confirmer ») ; la citation est bien sourcée, mais ajouter « selon L’Avenir » ou reprendre la formule du journal.

## Faux positifs du QA à ne pas corriger
- « Pas de `robots.txt` / de `sitemap` » : présents dans `dist/eau-vive-profondeville/awwwards/`.
- Axe grave de la « 404 » et cible 128×20 « la page d’accueil » : réponse brute de `serve.mjs`, pas `404.html`.
- `skipLinkFirst: false` : le premier arrêt de Tab est bien « Aller au contenu ».

## Ce qui est bien (à ne pas casser)
1. Le héros (titre serif en italique, assiette dans les ondes rouges, CTA et horaires dans la première fenêtre) et son déploiement sur la 404, le pied et la transition en disque rouge : une vraie signature, pas un gabarit.
2. Les données : prix, noms de plats, horaires, adresse, JSON-LD (jours et services) et liens tous conformes au dossier, et la page Réserver qui dit honnêtement qu’elle n’a pas d’outil de réservation au lieu d’en simuler un.
3. La performance et la sobriété d’accessibilité : LCP mobile ≈ 1 s, CLS 0, aucun débordement, focus rouge net, menu mobile fonctionnel, reduced-motion sans contenu caché.
