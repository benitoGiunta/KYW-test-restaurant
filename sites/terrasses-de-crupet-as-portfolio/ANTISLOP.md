# ANTISLOP : Les Terrasses de Crupet, variante portfolio (copie R&D)

antislop actif : during (consigne de session de la R&D lot 2). Skills : antislop 4.1.4 (miqdadbadjuber/anti-slop @39f240b) avec antislop-ui, -copywriting, -human, -layoutmobile ; frontend-design (anthropics/skills @c82f95b) ; avoid-ai-writing-fr 1.0.0 (@1dac06d).

Design Read : site vitrine de brasserie de village pour familles et habitués, langage guinguette au trait, dial ENERGY 3 / RHYTHM 3 / MOTION 2 (voir DESIGN.md).

## Ce qui a changé
- Palette : fond crème `#efe8da` remplacé par un lin vert-de-gris `#e8ece4` pris sur le mur de la salle (cliché frontend-design n° 1 « crème + serif + cuivre »). Contrastes recalculés au script `contrast-check.py` : muted 6,31:1, texte cuivre 5,30:1, lin sur vert 6,69:1, encre sur cuivre 6,34:1.
- Titres : plus d'italique sur un seul mot (`<em>` retirés des h1/h2), plus de kicker en capitales au-dessus des titres (« La maison », « Le menu », « Horaires », « Erreur 404 ») ; les titres disent eux-mêmes la section.
- Capitales espacées retirées : boutons, noms de plats, titres du pied, bandeau d'état, étiquettes.
- Mouvement : bandeau d'état fixe au lieu du défilement infini ; badge « attrapez-moi » tournant et flottement infini des objets supprimés ; rebond `cubic-bezier(.34,1.56,.64,1)` et `bounce.out` remplacés par une sortie douce ; survol des boutons = changement de fond direct (le balayage laissait un état encre sur encre à 1:1).
- Section « Avis » retirée : aucun avis réel au dossier, la carte affichée était un slogan déguisé en témoignage (R-18, C-3).
- Pastilles de valeurs (« Convivialité », « Service attentionné »…) remplacées par une phrase avec les faits : fromages de La Petite Ferme, cafés et thés Delahaut.
- Texte réécrit (avoid-ai-writing-fr) : 22 textes (histoire, accroches de sections, 404, terrasse, chalet, méta-descriptions, CTA « Venir à table » devenu « Réserver une table », séparateur « · » de l'adresse). « au cœur de » (Tier 1) ne reste que dans la baseline du restaurant.
- Mobile : bandeau d'état réduit à l'état et aux horaires sous 640 px (il prenait quatre lignes).

## Delivery Gate (rapport complet, preuves)

### Bloc 1 : Hard Gate (toutes les réponses doivent être non)
- R-02 PASS : recherche du tiret cadratin (U+2014) dans `dist/terrasses-de-crupet-as/portfolio` = 0 occurrence.
- R-03 PASS : capture 390 x 844 et 1440 x 900, `scrollWidth - innerWidth` = 0 aux deux largeurs ; boutons de 48 px de haut.
- R-17 PASS : seuls chiffres affichés = prix, horaires, adresse, téléphone, tous issus de `donnees.json` / carte du 15 octobre.
- R-18 PASS : section avis supprimée, aucun témoignage affiché.
- R-23 PASS : photos et marque du client, aucun visuel généré ; objets au trait existants (gabarit).
- R-24 PASS : 12 liens internes vérifiés, 0 manquant ; aucune ancre orpheline.
- R-25 PASS : Impeccable après = 0 `low-contrast` (11 avant) ; paires recalculées au script (voir plus haut).
- R-26 PASS : chaque bouton a une destination (Zenchef, `tel:`, `mailto:`, pages internes, OpenStreetMap) ; le formulaire de demande renvoie vers Zenchef (existant).
- R-27 N/A : aucune vue de données chargées ; l'état « Ouvert / Fermé » du bandeau a un texte sans JS (« Horaires du jour »).
- R-28 PASS : pas de FAQ.
- R-32 PASS : 20 tabulations sur l'accueil, 20 éléments avec contour de focus visible (`outline: 3px`).
- R-33 PASS : modifications faites dans les sources (`src/styles`, `src/pages`, `src/data`, `src/motion`), aucun script de patch.
- R-34 N/A : un seul thème (pas de bascule).
- R-35 PASS : `pnpm build:site` OK (7 pages) ; accueil chargé en Chromium à 1440 et 390, 0 erreur console ; liens vérifiés un par un par script (12 internes, Zenchef, tel, mailto, OSM) ; tabulation clavier vérifiée ; tirages et objets déplaçables aux flèches (inchangé).
- R-36 PASS : aucune affirmation de performance ou de label.
- R-37 PASS : direction = DESIGN.md (section « Direction pour Anti-Slop ») ; voix du propriétaire gardée (baseline, « il fera bon se restaurer ») et notée.
- R-38 PASS : contenus réels ; les éventuels exemples restent marqués « exemple ».
- R-39 PASS : `cursor: pointer` sur les contrôles, objets déplaçables en `<button>` avec nom accessible, `lang`, `<title>`, landmarks inchangés ; plus aucune boucle de plus de 5 s ; règle `prefers-reduced-motion` de l'engine.
- R-40 PASS : images avec `width`/`height`, première image `fetchpriority="high"` et `loading="eager"`, aucun script tiers bloquant. Lighthouse : non mesuré.

### Bloc 2 : Purpose-Gate
- R-01 PASS : pas de dégradé ; cuivre = médaillon de l'enseigne.
- R-04 PASS : objets au trait = vocabulaire de la table (verre, frites, parasol), pictos de catégories liés aux plats.
- R-06 PASS : plus de capitales espacées ; Zodiak et Satoshi gardés (raison : DESIGN.md du gabarit).
- R-07 PASS : aucun fond grille ou pointillé.
- R-08 PASS : aucune flèche décorative.
- R-09 PASS : pastilles « végétarien » et « exemple » uniquement (étiquettes réelles) ; pastilles de valeurs retirées.
- R-10 PASS : flou seulement sous l'en-tête collant (1 élément).
- R-12 PASS : ombre seulement sur la carte blanche du menu (élévation de la feuille).
- R-13 PASS : aucune lueur.
- R-14 PASS : pas de grille de cartes identiques ; tirages inclinés de tailles et angles différents.
- R-19 PASS : une chute d'objets à l'arrivée, déplacement à la main ; aucune boucle.
- R-22 PASS : pas d'illustration générique.

### Bloc 3 : Liveliness
- Dials déclarés (ENERGY 3 / RHYTHM 3 / MOTION 2) : oui.
- Cohérence : sections différentes (poster, maison en split, table de tirages, feuille de menu, manifeste cuivre, horaires) : oui.
- Point focal par écran : titre du hero, puis la table de tirages : oui.
- Blancs structurants : oui (sections de 10 u).
- Un accent : cuivre (survol, cercles de prix, manifeste) : oui.
- Motif d'identité : objets au trait et tirages inclinés : oui.
- Design Read déclaré : oui (en tête de ce fichier).

### Bloc 4 : Craftsmanship et Quality Locks (non partout)
- C-1 à C-5 : PASS (raisons écrites ci-dessus et dans DESIGN.md ; aucun contrôle mort ; section avis retirée ; mobile et clavier vérifiés ; rien d'inventé).
- R-05 PASS : pas de gabarit héros + 3 cartes ; R-11 PASS : rayons variés (pilule pour les contrôles, 24 px pour les feuilles, carré pour les tirages) ; R-15 PASS : CTA « Réserver une table », « Voir la carte », « Itinéraire » ; R-16 PASS : aucun mot-buzz ; R-20 PASS : le lieu (lin vert, cuivre, tirages) ne passe pas pour un autre restaurant ; R-21 PASS : thème clair fixe, cohérent avec la salle ; R-29 PASS : 3 couleurs de cœur (vert, cuivre, encre) + paille réservée aux marques ; R-30 PASS ; R-31 PASS (une raison par choix dans DESIGN.md).

**Résultat : PASS.**

## Reste signalé par Impeccable (gardé, raison écrite)
- `cramped-padding` x 7 (une fois par page) : le grand mot « À table ! » du pied de page, volontairement coupé au ras du bas de la section verte. C'est la signature du gabarit ; l'encart des sections colorées a été ajouté par ailleurs.
