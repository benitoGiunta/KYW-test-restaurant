# ETAT · brasserie-francois-raw-skills · fin de phase 1 (30/12/2026)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules) et appliquées.
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (sous-main noir et or, plafond de l'étage, casserole de moules), critères écrits, choix : **sous-main noir et or au monogramme BF** (`site-actuel/desktop-haut.png`, `photos/11-logo.png`).
- `DESIGN.md` : frontmatter design.md, `npx @google/design.md lint` = 0 erreur (1 avertissement : jeton `muted-on-secondary` non référencé par un composant), export `css-vars` → `src/styles/tokens.css`. Palette du lieu avec fichiers, deux voix (Oswald / Libre Caslon Text), composants R1 (Anneau, Ruban, Sous-main) et pages, table photo → emplacement, R1–R22 en Do's and Don'ts, « Outils raw-skills » (retenus : O1 adapté, O6, O7, O10, O12 ; écartés avec raison).
- `PLAN-SECTIONS.md` : 4 pages + 404, motifs par section, R11/R13/R15/R16 logés.
- Pages : `/` (scène pleine page h1 + anneau moules, 5 plats à prix, salle, valeurs en sous-main, appel), `/carte/` (index collant en rubans, vedette moules en sous-main, 2 signatures en anneau, 9 familles en `<details>` fermés, 63 lignes), `/etage/` (côte à côte salle classée, réceptions, grille de tarifs du brunch), `/infos/` (terrasse, tableau des horaires en sous-main, plan stylisé à anneau, numéro géant unique), `404` de marque.
- Données : `src/data.ts` lit `donnees.json` ; états selon la date de build : choucroutes seulement en décembre-janvier, tarifs du brunch 2026 → 2027, brunch hors juillet-août. Vin maison dédoublonné (R15). E-mail « à confirmer » omis (R14).
- Polices woff2 auto-hébergées : oswald.woff2 (variable) + caslon.woff2 = 45,4 Ko. og.png 1200×630 composé (logo + moules en anneau), favicon.svg, favicon-32, apple-touch-icon.
- Build OK (`scripts/q.sh bf-rs-build node scripts/build-site.mjs sites/brasserie-francois-raw-skills`) ; `verifier-livraison.mjs` : R19 complet ; glyphes R21 = 0 ; tous les prix de la carte retrouvés (R12).

## Reste (phases 2 et 3)
- R10 mouvement : séquence d'entrée, révélation de l'anneau au défilement, interaction signature (anneau qui tourne d'un cran au survol des plats), transition de page à élément partagé (h1), survols à 2 propriétés sur tous les liens (pied compris : vérifier), reduced-motion.
- R11 : filtre de carte (JS en amélioration) ; ouvrir la famille ciblée quand on clique l'index (les ancres pointent sur des `<details>` fermés : script `open` au clic) ; mesurer la hauteur mobile (< 6 000 px).
- R16 : CTA collant mobile non requis (pas de livraison) ; vérifier « une action principale par écran » sur captures.
- R3/R4/R17/R18/R22 : mesures en navigateur (premier écran 1440×900 et 390×844, h1 ≥ 88 px, h1 intérieur < 500 px, débordements 390/768/1280). Point à surveiller : en mobile l'en-tête passe sur deux lignes (nav en défilement) ; `.index-carte` collant à `top: 6.6rem` est une estimation à mesurer.
- R9 : changements de section « dessinés » encore sobres (seulement filets/bords) : ajouter un bord en arc d'anneau entre sections en phase 2.
- R20 + CONTROLE.md (tableau R1–R22 avec preuves) en phase 3. `pnpm index` non lancé (phase intermédiaire).

## Décisions et hypothèses
- 4 pages + 404 : le brunch et la salle classée forment la page « L'étage » (esprit du lieu), le brunch se tenant dans la salle de l'étage (donnees.json, `manques`).
- Photo 02 écartée (même sujet que 03), 12 écartée (texte incrusté, qualité 2). Héros : 06 (accueil, anneau 480 px ≤ 683), 09 (étage), 10 (infos) ; la carte s'ouvre sans photo héros (typographique).
- Notes d'avis (Petit Futé, Google) non affichées : « à confirmer » dans la source.
- Refero, web-typography, Modern Web Guidance et Emil Kowalski non téléchargés en phase 1 (budget de 40 réponses) ; à charger en phase 2 pour le mouvement (Emil) et la vérification typographique.
- Une flèche SVG unique (`Fleche.astro`) pour CTA et liens externes, « (nouvel onglet) » masqué (R21).
