# ETAT · parfums-d-asie-raw-skills · phase 1 sur 3 (30/12/2026)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions ancrées (lanterne au médaillon, bar bleu, table fuchsia), choix motivé : **la lanterne carrée suspendue** (photos 00, 01, 02, 05).
- DESIGN.md (front matter design.md : couleurs, typo, composants) : principes, palette du lieu (laque, papier, rouge-lanterne, or ajouré), deux voix (Gambetta 500 / Switzer 400-600, 55 Ko woff2 préchargés), R1-R22 en Do's and Don'ts, 4 composants de l'objet (cadre-lanterne, médaillon, cordon, halo), direction photo et table photo → emplacement, « Outils raw-skills » (O6, O7, O8, O11, O12 retenus ; autres écartés avec raison).
- PLAN-SECTIONS.md : sections par page, formes exclusives, R11/R13/R15/R16 logés.
- Pages : accueil (scène lanterne + h1 chevauchant, rangée de 6 menus-lanternes, spécialités, appel), carte (ouverture + vedette n° 40, index collant, 9 familles repliables à médaillons numérotés, menus détaillés, appel), la salle (côte à côte, 2 espaces, frise suspendue, appel), infos (numéro en très grand, grille horaires 7 × 2, plan stylisé SVG, notes publiques, appel), 404 de marque.
- Données : `src/data.js` importe directement `data/restaurants/parfums-d-asie/donnees.json` (122 lignes, 6 menus). Les 128 prix sont sur la carte (contrôle : 0 manquant). Numéro en très grand : une seule fois (infos).
- Build OK (`scripts/q.sh parfums-d-asie-raw-skills-build node scripts/build-site.mjs sites/parfums-d-asie-raw-skills`), `verifier-livraison.mjs` : OK R19 (og 1200 × 630 ×4, favicon, apple-touch, canonical, JSON-LD, 404, polices 55 Ko, aucune image non WebP, 0 glyphe R21, mention KYW unique via KywFooter).

## Reste (phases 2 et 3)
- R10 mouvement : entrée (cordon qui descend, lanterne qui s'allume), révélation au défilement (balancement des menus-lanternes), interaction signature (survol du médaillon), transition de page avec élément partagé (`view-transition-name` sur le h1/cadre), survols à 2 propriétés sur tous les liens (pied compris) ; filtre texte de la carte (JS, R11).
- QA navigateur (non faite) : R3 (vide du premier écran, hauteur de la scène `62svh`), R4 (h1 ≥ 88 px à 1440 : clamp 8,4vw → 120 px, à mesurer), R5 (DPR 2), R8 contrastes calculés, R11 hauteur mobile de la carte (< 6 000 px : familles 1-2 ouvertes seulement), R17 premier écran 390 × 844 (CTA dans l'écran ?), R18, R22 (390/768/1280), CONTROLE.md et relecture R20.
- `npx @google/design.md lint` + export CSS, Refero, web-typography, Emil Kowalski : non téléchargés en phase 1 (budget de réponses) ; à faire en phase 2.
- `pnpm index` non lancé (laisse la session mère régénérer `dist/index.html`).

## Décisions et hypothèses
- Pas de photo de plat (aucune dans le dossier) : stratégie R7 = système typographique + médaillons numérotés ; héros = la salle aux lanternes (R6).
- Photo 00 (1920 px) dans un cadre-lanterne ≤ 1240 px (R5) plutôt qu'à fond perdu (O2 écarté). 08 (visages) et cachet écartés. 04 utilisée dans la frise de la salle (et non sur infos : le plan stylisé y tient le rôle visuel).
- R14 : commande en ligne et livraison (« à confirmer ») non affichées ; horaires du site retenus (champ `horaires`), sans statut ouvert/fermé ; mardi midi « Fermé, sauf jour férié ».
- Réservation = lien `tel:` (outil réel : téléphone ou e-mail) ; e-mail en second.
- Logo réel recoloré en rouge-lanterne (#B3121F) dans l'en-tête papier.
- Lanterne.astro ne lit pas `src.width` (sinon Astro copie le JPEG d'origine dans dist/, échec R19) : largeur native passée par seuil (1920 ou 720).
