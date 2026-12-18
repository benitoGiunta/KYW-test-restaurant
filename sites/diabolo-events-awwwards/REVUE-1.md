# Revue awwwards · Diabolo Events (enseigne publique La Piste Mettet) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un « Grand Prix de la Raclette » sur fond encre, rouge course et jaune chrono, où chaque table devient une écurie, la carte se lit en « manches » et les secteurs 1 à 3 rythment le défilement, avec damier et transition « Au stand » entre les pages.

Scores /10
- Design 7,5 : identité forte et tenue (Panchang en capitales, damier, rouge/jaune sur encre), hiérarchie nette sur les 5 pages ; retirés : titres de manches coupés sur la carte (`carte-1440`), logo du pied illisible.
- Usabilité 7 : CTA « Réserver une écurie » / « Appeler » toujours à portée, réservation vers le vrai formulaire du client (`https://lapiste-bistro.be/#inscription`) ; retirés : liens de la page Réserver à 21 px de haut, boutons collés à 390 px.
- Créativité 8 : le concept course (écuries, manches, secteurs, « Hors piste », « Au stand ») est tenu jusque dans la 404 et le vocabulaire de la carte ; mouvement et transition sobres.
- Contenu 8 : 0 écart de prix ou de nom sur 18 lignes de carte, 3 formules et l'option Qualifs confrontés à `donnees.json` ; retirés : une phrase interne laissée visible, « sous les fenêtres » non sourcé.
- Technique 7,5 : build OK (5 pages), 0 erreur console, 0 requête en échec, 0 débordement de page à 390/768/1440, CLS 0, LCP mobile 1,0 à 2,0 s (QA) ; retirés : un contraste axe serious, un doublon de landmark sur toutes les pages.

