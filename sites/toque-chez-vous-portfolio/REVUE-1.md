# Revue portfolio · Toque & Chez Vous · passe 1
Verdict : A_CORRIGER (0 F0, 2 F1, 5 F2, 7 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un mur de flyers collés (fuchsia, lilas, jaune, noir) où chaque section est une affiche posée sur le mur, avec des étiquettes de titre en serif italique sur fond noir et un texte en mono qui fait « papier photocopié » ; l'identité du client (noir, rose, serif italique) est tenue.

Base de la revue : build à jour (dist 12:54, postérieur à `src/`, `find -newer` vide), QA-revue1 (3 pages seulement, sa « 404 » est la réponse brute de serve.mjs) complété par deux scripts maison sur mon propre serveur (port 4761, PID 1809, arrêté par `kill`) : 8 pages dont `/404.html` réel × 1440 et 390 px (axe-core complet de `node_modules` à 2 positions de défilement, console, requêtes, débordement, balises, JSON-LD, cibles < 24 px), 4 captures de défilement par page sur les 7 pages (planches `.shots-toque-chez-vous-portfolio-revue1b/pl-desk-a|b.png`, `pl-mob-a|b.png`, toutes ouvertes), LCP/CLS sous CPU x4 + 4G en 2 passes, reduced-motion, Tab, loader. Texte extrait de `dist/` (textContent, pas seulement innerText) et confronté à `donnees.json`, `dossier.md` et `site-actuel/`.

Scores /10
- Design 8 : direction nette et tenue (flyers, aplats fuchsia/lilas/jaune, étiquettes noires), hiérarchie lisible desktop et mobile (`pl-desk-a`, `pl-mob-b`), aucune trace de gabarit ; points faibles : texte courant en mono 13 px sur la carte (22 nœuds) et photos d'événements illustratives.
- Usabilité 8 : parcours devis clair, lien d'évitement en 1er Tab, focus visible partout (outline sur 9 arrêts), 0 débordement à 1440 et 390 (scrollWidth = fenêtre sur 16 cas), 0 cible < 24 px ; menu « fêtes » et agenda lisibles.
- Créativité 7 : concept collage cohérent et mobile pensé (pas du desktop écrasé), mais l'idle se limite à 4 px de translation et la page chef/salle reste très classique (photo + carte de texte).
- Contenu 6 : faits du dossier exacts (adresse, téléphone, e-mail, devise, 8 déc 18 h, 75 €, 58 €, 40 personnes, carte des menus : 0 écart avec `donnees.json`) ; mais « en province de Namur » inventé, « chef et fondateur » et une phrase de récit non prouvés, « dix jours » faux, « suite dans le PDF » sans PDF.
- Technique 7 : 0 erreur console, 0 requête en échec, CLS 0, LCP mobile 1,0 s (home, chef) mais 2,53 et 2,56 s sur /menus/ ; axe : `aria-prohibited-attr` serious sur 6 pages et `landmark-no-duplicate-contentinfo` sur 8, que le QA et le RAPPORT (« 8 pages à 0 violation axe ») n'ont pas vus.

## Findings

### F1 majeurs
- **A11Y-1 · aria-prohibited-attr (serious), 6 pages × 2 largeurs.** SplitText pose `aria-label` sur des `<p>`/`<span>` (`p.manifeste__phrase` ×6 sur l'accueil, `span.etiquette` sur menus, toque-box ×2, salle, chef ×2). Preuve : axe-core complet, home-1440 et home-390 (6 nœuds), menus, toque-box, salle, chef. Absent de QA-revue1 (axe de shoot.mjs ne le signale pas). Fichier : `src/engine/reveal.ts:24` (`SplitText.create(el, { … })`). Correction : passer l'option `aria: "none"` à SplitText et laisser le texte réel lisible (ou poser `aria-hidden` sur les copies `.split-line` et un `<span class="sr-only">` avec le texte), puis relancer axe : 0 `aria-prohibited-attr`.
- **T-invente-1 · « en province de Namur » (zone de service non prouvée).** Absent de `dossier.md`, `donnees.json` et `site-actuel/` (grep « province » : 0 résultat) ; le dossier dit seulement « le service se fait chez le client ». Présent dans le texte visible `/devis/` (« Le service à domicile se fait chez vous, en province de Namur. »), dans la meta description de l'accueil, dans `og:description` et dans le JSON-LD `description`. Correction : « Le chef vient chez vous. » (devis) et retirer « en province de Namur » de la description et du JSON-LD (`Base.astro` / `site.ts`), ou le marquer « illustratif ».

### F2 mineurs
- **A11Y-2 · landmark-no-duplicate-contentinfo (moderate), 8 pages × 2 largeurs.** `<footer class="footer">` du site (`src/components/Footer.astro:8`) + `<footer>` de `packages/kyw-footer`. Correction : le pied du site devient `<section class="footer" aria-label="Contact">` ou `<div>` ; garder le `contentinfo` du paquet KYW (non modifiable).
- **PERF-1 · LCP mobile de /menus/ > 2,5 s.** 2528 et 2560 ms (2 passes, CPU x4 + 4G) ; QA : 2516 ms. Accueil 1024/1020, chef 996/1008, CLS 0. Le loader ne l'explique pas seul (is-loaded à 2,4 s hors throttling, sous le seuil de 2,6 s). Correction : image du premier bloc `fetchpriority="high"` et `loading="eager"`, `preload` du fichier -640 ; vérifier que l'image LCP n'est pas celle de l'onglet « Menu assis » chargée après le script.
- **T-faux-1 · « pendant dix jours avant Noël » (After Work de Noël, du 7 au 17 déc).** 7 au 17 = 11 jours ; le dossier ne donne que les deux dates. Fichiers : `src/data/site.ts:101` (detail), visible sur `/agenda/`. Correction : « du 7 au 17 décembre, avant Noël ».
- **T-invente-2 · récit du chef non prouvé.** `/chef/` : « Quentin Dupont, chef et fondateur » (le dossier : date de création « inconnu »), « avant de cuisiner chez vous sous son propre nom », « il a ouvert La Salle sur Demande à Spontin, pour recevoir jusqu'à quarante convives quand la maison ne suffit plus » ; `/salle/` et accueil : « Le chef y cuisine, à la demande, pour la tablée entière ». Seuls prouvés : diplôme 2011, 5 maisons, ouverture de la salle en juillet 2025, 40 personnes. Correction : « Quentin Dupont, chef », supprimer « sous son propre nom » et « quand la maison ne suffit plus » (« En juillet 2025, La Salle sur Demande ouvre à Spontin, jusqu'à 40 personnes. »).
- **T-ref-1 · « (suite dans le PDF) » ×2 sur /menus/** (Walking dinner B, Buffet BBQ : « … réduction au poivre (suite dans le PDF) », « … miel/soja… (suite dans le PDF) »). Le site ne propose aucun PDF : renvoi mort. Source : `src/data/carte.json` (reprise du PDF client). Correction : retirer la parenthèse et finir proprement la ligne, ou écrire « menu complet sur devis ».

### F3 finitions
- **Agenda `24, 25, 31 déc`** affiche « à confirmer » en heure (`src/components/Agenda.astro:17`, `e.heure` absent → « à confirmer ») : ces dates sont certaines, seule l'heure d'ouverture des commandes manque. Correction : « Traiteur » ou pas de sous-ligne pour cet événement. Captures `c-agenda-1440-1`, `c-agenda-390-1`.
- **Ponctuation** : « Le chef cuisine à la demande : Tarif sur devis : … » (deux deux-points et majuscule), `src/pages/agenda.astro:19`.
- **Répétition** : « Tarif sur devis : le prix dépend du nombre de convives, du lieu et du menu. » sur accueil, menus (chapeau), devis, agenda (`site.tarifsDevis`, `site.ts:77`) ; l'audit en signalait 5 sur /menus/ avant correction. Garder 2 occurrences.
- **Tautologie** « Le service à domicile se fait chez vous. » (accueil, devis).
- **Dates en dur** : « mardi 8 décembre à 18 h », « 7 au 17 déc », « 24, 25, 31 déc » deviennent fausses après le 8 déc ; déjà noté dans ETAT.md (retrait au 08/12).
- **Photos d'événements** : l'agenda illustre l'Atelier, l'After Work et le menu des fêtes avec `mise-en-bouche`, `siphon`, `asperges` (alts corrects pour la photo, mais l'asperge n'est pas au menu des fêtes). À marquer ou à remplacer par une photo neutre.
- **Corps de texte 13 px** (22 nœuds de la carte et des méta) et 12 px (2) en mono, sur 1440 comme sur 390 ; 15 px pour le reste. Passer la carte à 14 px au moins.

## Vérifications sans écart (pour mémoire)
- Build OK, 8 pages ; 0 erreur console et 0 requête en échec sur 16 cas ; 0 lien mort (16 liens distincts : 7 internes présents dans `dist/`, externes conformes au dossier : Fillout, Facebook, Instagram, lasallesurdemande.com, matossurdemande.be, tel, mailto).
- 1 `h1` par page, `lang="fr"`, `noindex, nofollow`, mention « Maquette KYW, certaines données sont illustratives. » et 1 logo `.kyw-footer__logo` sur les 8 pages ; `/404.html` réel : title « Page introuvable », h1, footer KYW.
- `color-contrast` : 3 nœuds (accueil) et 2 (chef) vus pendant un reveal ; 0 après repos de 2,5 s et défilement lent (faux positifs de reveal). Le 4,36:1 de la 404 brute du QA concerne le `serve.mjs` brut, pas `/404.html`.
- Reduced-motion à 390 : 0 texte caché sur 4 pages, scrollWidth 390. Loader 2,4 s (< 2,6 s).
- Alts : 13 photos confrontées à `photos/index.json` (champ `sujet`), 0 écart. Menu : toutes les lignes du `dist` de /menus/ trouvées dans `donnees.json` hors structure (0 plat inventé) ; prix des fêtes 58/72/82 conformes à l'affiche.
- JSON-LD : un seul bloc `FoodService` avec adresse, téléphone et réseaux, sans horaires (inconnus, donc correct) ; identique sur les 8 pages (acceptable).

## Ce qui est bien (ne pas casser à la révision)
1. Le concept collage tenu de bout en bout : étiquettes de titre noires, aplats fuchsia/lilas/jaune, pied noir avec logo-étiquette « Devis » ; la composition mobile est repensée (cartes empilées, CTA plein largeur) et non un desktop écrasé.
2. Honnêteté du contenu : aucun avis, aucune horaire ni prix inventé ; « Pas d'horaires : le chef vient chez vous », « Tarif sur devis », « à confirmer » pour l'After Work ; l'adresse affichée est celle du site client (Spontin), pas l'adresse BCE non confirmée.
3. Robustesse technique : lien d'évitement en premier arrêt, focus visible, 0 débordement de 320 à 1440 selon ETAT et 390/1440 mesurés ici, LCP 1,0 s sur l'accueil et le chef, CLS 0, reduced-motion sans contenu caché.
