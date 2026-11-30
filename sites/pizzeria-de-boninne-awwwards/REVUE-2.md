# Revue awwwards · La Dolce Vita (Pizzeria de Boninne) · passe 2
Verdict : A_CORRIGER (0 F0, 0 F1 ; 4 F2 dont 2 violations axe que shoot.mjs et le QA ne voient pas, et 1 effet de bord de la correction du F0)
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une pizzeria au feu de bois dont l'identité est l'arche de la bouche du four (cadres en arche, flamme orange, transition brique), sombre et braise, sobre et tenue de l'accueil au 404 « Cette page n'est pas au menu ».

Scores /10 (auto-notation `self`, pas de critique jury : pas d'outil Agent en session d'agent) :
- Design 8 : hero en arche, titre serif, frise Midi/Soir ; les vides sont resserrés (115/75 px au lieu de 176/112) mais l'arche vide de « Crée ta pizza » reste une grande zone sans contenu (`c-d-home-2`).
- Usabilité 8 : appel et réservation à un clic, 12 Tab = 12 arrêts distincts avec contour visible, nom de la maison de retour dans l'en-tête mobile (lien 179x44 à 390 et 412 px).
- Créativité 7 : concept cohérent, aucune nouveauté depuis la passe 1.
- Contenu 8 : 0 fait faux, 0 invention restante (grep « Quatre cents » : 0 dans `dist/` et `src/`) ; retenu par une phrase répétée 3 fois (F2-C) et deux tournures molles non reprises.
- Technique 8 : 0 erreur console, 0 requête en échec, 55 liens internes sans écart, LCP mobile 0,95 à 1,6 s, CLS 0 sauf réservation 0,033 ; mais axe complet à 2 violations (F2-A, F2-B).

## Couverture et méthode
- Fraîcheur : `dist/` (21:28) postérieur à `src/` (`find -newer` vide) ; captures du QA (`.shots-…-revue2/`, 21:28 à 21:34) postérieures au `dist/`, réutilisées pour l'accueil. Le QA ne couvre que accueil, carte et 404 brute : les pages touchées par la révision (histoire, réservation, `404.html` réelle) sont de mon fait.
- Serveur à moi : port 4771, PID 31841, arrêté en fin de tâche. Scripts maison (axe-core de `node_modules` à 2 positions de défilement, console, requêtes, débordement, balises, 5 pages x 1440/390/360 px) ; détail d'en-tête à 412/390/360/320 ; LCP/CLS sous CPU x4 + 4G, 2 passes, 5 pages ; reduced-motion sur 3 pages ; 2 planches PIL (11 captures bureau, 12 mobile) lues.
- Texte : extraction du texte rendu des 4 pages hors carte confrontée à `dossier.md` et `donnees.json` (horaires, jours fériés « fermé le midi », canette offerte, emballage 1,50 €, plats cités sur l'histoire, « depuis 12 ans ») : 0 écart. Carte non relue (inchangée depuis la passe 1 : 86 plats, 0 écart).

## Vérification des corrections annoncées (REVISION-1)
| id | annoncé | constaté | statut |
|---|---|---|---|
| F0 | pied : « Un four à bois traditionnel, des ingrédients frais. » | présent sur les 5 pages ; « Quatre cents » absent du `dist/` et de `src/` ; phrase sourcée (dossier : « four à bois traditionnel, ingrédients frais ») | OK, mais voir F2-C |
| F2-1 | méta sans nombre, constante `ANNEES` | `<title>` et description de l'accueil et de l'histoire sans nombre ; accueil : « Depuis 12 ans à Boninne (selon le site actuel) » ; reste « 12 ans » dans le h1 et le corps de l'histoire sans la mention (source = dossier, tolérable) | OK (F3-F) |
| F2-2 | 1 seule photo sur l'accueil | `main picture` = 1 sur l'accueil ; 2e cadrage remplacé par l'arche seule (`c-d-home-2`) ; MAIS la photo source reste 800x534 affichée à 554x738 px (hero) : agrandissement x1,4 à DPR 1, x2,8 à DPR 2, bord de croûte mou ; histoire reprend la même photo | PARTIEL (F2-D) |
| F2-3 | nom visible jusqu'à 24 rem, padding 0,5 rem | 412 et 390 px : lien 179x44, texte 163 px, `scrollWidth` = fenêtre ; 360 et 320 px : lien 34x44, nom masqué mais `aria-label` conservé, pas de débordement | OK |
| F2-4 | padding-block réduit d'un tiers | 1440 px : `.statement` 115/115, `.paire` 75/75, `.services` 75/105 (conforme) ; mobile 390 px : 43/43, 32/32, 32/53, plus de vide de 300 px (`c-m-home-3`) | OK |

## Findings (triés par gravité)

### F0
Aucun.

### F1
Aucun.

### F2
- **F2-A · `aria-prohibited-attr` (axe serious) sur l'accueil** : `<p class="statement__text display" data-split="lines" aria-label="Un four à bois traditionnel, …">` (SplitText pose `aria-label` sur un `<p>`). Mesuré à 1440, 390 et 360 px, absent du QA (axe de shoot.mjs : 0) et de REVUE-1. Correction : option `aria: 'none'` de SplitText (ou `role="text"`/retrait de l'attribut) sur `.statement__text` et tout autre bloc `data-split` ; relancer axe.
- **F2-B · `landmark-no-duplicate-contentinfo` (axe moderate) sur les 5 pages** : `footer.site-footer` (`src/components/SiteFooter.astro`) et `footer.kyw-footer` sont deux `<footer>` de premier niveau. Correction : changer le pied du site en `<div>`/`<section aria-label>` ou le placer dans un `role` non contentinfo ; garder `packages/kyw-footer` intact.
- **F2-C · Effet de bord de la correction du F0 : phrase répétée** : « Un four à bois traditionnel, des ingrédients frais. » est en pied de chaque page, juste après « Un four à bois traditionnel, des ingrédients frais, des recettes authentiques » (accueil, bloc `.statement`) et, sur l'histoire, après le corps, les trois étiquettes « Four à bois traditionnel / Ingrédients frais / Recettes authentiques » et la méta (4 occurrences de la même idée). REVUE-1 demandait d'éviter la répétition. Correction : une phrase de pied autre et sourcée, par exemple « Pizzas, pâtes et gratinés, du mardi au samedi. » (dossier : horaires et carte), ou retirer la ligne du pied.
- **F2-D · Photo du hero agrandie (F2-2 non soldé)** : source `histoire.jpg` 800x534 (fichiers servis 800x534 et 400x267) recadrée en portrait 554x738 px ; `c-d-home-0`, `c-m-home-0` : croûte et fond flous. Correction : afficher le cadre à ≤ 400 px de large (ou cadre paysage) ; ne pas réutiliser le même cliché plein cadre sur l'histoire, ou le réduire.

