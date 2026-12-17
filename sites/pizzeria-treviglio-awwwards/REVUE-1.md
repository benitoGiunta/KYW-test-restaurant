# Revue awwwards · Pizzeria Treviglio · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : la pizza vue comme trois couches (sauce, mozzarella, basilic) devenues trois fonds pleins rosso / bianco / verde, titres Tanker géants, ronds de photo, anneau de texte qui tourne autour de la Margherita et transition de page en cercles concentriques.

Scores /10 :
- Design 8 : identité tricolore tenue sur 5 pages (`planche.png` home, `a-propos-1440-full.png`), hiérarchie nette ; retirer 1 point pour l'anneau coupé et les accents tronqués.
- Usabilité 7,5 : menu mobile OK (`menu-390-open.png`, Échap referme), CTA « Réserver » en en-tête, ancres de la carte toutes présentes, 11 liens internes en 200 ; accents illisibles sur les titres (F1).
- Créativité 8,5 : transition « napper » (`d-90-transition-a/b/c`), anneau Margherita, pas de cartes égales ni de dégradé ; pas d'AI slop relevé.
- Contenu 7,5 : 68 plats, prix, horaires, tél., e-mail, adresse, réseaux sans écart avec `donnees.json` (script : 0 écart sur nom, prix, description) ; un décompte faux (F2-3), un détail inventé (F2-5), avis étiquetés « auteurs non indiqués » (honnête).
- Technique 8 : 0 erreur console, 0 requête en échec (5 pages x 1440/390/360), LCP mobile 1024 ms, CLS 0, 214 Ko max, `reduced` : 0 élément caché, JSON-LD `Restaurant` avec adresse et 12 plages d'horaires sur chaque page ; réserves F2-1 et F2-2.

Couverture : QA-revue1 (accueil, carte, « 404 » brute de `serve.mjs`) lu avec ses 3 planches ; captures postérieures au `dist/` (20:40 contre 20:38) et `src/` plus ancien (17:13), donc réutilisées. Pages non couvertes par le QA (a-propos, reservation, vraie `404.html`) mesurées par script maison (launch + axe-core complet + débordement + liens + balises, 5 pages x 3 largeurs) et captures dans `.shots-pizzeria-treviglio-awwwards-revue1/ptrev1/`.

## Findings

