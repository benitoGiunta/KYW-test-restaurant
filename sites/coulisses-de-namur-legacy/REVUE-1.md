# Revue legacy · Les Coulisses (Floreffe) · passe 1
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : un bistrot de nuit, fond brun très sombre, titres en serif Young Serif, accent rose saumon, horaires en grands chiffres comme un comptoir ; une carte lisible en lignes nom / prix, sobre et cohérente.

Hypothèses et méthode : `QA-revue1.md` et `.shots/` étaient absents (l'agent captures n'a rien déposé). Un script maison (launch de browser.mjs, axe-core de node_modules, 8 pages x 1440 et 390 px, console, requêtes, débordement, alt, balises) a fait le travail ; planches PIL lues (desktop haut, desktop pleine page accueil et carte, mobile pleine page des 8 pages). Mesures ciblées : LCP et CLS sous CPU x4 + 4G (2 passes), menu mobile, Tab, reduced-motion, débordement à 7 largeurs. Serveur sur le port 4871, arrêté (PID 24011). Texte confronté à `donnees.json`, `dossier.md`, `site-actuel/` et `photos/index.json`.

Scores /10
- Design 7 : hiérarchie nette, comptoir d'horaires mémorable, pills cohérentes ; photos minuscules (226 à 760 px) posées telles quelles, bande CTA identique partout.
- Usabilité 8 : menu mobile OK (aria-expanded, Échap rend le focus au bouton), Tab complet avec contour 2 px visible, 0 débordement à 320, 360, 768, 820, 1024, 1280, 1920 px, réservation et téléphone à chaque page.
- Créativité 6 : l'idée « comptoir » est discrète, le reste est un gabarit de restaurant sobre ; le logo calligraphique, point fort du site actuel, est remplacé par un mot en serif.
- Contenu 7 : prix des 18 plats et horaires conformes à `donnees.json` ; vide assumé sur Boissons et Menus ; deux textes adressés au client plutôt qu'au visiteur.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 lien mort (8 pages en 200, liens internes, tel, Resto.be, Facebook, OSM présents), LCP mobile throttlé 0,7 à 1,9 s, un seul h1, lang fr, noindex partout ; 1 violation axe (moderate), JSON-LD incomplet.

Contrôles PUBLIABLE : build OK (dist présent, 8 pages), 0 erreur console, 0 lien mort, 0 fait faux, 0 invention non marquée, 0 débordement, 0 violation axe critique, mention + logo KYW + noindex présents sur les 8 pages. Il reste un finding F1 de véracité des photos et des F2.

## Findings
F0 : aucun.

**F1-1 · T-incertain · Photos présentées comme le local actuel** (`src/pages/photos.astro`, `index.astro` « Le bar et la salle », bandeau CTA). Preuve : `photos/index.json` et `dossier.md` : « photos probablement de l'ancien local de Namur (déménagement vers Floreffe), à confirmer » ; le site annonce « Nous avons déménagé : Rue Emile Lessire 1, à Floreffe » puis légende « La salle, le mur mauve, le comptoir et les tabourets » sans réserve (captures d-index-full, d-photos-haut). Correction : sous le h1 de /photos/ et près de la photo de l'accueil, une ligne marquée illustrative « Photos du local précédent, à confirmer » (même pastille que celle de Boissons) ; ne pas écrire « la salle » au présent sans cette réserve.

**F2-1 · Même photo répétée** : `lescoulisses-06.jpg` (mur mauve) est le visuel du bandeau « Une table aux Coulisses ? » sur accueil, carte, boissons, menus et contact, et figure aussi dans la galerie (grep : 1 occurrence par page). Sur les 4 pages courtes elle remplit l'écran avec la même image que le haut de page voisin. Correction : n'en garder qu'une sur l'accueil et la galerie ; ailleurs, bandeau sans image ou autre vue (`b2.jpg` pour la carte, `lescoulisses-01.jpg` pour contact).

**F2-2 · JSON-LD sans horaires** : `dist/.../index.html` contient un `Restaurant` avec adresse, geo, téléphone, mais `grep -c openingHours` = 0 ; le prompt § C exige adresse et horaires. Correction : `openingHoursSpecification` mardi à samedi 12:00-13:30 et 18:30-21:30 (données du dossier), plus `url` ; le bloc est aussi présent sur la 404 (inutile, à retirer).

