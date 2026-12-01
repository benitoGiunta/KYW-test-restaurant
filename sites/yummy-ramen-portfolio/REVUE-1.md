# Revue portfolio · Yummy Ramen · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un menu-rouleau japonais, ivoire, encre et sceau vermillon « YR », où douze bols défilent à l'horizontale dans une scène épinglée, puis une carte sobre en colonne centrée.

Scores /10
- Design 7 : palette et typo (Shippori Mincho, Spectral) cohérentes, titres verticaux et sceau reconnaissables (`home_1440_0/6`) ; mais ~50 % de la fenêtre vide pendant le rouleau (`home_1440_2..5`) et pages secondaires très creuses (`reservation_1440_1`).
- Usabilité 8 : 99 liens internes, 0 mort ; Tab traverse 14 arrêts avec contour visible ; CTA téléphone et commande en ligne évidents ; cibles tactiles ≥ 24 px sur 6 pages x 2 largeurs ; texte de carte à 17 px.
- Créativité 7 : le rouleau et le sceau sont une vraie signature (douze bols, traits de pinceau) ; le reste (hero photo + sections centrées + chiffres) reste convenu.
- Contenu 7 : carte copiée sans écart (89 lignes, 0 écart prix/nom, 4 ramen végétariens et menu D vegan exacts), horaires, adresse, téléphone, avis conformes ; mais répétitions sur /maison/ et deux petites inventions (F2-1, F2-5).
- Technique 8 : build OK (6 pages), 0 erreur console, 0 requête en échec, 0 débordement (scrollWidth = fenêtre à 1440 et 390), axe 0 critique/sérieux (1 modéré récurrent), LCP mobile 1,1 à 2,1 s (QA), CLS ≤ 0,001, reduced-motion sans texte caché, JSON-LD `Restaurant` avec adresse et 12 créneaux, noindex, mention et logo KYW (un seul) sur les 6 pages, état « ouvert » juste sous 5 horloges (mar. 12:20, mar. 16:30, lun. 13:00, sam. 22:40, dim. 22:10).

## Findings
Aucun F0, aucun F1 : PUBLIABLE est exclu seulement par les F2 ci-dessous.

**F2-1 · T-invente (descripteur)** · `src/data/site.ts:95` · « Tonkotsu ramen : bol classique » (accueil, rouleau, `home_1440_2`) : `donnees.json` donne `description: null` pour ce plat, rien dans le dossier ne dit « classique ». Correction : retirer le descripteur ou mettre un fait de la carte (« porc »). Les autres légendes du rouleau (« sauce soja », « pâte de miso », « légumes japonais ») sont des traductions du nom, acceptables.

**F2-2 · Axe `landmark-no-duplicate-contentinfo` (moderate)** · nœud `.footer`, 6 pages x 2 largeurs (script axe-core de node_modules ; absent du QA, qui lance axe seulement sur 3 pages et le voit à 1 sur la 404 en color-contrast). Cause : le pied du site et `kyw-footer` sont deux `<footer>` de premier niveau (`footers=2`). Correction : transformer le pied du site (`src/components/Footer.astro`) en `<div>` ou `<section aria-label>` sans rôle contentinfo, en gardant le bandeau du paquet.

**F2-3 · Majuscules abusives « Mardi Au Dimanche »** · `src/styles/base.css:220` (`.horaires dt { text-transform: capitalize }`) · visible sur les 6 pages (Venir et pied : `maison_1440_5`, `reservation_390_1`). Correction : retirer `capitalize` et écrire « Mardi au dimanche » (casse du `groupe.jours`).

**F2-4 · AI slop : numéros décoratifs au-dessus de chaque titre** · `01`…`06` en vermillon au-dessus de tous les h2 (accueil 01 à 05, carte 01 à 06, maison 01 à 04, emporter, réservation : `carte_1440_1`, `maison_1440_3`, `reservation_1440_1`), sans ordre à suivre. Correction : les garder seulement sur le rouleau (où ils comptent les bols) et les retirer des titres de section.

**F2-5 · Procédures déduites** · `emporter` : « Pour une commande ou une question, le restaurant répond au téléphone. » ; `reservation` : titre « Une table » + bouton « Appeler » ; « Réserver une table » en lien de pied et nav « Réserver » sur toutes les pages. Le dossier dit « pas de module de réservation : téléphone », « réservation conseillée (à confirmer) » : la réserve est affichée sur la page, mais pas dans la phrase d'emporter ni dans le titre. Correction : ôter la phrase « répond au téléphone » (le bouton Appeler suffit) et titrer la section « Par téléphone ».

