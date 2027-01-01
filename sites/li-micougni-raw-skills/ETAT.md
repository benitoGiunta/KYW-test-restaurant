# ETAT · li-micougni · raw-skills · après la phase 3 (construction-3)

## Fait
- Direction « l'ardoise gravée » (DIRECTION.md) : audit observations / hypothèses, 3 directions sur objets réels (ardoise gravée `08`, banquettes `03`, grill `02`), choix motivé sur 4 critères écrits.
- DESIGN.md : principes, palette du lieu avec fichiers (R9), deux voix (Bespoke Slab 700 / Switzer 400-600, 58,3 Ko, auto-hébergées, préchargées), 4 composants R1 (Ardoise, Arc gravé, Trois traits, Arches) et leurs pages, direction photo (classement, table photo → emplacement, écartées justifiées), R1-R22 en Do's and Don'ts, « Outils raw-skills » (retenus : O2, O7, O9, O10, O12).
- PLAN-SECTIONS.md : sections par page, forme exclusive par page, R11 (53 lignes → grille régulière + index collant), R13, R15, R16.
- Site Astro de zéro : `src/data.ts` lit `data/restaurants/li-micougni/donnees.json` (aucun fait en dur hors reformulations), pages accueil, carte, la-maison, infos, 404 ; en-tête sticky avec le logo réel ; pied du restaurant + pied KYW ; og 1200×630 composés (PIL), favicon, apple-touch-icon, canonical, JSON-LD Restaurant sans horaires.
- Build OK : `scripts/q.sh li-micougni-raw-skills-build node scripts/build-site.mjs sites/li-micougni-raw-skills` ; `verifier-livraison.mjs` OK (R19, R21, mention KYW unique, h1 unique, aucun « à confirmer » visible).
- Mesures rapides (Playwright, 1 passe, pas une QA) : h1 100,8 px accueil / 89,3 px pages à 1440 ; scrollWidth = largeur à 1440 et 390 sur les 4 pages ; h1 des pages intérieures entre 180 et 242 px du haut à 1440 (R18) ; les 52 prix de la carte retrouvés (R12) ; numéro en très grand sur infos seulement (R16).

## Fait en phase 2 (construction-2)
- Mouvement « la gravure » (R10) : `src/styles/motion.css` + `src/scripts/motion.js` (vanilla, inline par Astro), classe `html.motion` posée en tête seulement sans reduced motion ; sans JS ou en reduced motion tout est peint d'emblée.
  - Entrée : h1 peint d'emblée (LCP, élément partagé) ; photo du héros qui se pose (scale 1,06 → 1), arc du logo qui se trace (1,4 s), surtitre / chapeau / actions qui montent (décalés de 120 ms) ; même séquence sur le premier écran des pages intérieures et de la 404.
  - Révélation liée à l'objet : arcs gravés tracés à l'entrée dans l'écran, trois traits des en-têtes et du pied qui s'incisent, conduites des rubriques de carte gravées ligne après ligne ; blocs de contenu qui montent (seulement sous le pli au chargement, aucun clignotement).
  - Signature : survol d'une ligne de carte (carte, grillades et ardoises de l'accueil) = les trois traits de la conduite s'incisent un à un, le plat avance d'un cran, le prix passe en brique.
  - Transition de page entre documents (`@view-transition { navigation: auto }`, sans routeur) : h1 = élément partagé (`view-transition-name: titre`, groupe 560 ms, ancien titre éteint en 180 ms avant l'arrivée du nouveau), en-tête fixe ; le nom est retiré au `pageswap` si le h1 est hors écran. Vérifié : `pagereveal.viewTransition` présent accueil → carte.
  - Survols à 2 propriétés et plus : boutons (pilule → coins 14 px d'ardoise, soulèvement, flèche qui avance), lien texte (soulignement creusé + couleur + flèche), onglets d'en-tête et d'index (fond + coins + décalage), logo (rotation), pied du restaurant (couleur + soulignement + décalage), numéro (couleur + approche). Pied KYW intact.
- Index de carte qui suit la lecture : `est-lue` + `aria-current` + marqueur trois traits orange, onglet ramené au centre de la barre en mobile (scrollTo horizontal, la page ne bouge pas).
- R16 : une action principale par écran : quand un bouton plein de la page est visible, celui de l'en-tête passe au trait orange (`html.cta-visible`).
- Mobile : index collant recalé sous l'en-tête (108 px mesurés à 390, `top: calc(6.75rem - 1px)`, était 7,6 rem = 14 px de jour) ; 404 : débordement de 1 px de l'arc corrigé (`overflow-x: clip` sur `.perdu`). Accueil 390×844 : image 108-401, h1 380-543, CTA bas à 738 px (R17 tenu).
- Pied du restaurant passé de `<footer>` à `<section aria-label>` (contentinfo en double avec le pied KYW).
- Mesures (Playwright, une passe) : scrollWidth = largeur sur les 5 pages à 390 et 4 pages à 1440 ; après défilement complet, 0 bloc non révélé et 0 arc non tracé ; reduced motion : pas de `html.motion`, 0 animation calculée ; 0 erreur console. Build OK, `verifier-livraison.mjs` OK (polices 58,3 Ko).

## Fait en phase 3 (construction-3)
- QA, 5 corrections et R15 : voir CONTROLE.md et RAPPORT.md. Build final OK.

## Reste
- Socle D non téléchargé ; passage 390 → 800 → 390 non rejoué ; à 768 px le héros recadre fortement la photo paysage (net, assumé).

## Décisions et hypothèses
- Conduites « trois traits » des lignes de carte : gardées en marque de taille fixe centrée dans l'espace plat / prix (étirées, elles perdraient le dessin du logo et le tracé en `pathLength`).
- Pas de CTA collant mobile : restaurant de réservation, pas de commande.
- Aucune dépendance ajoutée ; le prefetch Astro (`prefetchAll`, survol) déjà en place sert la transition de page.

- Horaires : une phrase sûre « Du mardi 17 h au dimanche 17 h, fermé le lundi » (les créneaux midi/soir de donnees.json sont « à confirmer ») ; aucun tableau, aucun statut ouvert/fermé, pas d'`openingHoursSpecification`.
- Réservation : CTA principal `tel:` (téléphone réel) ; formulaire de contact du site actuel en lien externe sur infos.
- Privatisation, noms des administrateurs, avis Infobel/Nonoresto, « desserts maison » : omis (absents de donnees.json ou non sûrs).
- Menu de la semaine : « Prix sur place » (une seule fois) ; « dès juin » retiré (date ambiguë).
- Photos de plats `09`, `10`, `11` : alt descriptif neutre, plat non nommé ; seules la salade au chèvre (`15`) et le saumon fumé (`12`) sont nommées (sujet de `photos/index.json`).
- Écartées : `01` (doublon de 15), `13`, `14` (qualité 3), `16` (visages de clients).
- `pnpm install --filter` modifie `pnpm-lock.yaml` : restauré par `git checkout`, jamais commité.
