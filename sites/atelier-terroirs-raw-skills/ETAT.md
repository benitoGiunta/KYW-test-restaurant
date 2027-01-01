# ETAT · atelier-terroirs · raw-skills · phase 1 sur 3 (construction-1, 01/01/2027)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions (moulin à poivre, comptoir de carreaux verts, étiquette de barquette), choix motivé : **le moulin à poivre** (mascotte du logo + moulins de bois sur les tables, `02-terrasse.jpg`, `16-logo.png`).
- `DESIGN.md` : front matter de jetons (format design.md), principes, palette du lieu avec fichiers (R9), deux voix (Young Serif / Switzer, 42,7 Ko woff2), composants nommés (fût, bagues, mouture, guide, cran) et pages, direction photo (classement, table photo → emplacement, écartées), R1 à R22 en Do's and Don'ts, « Outils raw-skills » (O2, O7, O8, O12 retenus ; autres écartés avec raison).
- `PLAN-SECTIONS.md` : motifs par page, forme exclusive par page (scène du fût, crans de la carte, étagère de l'Atelier, plan dans un fût).
- Site Astro : `src/site.ts` (données de `src/donnees.json`, copie de donnees.json), `layouts/Base.astro` (noindex, og complet, canonical, JSON-LD Restaurant, polices préchargées, pied KYW), composants `Entete`, `Pied`, `Fut`, `Bagues`, `Mouture`, `Guide`, `Reserver`, `LienExterne`, `Fleche` (seule source d'icône SVG, R21), pages `index`, `carte`, `atelier`, `infos`, `404`, `styles/global.css`.
- `public/` : favicon.ico/png, apple-touch-icon, 4 og 1200×630 composées (PIL), 2 polices.
- Build OK (`scripts/q.sh atelier-terroirs-raw-skills-build node scripts/build-site.mjs sites/atelier-terroirs-raw-skills`) ; `verifier-livraison.mjs` : OK R19 ; tous les prix de la carte retrouvés dans `carte/index.html` (R12) ; « Prix affiché sur place » une fois.

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée, révélation liée au moulin : rotation de la tête du fût, interaction signature des crans, transition de page avec `view-transition-name` sur le fût/titre), survols à 2 propriétés sur tous les liens (pied compris, vérifier), reduced motion.
- `npx @google/design.md lint` + export ; Socle D (Refero, web-typography, Emil) non téléchargé en phase 1.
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