**F2-3 · axe `landmark-no-duplicate-contentinfo` (moderate) sur les 16 cas** (8 pages x 2 largeurs) : le pied du site (`<footer class="pied">`) et `kyw-footer` sont deux `<footer>` de premier niveau. Correction : le pied du site en `<section aria-label="Coordonnées">` ou `<div>`, le `<footer>` restant celui du paquet KYW (non modifiable).

**F2-4 · Textes de chantier visibles par le visiteur** : « La carte des boissons et vins est à fournir par le restaurant. D'ici là : 081/83.43.83 » (boissons), « Prix des formules à fournir » (menus), « Année de l'édition à confirmer : le visuel d'origine date vraisemblablement de 2025 » (Noël). Le marquage de placeholder est conforme, mais la formulation parle au client, pas au convive ; les deux pages Boissons et Menus sont presque vides (planche d-haut : un titre, une phrase, un grand vide). Correction : formulation côté visiteur (« Carte des vins : demandez-la au 081/83.43.83 » est une procédure inventée, donc préférer « Carte à venir ») gardée en pastille « illustratif » ; ou fusionner Boissons et Menus dans la carte.

**F2-5 · Cible tactile < 24 px** : lien téléphone du bloc contact en mobile tactile, 104 x 22 px (`m-contact_`, mesure `getBoundingClientRect`) ; ETAT annonce 44 px pour les liens isolés. Correction : `min-block-size: 44px` / `display: inline-flex` sur `.contact a[href^=tel]` sous `(pointer: coarse)`.

**F3-1 · Identité perdue** : `site-actuel/` : point fort « logo calligraphique distinctif » ; le site utilise le mot « Les Coulisses » en Young Serif (comp.md/ETAT : `logo5-01.png` non essayé). Essayer le logo en blanc ou rose sur le masthead et le 404.

**F3-2 · Pas d'OG** : aucune balise `og:*`, `twitter:*` ni `canonical` (res.json, 8 pages). Pas de finding bloquant sous noindex, utile si la maquette est partagée.

**F3-3 · CLS mobile 0,044** sous CPU x4 + 4G (2 passes identiques), sources `DIV.actions` et `P.lead` du hero : bascule de police (Young Serif, Instrument Sans par Google Fonts, `display=swap`). Sous le seuil de 0,05 mais sans marge ; précharger les deux woff2 ou `size-adjust` sur le fallback.

**F3-4 · Galerie** : 10 photos affichées à leur taille native (226 à 440 px, jamais agrandies, bien), mais hauteurs inégales (266 à 340 px) sur 3 colonnes à 1440 px et grille irrégulière ; la vue large `b6.jpg` (760 x 263) reste centrée avec du vide de chaque côté sur l'accueil à 1440 px. Fixer un ratio commun (`aspect-ratio: 4/3`, `object-fit: cover`) et laisser la photo large pleine largeur de colonne.

**F3-5 · Noël** : la page est sans image alors que `noel/` contient trois visuels ; dates sans année (24 et 21 décembre) alors que le dossier dit « probablement 2025 » : déjà signalé par la pastille, à garder.

## Ce qui est bien
1. Exactitude : les 18 plats et leurs prix, horaires, adresse, téléphones (081/83.43.83 et 0485/48.88.83 pour Noël), Resto.be, Facebook, paiement et facilités correspondent à `donnees.json` ; phrases « adaptables en plat », « arrivages », « More than a drink », « Nous vous attendons avec impatience » retrouvées dans `site-actuel/` ; « Ouvert / Fermé aujourd'hui » juste (lundi 30/11).
2. Robustesse : reduced-motion = 0 animation et 0 nœud à opacité 0, 0 débordement à 7 largeurs, h1 jamais coupé, menu mobile accessible, contour de focus 2 px sur tous les arrêts.
3. Pas d'AI slop : pas d'eyebrow systématique, de cartes égales, de dégradé ni de glassmorphism ; typographie française soignée (h 30, « : » espacés, apostrophes typographiques), 0 tiret cadratin vu dans les textes.
