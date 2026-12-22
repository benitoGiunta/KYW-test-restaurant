# ANTISLOP.md · yayami · portfolio

antislop active: during (session override : consigne R&D de la session mère). Skills : antislop 4.1.4 (commit 39f240b) + ui, copywriting, human, layoutmobile ; frontend-design (anthropics/skills c82f95b) ; avoid-ai-writing-fr 1.0.0 (1dac06d).
Design Read : voir DESIGN.md (ENERGY 3 / RHYTHM 3 / MOTION 3). Impeccable 4.13.20 : 22 signalements avant (gradient-text 8, dark-glow 7, tight-leading 6, hero-eyebrow-chip 1), 0 après.

## Changements
- Texte en contour (`.tube`) : dégradé transparent + `background-clip: text` inutile retiré, le contour seul suffit.
- Lueurs : halo du point « ouvert » et du jour courant retirés, pulsation infinie `braise` retirée ; la lueur du titre d'accueil (enseigne) reste la seule.
- Libellés en capitales espacées (méta, statut, familles, onglets de la carte, nom au-dessus du H1) passés en casse de phrase ; le statut n'est plus une capsule bordée.
- Numéros décoratifs 01/02 retirés (règles et carte ne sont pas des séquences) ; règles marquées d'un trait rouge court.
- Flèches → retirées des boutons internes ; une seule ↗ sur le lien qui quitte le site (commande en ligne).
- Les trois modes de commande ne sont plus trois cartes identiques : lignes typographiques, valeur en display à gauche.
- Interlignage des phrases en display relevé à 1,3 ; survol de la carte en aplat au lieu d'un lavis en dégradé ; `outline: none` du formulaire retiré.
- 11 textes réécrits (fausse amplitude « du chirashi bowl à la Sakana Box », écho répété de « commande en ligne, sept jours sur sept », listes inflationnistes, 404 à chute, libellés inutiles).

## Delivery Gate (rapport complet)
### Bloc 1 · Hard Gate
- R-02 PASS : aucun « — » dans le texte rendu (contrôle `innerText` des 6 pages).
- R-03 PASS : 390 px, `scrollWidth - innerWidth = 0` sur les 6 pages ; « dès 30 € » insécable ; boutons de coin 44 px.
- R-17 PASS : chiffres = prix, horaires, codes postaux, remise du dossier client.
- R-18 PASS : aucun avis ni témoignage.
- R-23 PASS : logo et photos du client, aucun visuel créé.
- R-24 PASS : 11 liens internes, 0 cassé ; ancres de la carte présentes.
- R-25 PASS : accent 5,78:1, muted ≈ 8:1 sur `#0a0a0c` ; libellés agrandis (xs → s).
- R-26 PASS : liens et boutons réels (pages, `tel:`, commande en ligne) ; aucun contrôle placebo.
- R-27 PASS (sans objet) : aucune vue de données chargée ; statut d'ouverture calculé avec repli texte.
- R-28 PASS : pas de FAQ.
- R-32 PASS : `:focus-visible` global en contour accent ; `outline: none` du formulaire supprimé.
- R-33 PASS : modifications faites dans les sources (`.astro`, `.css`, `site.ts`), pas de script de patch livré.
- R-34 PASS (sans objet) : thème unique.
- R-35 PASS : build OK ; Chromium, 6 pages × desktop 1440 et mobile 390, 0 erreur console ; liens internes vérifiés un à un (11/11).
- R-36 PASS : aucune revendication.
- R-37 PASS : DESIGN.md tiré de la direction existante.
- R-38 PASS : aucun contenu inventé.
- R-39 PASS : `cursor: pointer` du moteur, `lang`, `<title>` uniques, landmarks, un H1 ; mouvement coupé sous `prefers-reduced-motion`.
- R-40 PASS : images dimensionnées, héros `fetchpriority="high"` non paresseux ; aucun score mesuré annoncé.
### Bloc 2 · Purpose-Gate
- R-01 PASS : plus de dégradé décoratif ; le halo de la lampe est le motif (révèle les photos).
- R-04 PASS : aucune icône.
- R-06 PASS : capitales limitées aux titres Panchang (enseigne), plus aucun libellé espacé.
- R-07 PASS : aucun fond grille.
- R-08 PASS : une seule flèche ↗, sur le lien externe (signale la sortie du site).
- R-09 PASS : plus de capsule ; le statut est une ligne d'information.
- R-10 PASS : flou sur la seule barre d'ancres de la carte (lisibilité au-dessus des listes).
- R-12 PASS : aucune ombre portée.
- R-13 PASS : une lueur, le titre d'accueil (enseigne).
- R-14 PASS : modes en lignes ; menus de la carte en grille de deux colonnes (formules de même nature, liste de prix).
- R-19 PASS : volets du héros, halo, scène collante ; plus de boucle infinie.
- R-22 PASS : aucune illustration.
### Bloc 3 · Liveliness
- Dials déclarés : oui (3/3/3). Cohérence : sections variées (volets, liste, mosaïque bord à bord, scène collante, lignes). Point focal : titre néon / mosaïque. Blanc structurel : oui. Un accent : rouge. Motif : tube néon. Design Read déclaré : oui.
### Bloc 4 · Craftsmanship & Quality Locks
- C-1 à C-5 PASS ; R-05 PASS (ordre propre au restaurant, pas de héros + 3 cartes) ; R-11 PASS (rayon 0) ; R-15 PASS (« Commander », « Appeler », « La carte ») ; R-16 PASS ; R-20 PASS ; R-21 PASS (nuit = identité du client) ; R-29 PASS ; R-30 PASS ; R-31 PASS (raisons ci-dessus et dans DESIGN.md).

**Résultat : PASS**