**F2-6 · Répétition sur /maison/** · la section 04 « Ce que promet la maison » (« Des ingrédients de première qualité, les plus frais possible. » / « Des options végétariennes et vegan. ») redit mot pour mot le § 01 (« ingrédients de première qualité, choisis les plus frais possible », « vegan friendly ») et la section 02 : `maison_1440_4`. Correction : supprimer la section 04 (`valeurs`) ou la remplacer par un fait nouveau (paiement, horaires).

**F2-7 · Plan « schéma indicatif » faible et illisible en mobile** · `src/components/Plan.astro`, `base.css:213` (`.plan__texte--petit { font-size: 9px }`) : à 390 px le viewBox réduit le texte « Rue de Bruxelles » à ~6 px (`home_390_5`, `reservation_390_1`) ; deux rectangles et deux traits sans aucun repère. Correction : texte du plan ≥ 12 px rendu (multiplier par largeur rendue / viewBox) ou le retirer ; ajouter un lien Itinéraire visible sur la page Réserver.

**F3-1 · Typographie** · espace simple avant « € » (21 occurrences en accueil, 90 en carte, 0 U+00A0) et dans « « … » » : en mobile « (2 pcs) » casse (`carte_390_6`, « Bun bao… (2 / pcs) ») ; « oeuf », « boeuf » sans ligature dans 5 noms de plats de la carte (donnée client : mettre œ à l'affichage). Correction : U+00A0 avant « € », « ! », « : » et à l'intérieur des « », œ.

**F3-2 · Horaires** · deux formats (« 12:00 à 15:30 » dans les listes, « jusqu'à 15 h 30 » dans l'état) ; au bureau la colonne Horaires du pied passe sur trois lignes (« 12:00 à / 15:30, 18:00 / à 22:30 », `maison_1440_5`). Correction : « 12 h à 15 h 30, 18 h à 22 h 30 » et colonne plus large.

**F3-3 · Horaires et adresse répétés** sur la même page (bloc Venir puis pied : accueil et réservation), signalé par l'audit (WARN « phrase répétée »). Correction : pied réduit à l'adresse et au téléphone sur ces deux pages.

**F3-4 · Photos réutilisées** : seulement 4 images ; gyoza et tempura reviennent dans le pied de chaque page, puis en galerie (accueil, maison) ; héros carte = gyoza, héros réservation = même ramen que l'accueil ; héros ramen de 1000 px agrandi à 1440 px, léger flou connu. Correction : un seul emplacement pour les deux vignettes du pied (ou les retirer des pages qui ont déjà la galerie).

**F3-5 · Rouleau** : au bureau ~50 % de la fenêtre vide au-dessus des cartes de bols, sans visuel de plat ; en mobile le défilement horizontal n'est suggéré que par la carte suivante tronquée (« She », `home_390_2`). Correction : agrandir les noms de bols, ajouter une indication « 1 / 12 » ou un trait de progression.

**F3-6 · og.jpg** : recadrage brut de la photo héros, sans nom ni mention (`og.jpg`, 130 Ko) ; acceptable, à titrer si le temps le permet.

Notes de contrôle (pas des findings) : le « pas de robots.txt / sitemap » du QA est faux (`robots.txt`, `sitemap-index.xml`, `sitemap-0.xml` présents dans `dist/yummy-ramen/portfolio/`) ; la « 404 » de la planche du QA est la réponse brute de serve.mjs, la vraie `404.html` a lang, title, h1, noindex, mention et logo (0 axe sérieux) ; le « contraste 1,00 » de l'en-tête dans mon script est le texte blanc sur photo (faux positif) ; les h1/h2 en SplitText ont `scrollWidth > clientWidth` sans coupure visible.

## Ce qui est bien
1. La signature « rouleau » (douze bols épinglés, traits de pinceau, sceau YR en fin de course) est lisible, identifiable et tient en clavier, mobile et reduced-motion ; à ne pas casser.
2. La carte est complète et fidèle (89 lignes, 0 écart), lisible à 17 px, avec marqueurs « végétarien » et « épicé » justes ; les trous du dossier sont déclarés (« à confirmer », « photo illustrative », e-mail absent).
3. Fondations propres : 0 console, 0 débordement, 0 lien mort, état ouvert/fermé correct sous cinq horloges, JSON-LD complet, noindex, mention et logo KYW uniques sur chaque page.
