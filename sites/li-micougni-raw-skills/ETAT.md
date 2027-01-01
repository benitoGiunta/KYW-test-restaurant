# ETAT · li-micougni · raw-skills · après la phase 1 (construction-1)

## Fait
- Direction « l'ardoise gravée » (DIRECTION.md) : audit observations / hypothèses, 3 directions sur objets réels (ardoise gravée `08`, banquettes `03`, grill `02`), choix motivé sur 4 critères écrits.
- DESIGN.md : principes, palette du lieu avec fichiers (R9), deux voix (Bespoke Slab 700 / Switzer 400-600, 58,3 Ko, auto-hébergées, préchargées), 4 composants R1 (Ardoise, Arc gravé, Trois traits, Arches) et leurs pages, direction photo (classement, table photo → emplacement, écartées justifiées), R1-R22 en Do's and Don'ts, « Outils raw-skills » (retenus : O2, O7, O9, O10, O12).
- PLAN-SECTIONS.md : sections par page, forme exclusive par page, R11 (53 lignes → grille régulière + index collant), R13, R15, R16.
- Site Astro de zéro : `src/data.ts` lit `data/restaurants/li-micougni/donnees.json` (aucun fait en dur hors reformulations), pages accueil, carte, la-maison, infos, 404 ; en-tête sticky avec le logo réel ; pied du restaurant + pied KYW ; og 1200×630 composés (PIL), favicon, apple-touch-icon, canonical, JSON-LD Restaurant sans horaires.
- Build OK : `scripts/q.sh li-micougni-raw-skills-build node scripts/build-site.mjs sites/li-micougni-raw-skills` ; `verifier-livraison.mjs` OK (R19, R21, mention KYW unique, h1 unique, aucun « à confirmer » visible).
- Mesures rapides (Playwright, 1 passe, pas une QA) : h1 100,8 px accueil / 89,3 px pages à 1440 ; scrollWidth = largeur à 1440 et 390 sur les 4 pages ; h1 des pages intérieures entre 180 et 242 px du haut à 1440 (R18) ; les 52 prix de la carte retrouvés (R12) ; numéro en très grand sur infos seulement (R16).

## Reste (phases 2 et 3)
- R10 mouvement : entrée (arc gravé qui se trace, `pathLength="1"` déjà posé sur `Arc.astro`), révélation au défilement liée à l'objet, interaction signature (gravure au survol des lignes de carte), transition de page avec élément partagé (`view-transition-name` sur h1 ou photo de tête), survols à 2 propriétés sur tous les liens (pied compris : aujourd'hui couleur + soulignement), index de carte qui suit la lecture (marqueur trois traits sur la rubrique lue : CSS prêt, JS à écrire), reduced motion.
- Contrôle C complet (R3 vides du premier écran, R5 naturalWidth/affiché en DPR 2, R8 contrastes calculés, R17 premier écran 390×844 de chaque page, R22 à 768/1280 et 390→800→390), CONTROLE.md, relecture R20.
- Points à surveiller : accueil mobile, le CTA « Réserver une table » arrive vers 760 px sur 844 (à vérifier) ; index collant mobile posé à `top: 7.6rem` (hauteur de l'en-tête sur deux lignes, à mesurer) ; conduites « trois traits » de taille fixe (preserveAspectRatio) dans les lignes de carte, à décider (étirer ou garder en marque) ; le seam photo / schiste de la scène d'accueil a été adouci (photo en colonnes 4-13, dégradé 0,96 → 0).
- Socle D non téléchargé (Refero, design.md lint/export, web-typography, Modern Web Guidance, Emil Kowalski) faute de budget de réponses : à faire en phase 2 si le budget le permet (surtout Emil Kowalski pour R10).

## Décisions et hypothèses
- Horaires : une phrase sûre « Du mardi 17 h au dimanche 17 h, fermé le lundi » (les créneaux midi/soir de donnees.json sont « à confirmer ») ; aucun tableau, aucun statut ouvert/fermé, pas d'`openingHoursSpecification`.
- Réservation : CTA principal `tel:` (téléphone réel) ; formulaire de contact du site actuel en lien externe sur infos.
- Privatisation, noms des administrateurs, avis Infobel/Nonoresto, « desserts maison » : omis (absents de donnees.json ou non sûrs).
- Menu de la semaine : « Prix sur place » (une seule fois) ; « dès juin » retiré (date ambiguë).
- Photos de plats `09`, `10`, `11` : alt descriptif neutre, plat non nommé ; seules la salade au chèvre (`15`) et le saumon fumé (`12`) sont nommées (sujet de `photos/index.json`).
- Écartées : `01` (doublon de 15), `13`, `14` (qualité 3), `16` (visages de clients).
- `pnpm install --filter` modifie `pnpm-lock.yaml` : restauré par `git checkout`, jamais commité.