### F1 (majeur)
- **F1-1 · Accents tronqués sur les grands titres (français faux à l'œil).** Les `h2` en `data-split="lines"` masquent chaque ligne (`reveal.ts:26 mask: 'lines'`) avec `line-height` 0,88 à 0,92 (`site.css:13-16`) et seulement 0,08 em de marge (`engine.css:68`) : l'accent est coupé en trait plat. Preuve : `ptrev1/planche-accents.png` (1440 px, après reveal complet) : « À TABLE » lu « A TABLE » (accueil), « LA PÂTE REPOSE » (accueil), « ENTRÉES FROIDES » et « ENTRÉES CHAUDES » (carte), « LE FOUR, LA PÂTE, LA TABLE » (a-propos), « PAR TÉLÉPHONE » (reservation) ; le `h1` « RÉSERVER » n'est pas touché. Présent aussi à 390 px. Axe et `shoot.mjs` ne le voient pas. Correction : dans `engine.css:68`, ajouter la marge haute au masque (`.split-line { padding-top: 0.22em; margin-top: -0.22em; padding-bottom: 0.08em; margin-bottom: -0.08em; }`) ou passer le masque à `overflow: visible` une fois le reveal terminé ; revérifier ces 6 titres par captures d'élément x2.

### F2 (mineur)
- **F2-1 · L'anneau de texte du hero dépasse à droite de la fenêtre.** `svg` de l'anneau : `right` = 1056 / 1323 / 1413 / 1489 / 1583 px pour des fenêtres de 1024 / 1280 / 1366 / 1440 / 1536 (soit 32 à 53 px hors champ ; 1920 : 1781, OK). `body { overflow-x: clip }` cache le défilement (`scrollX` reste 0) mais les lettres de « tomate · mozzarella » sont coupées en tournant (`home/d-01-hero.png`, `k-02-focus.png` : « E » et « M » collés au bord). Le QA annonce « débordement : non » : faux négatif dû au `clip`. Correction : borner l'anneau (`right` ≤ 100vw - gouttière) ou réduire sa taille / décaler son centre entre 1024 et 1536 px.
- **F2-2 · axe `landmark-no-duplicate-contentinfo` (moderate) sur les 5 pages**, nœud `.footer` (pied du site + `kyw-footer`, deux `contentinfo`). Axe lancé par le QA ne le remonte pas (« 0 violation » annoncé à tort). Preuve : `ptrev1/res.json`, 15 cas sur 15. Correction : le pied du site en `<div>`/`<section aria-label="Coordonnées">`, en gardant `kyw-footer` comme seul `<footer>` (conforme à la leçon commune).
- **F2-3 · Décompte faux sur l'accueil.** `index.astro:48` affiche « La carte, en 5 chapitres » puis « 68 plats » : les 5 lignes (25+4+9+10+19) font 67 ; la carte annonce « 68 plats en 6 chapitres » (accompagnements : 1). Correction : « 6 chapitres » avec la ligne « Accompagnements 3 € », ou « 67 plats ».
- **F2-4 · Photos agrandies au-delà de leur source (300 px, dossier « qualité 3 »).** À 1440 px : `08-four-bois…webp` (340 px de large) affichée à 554 px (x1,63), `01-pizza…` 340 px à 384 px ; douceur visible sur `d-05-scroll.png` (accueil). Correction : plafonner les ronds à ~340 px ou les accompagner d'un fond flou, comme le recommande `photos/index.json`.
- **F2-5 · T-invente léger.** `a-propos` : « dans la voûte de briques » : le `sujet` de la photo dit « four à bois en briques », ni le dossier ni les photos ne parlent de voûte. Correction : « dans le four à bois en briques ».

### F3 (finition)
- **F3-1 · `public/og.png` rogné.** Le sous-titre est coupé (« Pizzas au feu de bois à ») et les boutons dépassent en bas (`ptrev1/og-small.png`) ; ETAT.md du constructeur le signale déjà (« OG à regénérer »). Recomposer 1200 x 630 avec titre + devise complète.
- **F3-2 · Répétition accueil / a-propos.** « La pâte repose, le four fait le reste. Pâte à longue pause, façonnée à la main, cuite au feu de bois » (accueil) redit « La pâte repose longtemps, puis se façonne à la main… » (a-propos) ; la page « Le four » tient en 3 paragraphes sous un héros de 490 px presque vide. Raccourcir l'un des deux et resserrer le héros.
- **F3-3 · Survol sans retour sur le lien courant** : `h-03` « Carte » sur la page carte (`report.json` carte : `noHoverChange`). Ajouter le même soulignement que les autres liens ou assumer l'état courant.
- **F3-4 · `<title>` « Le four » vs lien de nav « Le four » mais URL `/a-propos/`** : cohérent, aucune action ; à signaler seulement si le client veut « À propos ».

### Faux positifs du QA écartés (ne pas corriger)
- « 404 : violation axe `color-contrast` 4,36:1 » et « cible 128x20 » : capture de la réponse brute de `serve.mjs`. La vraie `404.html` (h1 « Il manque une couche », 2 boutons, `noindex`, mention, logo) : 0 violation axe, 0 cible < 24 px, 0 débordement, 3 largeurs.
- « no robots.txt, no sitemap » : `robots.txt`, `sitemap-index.xml` et `sitemap-0.xml` existent dans `dist/pizzeria-treviglio/awwwards/`.
- `skipLinkFirst: false` : le premier arrêt clavier est bien « Aller au contenu ».
- `mm/dd/yyyy` dans le champ date : locale du Chromium de test.
- `.margherita` à `right` 1514 px mesuré en pleine animation : `scrollX` reste 0 (body `overflow-x: clip`), aucun défilement horizontal réel (hors F2-1).

## Contrôles réussis (preuves)
- Build : `dist/pizzeria-treviglio/awwwards/` présent (5 pages + 404), QA-revue1 exit 0.
- Console / requêtes : 0 / 0 sur 5 pages x 3 largeurs (`res.json`). Liens internes (11) tous en 200 ; ancres `#pizzas #salades #antipasti #primi #secondi #accompagnements` toutes résolues.
- Balises : 1 `h1`, `lang="fr"`, `noindex, nofollow` (conforme au prompt § 3.3), title et description uniques, OG présent, JSON-LD valide, un seul logo KYW, mention « Maquette KYW, certaines données sont illustratives » sur chaque page.
- Faits : 68 plats (nom, prix, description) identiques à `donnees.json` ; tél. fixe et mobile, e-mail, adresse, horaires, Facebook et Instagram identiques ; avis : 3 des 6 extraits, mot pour mot, étiquetés « auteurs non indiqués » ; aucune note Google ni récompense inventée ; formulaire honnête (`mailto:`, « la demande n'est envoyée qu'une fois le message expédié »).
- Contrastes : blanc sur rosso 5,26:1, `--c-muted` sur rosso 5,22:1, sur bianco 5,70:1, sur verde 7,86:1 (calcul sur les jetons de `tokens.css`) ; les 8 « à vérifier » d'axe sont des fonds en dégradé ou pseudo-élément (boutons nappe, anneau), pas des échecs.
- Mobile 390 : composition propre (`planche-mobile.png`), menu `aria-expanded` Menu/Fermer, Échap rend le focus ; `reduced` : 0 élément caché ; focus visible (`:focus-visible` 3 px, `k-02-focus.png`).

## Ce qui est bien (à ne pas casser à la révision)
1. La grammaire tricolore : un fond plein par bande, titres Tanker géants, ronds de photo, et la transition en cercles concentriques (`d-90-transition-*`) ; aucun des tics « AI slop » habituels.
2. Le contenu : carte intégrale fidèle, textes courts, vouvoiement, ton propre à la maison (« Trois couches, trois couleurs », « Il manque une couche »), honnêteté sur les avis et le formulaire.
3. La sobriété technique : 214 Ko pour la page la plus lourde, LCP mobile ~1 s, CLS 0, pas de loader ni de GL superflus.