### F3
- **F3-A · Logo en rectangle noir pur sur fond brun** (histoire, `c-d-hist-2`, bord net visible) : donner au cadre la couleur du panneau ou détourer.
- **F3-B · Deux appels à la réservation à la suite sur l'histoire** (« À table, simplement » puis « À table. » du pied).
- **F3-C · « Le plus simple : un coup de téléphone. »** (réservation) : préférence non sourcée ; « Réservez par téléphone ou via le formulaire du restaurant. »
- **F3-D · Cibles de 23 px de haut** (1 px sous 24) : lien téléphone du hero 104x23, « Voir le plan » 89x23, « Facebook » 81x23 (bureau seulement ; liens en ligne, exemptés par WCAG 2.5.8 pour les deux derniers).
- **F3-E · CLS de la réservation 0,033** sous CPU x4 + 4G, reproductible en 2 passes (`resa__side`, `hero__cta` bougent) : sous le seuil de 0,05, à réserver si la police change.
- **F3-F · Histoire : « 12 ans de four à bois »** (h1) fusionne deux faits du dossier (« depuis 12 ans » et « four à bois ») et n'a pas la mention « selon le site actuel » de l'accueil.
- **F3-G · « oeuf cru »** sans ligature (`src/data/carte.ts:29-30`) alors que le reste écrit « œufs ».

## Ce qui est bien (à ne pas casser à la correction)
1. Le concept arche / bouche du four, tenu partout, et le rythme resserré par la révision (115/75 px bureau, 43/32 px mobile).
2. La rigueur des données : horaires, jours fériés, canette offerte, emballage, plats de l'histoire : 0 écart au dossier ; avis et réseaux à `null` ; photo marquée « illustrative, origine à confirmer ».
3. La robustesse : en-tête mobile lisible avec le nom (179x44), focus visible sur 12 arrêts, reduced-motion à 0 texte caché sur 3 pages, 55 liens sans écart, 0 erreur console, LCP < 1,7 s.
