# ETAT · atelier-terroirs · raw-skills · phases 1 et 2 sur 3 (construction-2, 01/01/2027)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions (moulin à poivre, comptoir de carreaux verts, étiquette de barquette), choix motivé : **le moulin à poivre** (mascotte du logo + moulins de bois sur les tables, `02-terrasse.jpg`, `16-logo.png`).
- `DESIGN.md` : front matter de jetons (format design.md), principes, palette du lieu avec fichiers (R9), deux voix (Young Serif / Switzer, 42,7 Ko woff2), composants nommés (fût, bagues, mouture, guide, cran) et pages, direction photo (classement, table photo → emplacement, écartées), R1 à R22 en Do's and Don'ts, « Outils raw-skills » (O2, O7, O8, O12 retenus ; autres écartés avec raison).
- `PLAN-SECTIONS.md` : motifs par page, forme exclusive par page (scène du fût, crans de la carte, étagère de l'Atelier, plan dans un fût).
- Site Astro : `src/site.ts` (données de `src/donnees.json`, copie de donnees.json), `layouts/Base.astro` (noindex, og complet, canonical, JSON-LD Restaurant, polices préchargées, pied KYW), composants `Entete`, `Pied`, `Fut`, `Bagues`, `Mouture`, `Guide`, `Reserver`, `LienExterne`, `Fleche` (seule source d'icône SVG, R21), pages `index`, `carte`, `atelier`, `infos`, `404`, `styles/global.css`.
- `public/` : favicon.ico/png, apple-touch-icon, 4 og 1200×630 composées (PIL), 2 polices.
- Build OK (`scripts/q.sh atelier-terroirs-raw-skills-build node scripts/build-site.mjs sites/atelier-terroirs-raw-skills`) ; `verifier-livraison.mjs` : OK R19 ; tous les prix de la carte retrouvés dans `carte/index.html` (R12) ; « Prix affiché sur place » une fois.

## Fait en phase 2 (construction-2)
- Skills Emil Kowalski @ 3ee2f06 copiées dans `~/.claude/skills/` (emil-design-eng, improve-animations, choreograph, fix-layout-shift) ; jetons de courbe et durées repris (DESIGN.md § Mouvement).
- `src/styles/mouvement.css` + `src/scripts/moulin.ts` (importés dans Base ; classe `anime` posée en ligne dans `<head>` hors reduced motion) :
  entrée (texte en 4 temps, tête du fût qui se visse, photo qui se pose, opacité de l'image constante) ; révélation liée au moulin (bagues qui se serrent, têtes vissées, mouture qui tombe, tête qui tourne avec le défilement `--tour`) ; signature = crans de la carte qui suivent la lecture (`aria-current="location"`, curseur glissant, encoche en grain, barre recentrée en mobile, clic prioritaire) ; View Transitions entre documents, élément partagé `titre` (h1) et `fut`, 550 ms, ancien titre effacé avant l'entrée du nouveau ; survols à 2 propriétés dont une de forme sur tous les liens.
- Corrigé : crans collants cachés sous l'en-tête (`top` 61/92 px supposés, en-tête mesuré 89 px bureau / 111 px mobile → 88 / 110 px) ; `scroll-margin-top` mobile 180 px (la règle générale venait après la règle mobile et l'écrasait).
- DESIGN.md : `primary` et `spacing` ajoutés au front matter ; `npx @google/design.md lint` : 0 erreur, 0 avertissement ; `export --format css-vars` : 10 variables, identiques aux jetons de `global.css` (non importé tel quel).
- Mesures (script scratchpad `atr-p2-mesure.mjs`, Playwright) : aucun débordement à 390/768/1024/1280/1440 sur les 5 pages ; survols 95 liens, 0 sous 2 propriétés ; crans actifs justes à 390 et 1440 ; reduced motion : pas de `anime`, 0 animation, h1 opacité 1 ; 0 erreur console ; transition accueil → l'Atelier vue image par image (120/300/480/800 ms) : pas de superposition illisible.
- R17 (390×844, accueil) : logo dans l'en-tête (0–111), h1 167–274 (entier), CTA bas à 409, fût 493–834 : marque, image et CTA dans le premier écran.
- R16 : pas de CTA collant mobile (restaurant-bar à réservation, pas un restaurant de commande) ; le bouton « Réserver » de l'en-tête sticky reste visible en mobile.
- Build OK, `verifier-livraison.mjs` : OK R19.

## Reste (phase 3)
- Contrôle C complet, `CONTROLE.md`, relecture R20 (captures faites par l'agent « captures »).
- À juger sur capture : chevauchement du h1 accueil sur le fût (142 px à 1440, 105 px à 1024 : « Terroirs » passe sur la photo) ; h1 de l'Atelier posé à côté du fût (écart 48 à 89 px, pas de chevauchement : R3 ne vise que le héros de l'accueil, à trancher) ; rendu du plan SVG ; contraste accent sur bois clair au survol (4,19:1).
- Premier écran de l'Atelier à 390 : fût 493–871, déborde de 27 px sous le pli (page intérieure, acceptable).

## Reste (ancien, phase 1)
- Phase 3 : contrôle C complet (captures 1440/390 de chaque page, R3/R4 mesurés, naturalWidth R5, R17 premier écran mobile, R22 390/768/1280), `CONTROLE.md`, relecture R20.
- Points à vérifier en capture : chevauchement du h1 sur le fût (`margin-right: -30%`) à 1024–1280 ; hauteur de l'en-tête mobile (crans collants à `top: 92px`, valeur supposée) ; rendu du plan SVG ; contraste accent sur bois clair au survol (4,19:1, survol seulement).

## Décisions et hypothèses
- Faits : seulement `donnees.json`. Maison Delahaut, Blanche de Namur, quatre vignerons, produits locaux : champ `valeurs`. Noms des vignerons, salles (capacités, prix), Suarlée, « cocktails maison » : dans dossier.md seulement, donc omis.
- R14 : date de build comparée aux périodes. Menu de L'Atelier (07/12–20/12/2026) et plats à emporter (semaine du 11/12) affichés « Exemple : … » une fois la période passée ; Menu des Fêtes masqué après le 31/12/2026 (fin supposée, aucune date dans les données). Aucun statut ouvert/fermé.
- « Spécialité artisanale à la trancheuse » : prix null → « Prix affiché sur place », description illisible omise.
- Horaires : tableau uniquement sur infos (midi/soir dérivés : ouverture avant 16 h / fermeture après 18 h), une ligne dans le pied.
- Téléphone en très grand une seule fois (infos). Réservation = lien Odoo réel (externe signalé) + téléphone.
- Polices : Young Serif 400 + Switzer 400 seulement (Switzer 600 ferait dépasser 60 Ko).
- Photos écartées : 07, 08, 10, 13, 14, 20 (raisons dans DESIGN.md).
- `pnpm install --filter` a modifié `pnpm-lock.yaml` : non commité.