Méthode : QA-revue1.md et ses planches réutilisés (dist 12:59, captures 13:06, `src/` plus ancien que le dist). Ses trois pages (accueil, carte, 404 brute) ne couvraient ni `histoire`, ni `reservation`, ni le vrai `404.html` : mesure maison (axe-core de `node_modules`, console, requêtes, débordement, cibles, balises, 5 pages x 1440/390/768) et planches sur ces pages, puis mesure des titres par `Range` à 7 largeurs (390 à 1920). Faux positifs du QA ignorés : « no robots.txt / no sitemap » (présents dans `dist/diabolo-events/awwwards/`), « 404 » brute de `serve.mjs`, « titres La Piste Mettet ≠ slug » (voulu : l'enseigne publique est La Piste, voir F2-3).

## Findings (triés par gravité)

F0 : aucun. Build OK, 0 fait faux (carte, formules, horaires, adresse Mettet, téléphone 0499 47 94 95, e-mail, saison 19/11 au 07/02, fournisseurs conformes à `donnees.json`), 0 métrique ou avis inventé, mention « Maquette KYW, certaines données sont illustratives », logo KYW et `noindex, nofollow` présents sur les 5 pages (conforme au prompt § 3.3).

F1-1 · Titres de manches coupés ou chevauchés sur la carte (desktop, 1024 à 1920 px)
- Fichier : `src/styles/site.css:110-111` (`.manche__titre { grid-column: 1 / span 4 }` + `h2 { font-size: var(--t-l) }`), titres dans `src/pages/carte.astro:18` et `:31`.
- Preuve : capture `.shots-diabolo-events-awwwards-revue1/relect/carte-1440-full.png` (« L'ÉCHAPP » rogné, « LA LIGNE D'ARRIVÉ » rogné, « FORMULES ÉCURIE » qui passe sous « La Grande Tablée »). Mesure `Range` contre la boîte du h2 : « L'échappée » 553 px pour 437 px à 1440 ; 561/466 à 1536 ; 561/544 à 1920 ; « Formules écurie » 502/437 à 1440 (`scrollWidth` 502 > `clientWidth` 437, chevauche la colonne des plats) ; à 1024, 5 titres sur 7 dépassent (396/307). OK à 768 et 390. Invisible pour axe, `scrollWidth` de page et le QA (qui a pourtant capturé la page).
- Correction : réduire `--t-l` dans `.manche__titre h2` (ou `font-size: clamp(1.6rem, 3.2vw, 3rem)`), élargir le titre à `span 5` avec les plats en `span 7`, ou passer le titre au-dessus des plats en dessous de 75 rem ; `overflow-wrap: normal` est déjà bon, ne pas couper les mots. Remesurer `Range.width <= box.width` sur tous les h2 à 1024, 1280, 1440, 1536, 1920.

F1-2 · Contraste 3,73:1 sur la phrase du bandeau rouge, à 1024 px et moins
- Fichier : `src/styles/site.css:46` (`.statement .petit`), texte `src/pages/index.astro:34`.
- Preuve : axe `color-contrast` serious à 390 et 768 px, `.petit` `#f1ece2` sur `#e5301f`, 3,73:1 pour 18,7 px (390) et 22,1 px (768), seuil 4,5:1 (le texte passe en « grand » à 1440, pas de violation). 12 à 14 « à vérifier » axe par page, non bloquants.
- Correction : fond rouge un cran plus sombre (par exemple `#c8281a`, 5:1 avec `#f1ece2`) pour le bandeau entier, ou texte `#fff` à 1,0 d'opacité en gras 600 ; remesurer par script canvas 1x1 aux trois largeurs.

F2-1 · Deux `<footer>` de premier niveau sur toutes les pages
- Fichier : `src/components/Pied.astro:6` (`<footer class="pied">`) + `KywFooter` (`src/layouts/Base.astro:3` et `:70`).
- Preuve : axe `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages aux 3 largeurs (15/15).
- Correction : passer `<footer class="pied">` en `<div class="pied" role="presentation">` ou le garder en `<section aria-label="Coordonnées">` ; ne pas toucher à `packages/kyw-footer`.

F2-2 · Logo de La Piste illisible dans le pied (rouge sombre sur fond encre)
- Fichier : `src/components/Pied.astro:27` (`logo.src`, issu de `photos/04-logo-la-piste-creme.png`, une version « sur fond crème »).
- Preuve : `p-mob.png` et `p-desk.png` : « LA PISTE / RACE. FOOD & DRINKS » à peine visible en bas à droite (desktop) et à gauche (mobile) ; alt « Logo de La Piste Mettet » donc nom accessible OK mais logo invisible.
- Correction : poser le logo sur une pastille crème (`background: #f1ece2; padding: .5rem`) ou le retirer du pied (le nom est déjà en en-tête et en texte).

F2-3 · Note de travail visible dans le texte public, identité Diabolo / La Piste non tranchée
- Fichier : `src/pages/histoire.astro:15` (« Le lien exact entre les deux enseignes sera confirmé avec le restaurant. »).
- Preuve : `p-desk.png`, colonne de texte de la page « La tour » ; `donnees.json` > `manques` : « Lien juridique Diabolo Events / La Piste non prouvé ». Le site publie sous le nom La Piste Mettet (lieu Mettet, non Namur) alors que le client de la liste est Diabolo Events.
- Correction : retirer la phrase du texte visible (la garder en commentaire de source ou dans RAPPORT.md), garder « Diabolo Events (BCE 0741705847) » en pied seulement ; l'écart Namur / Mettet et le site actuel déjà abouti restent à signaler à l'orchestrateur (déjà dans `dossier.md`).

F2-4 · « Le circuit sous les fenêtres » non sourcé
- Fichier : `src/pages/index.astro:20`.
- Preuve : aucune occurrence de « fenêtre » dans `dossier.md`, `donnees.json`, `site-actuel/` ; seuls « 2e étage de la tour du circuit » et « ascenseur » sont prouvés.
- Correction : « Une raclette à volonté, une table devenue écurie, au 2e étage de la tour du circuit. »

F2-5 · Texte à 12 px (desktop)
- Preuve : mesure `getComputedStyle` : 12 nœuds sur la carte (nature des manches : « Entrées », « Raclettes »…, « Secteur 1 », libellés « Départ », « Réserver », « Saison 19.11 au 07.02 »), 7 sur l'accueil (`hero__depart`, `top__chrono`, mention KYW du composant). La nature de la manche et la note des formules sont des informations utiles, à ≥ 14 px.
- Correction : `.manche__titre p` et `.hero__depart` à 0,875 rem minimum.

F3-1 · Cibles de 21 px de haut sur la page Réserver : « Ouvrir le plan », « Site de La Piste », « Instagram » (390 px : 100x21, 112x21, 75x21 ; 768 px + e-mail 170x21) ; `src/pages/reservation.astro:28`. Correction : `padding-block: .4rem` sur `.lien` de cette ligne (comme `.lien-nav`, `site.css:19`).

F3-2 · Boutons « Réserver en ligne » / « Appeler » collés à 390 px sur la page Réserver (`p-mob.png`, 2e colonne, espace vertical ~0 contre 0,75 rem dans le héros d'accueil). Correction : même `gap` que `.hero__actions` (`site.css:36`) sur le conteneur des boutons de `reservation.astro`.

F3-3 · `aria-label` sur un `<span>` sans rôle : `src/pages/index.astro:15` (`.hero__dates`), axe « à vérifier » `aria-prohibited-attr` (390, 768, 1440). Correction : `role="text"` ou retirer l'`aria-label` et mettre un `<span class="sr-only">`.

F3-4 · Vide de ~200 px sous la liste « La carte en cinq manches » sur l'accueil desktop (entre la dernière ligne et « Voir toute la carte », `p-home.png`, colonne 1) : le bouton est calé en bas de la hauteur de la photo. Correction : `align-self: start` sur le bouton ou placer la photo en `sticky`.

F3-5 · `og.png` composé en Helvetica de repli, sans la police Panchang du site (ouvert : fond encre, titre blanc et rouge, damier, dates) ; lisible et factuel. Correction facultative : recomposer avec Panchang.

## Ce qui est bien (à ne pas casser à la révision)
1. Le concept course tenu partout : écuries, manches, secteurs 1 à 3 dans l'en-tête, « Hors piste » en 404, transition « Au stand » ; le tout sans scroll-jacking, CLS 0, 60 fps mobile (QA).
2. Fidélité des données : carte de 18 lignes, formules 44/65/95 €, Qualifs 15/20 €, horaires de saison en JSON-LD `Restaurant` avec `validFrom`/`validThrough`, adresse de Mettet, bouton de réservation vers le vrai `#inscription` du client, aucun avis ni chiffre inventé.
3. Mobile 390 px réellement recomposé (titres en 3 lignes, CTA empilés, carte en rubriques) et reduced-motion sans texte caché ; `noindex`, mention KYW, logo KYW lazy mais chargé (`naturalWidth` 720), `<html lang="fr">`, un seul `h1` par page, 404 designée (`404.html` réel) sans erreur console.

## Mesures de contrôle
Build : OK (QA-revue1). Console 0 / requêtes en échec 0 sur 15 cas (5 pages x 3 largeurs). Débordement page : 0. Liens internes : tous résolus par le serveur (aucun 404 relevé) ; liens externes non testés (réseau). Violations axe : 1 serious (F1-2), 1 moderate récurrente (F2-1). Findings : F0 0, F1 2, F2 5, F3 5.
