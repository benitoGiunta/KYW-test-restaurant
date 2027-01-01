# ETAT · le-myconos-raw-skills · fin de phase 1 sur 3

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions (nappe double, store à lettrage, fronton éliminé), choix motivé. Objet directeur : la nappe blanche posée sur la nappe bleue, `photos/01-facade-terrasse.jpg`.
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 0 avertissement), export `css-vars` → `src/styles/tokens.css`. Contient les implementation principles, la palette du lieu (R9), les deux voix (Cinzel / Alegreya Sans), les 4 composants R1 (Nappe, Serviette, Rangée, Store), la table photo → emplacement, R1 à R22 en Do's and Don'ts, les « Outils raw-skills » (6 retenus : O6, O7, O8, O9, O11, O12).
- `PLAN-SECTIONS.md` : sections par page, motifs, forme exclusive par page.
- Contenu : `src/data.js` importe directement `data/restaurants/le-myconos/donnees.json` (80 lignes de carte, 2 menus groupes, horaires, histoire, presse, avis).
- Pages : accueil, carte (11 familles repliables, filtre CSS `:has` sans JS, index collant, sélection de 3 plats), groupes (deux menus en nappes jumelles), maison (récit 1986, coupure de presse, 3 plats maison), infos (grille horaires jours × services, téléphone géant unique, plan SVG stylisé, liens externes signalés), 404 de marque.
- Composants : `Entete` (Store collant), `Pied` (pied restaurant complet + Rangée), `Nappe` (Picture AVIF/WebP, srcset ≤ largeur native, affichage ≤ source / 1,5), `Serviette`, `Rangee`, `Fleche` (SVG unique, R21), `LienExterne`.
- Livraison : favicon SVG/ICO, apple-touch-icon, 5 og:image 1200×630 composées (PIL), JSON-LD Restaurant avec horaires, canonical, noindex, polices woff2 auto-hébergées (38 Ko), photos sources converties en WebP (évite l'émission des JPEG originaux dans `_astro/`).
- Build OK (`scripts/q.sh le-myconos-raw-skills-build node scripts/build-site.mjs sites/le-myconos-raw-skills`) ; `verifier-livraison.mjs` : OK R19 (6 pages). Prix : 80/80 sur la carte (83 avec la sélection), 5 plats avec prix sur l'accueil.

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée, révélation liée à la nappe qui se pose sur la bleue, serviette qui se plie en interaction signature, transition de page à élément partagé `view-transition-name` sur la nappe de tête), survols à 2 propriétés partout (pied compris, à vérifier), reduced motion.
- Phase 3 : QA navigateur (aucune capture faite en phase 1, par consigne) : R3 premier écran 1440×900 sans vide, R4 taille du h1 (clamp max 7rem = 112 px), R17 héros mobile 390×844 (CTA dans le premier écran ?), R11 hauteur mobile de la carte < 6000 px, R22 débordements (nav mobile défilante, table des horaires à 390, téléphone géant `white-space: nowrap` à 390), contraste de `.plat__desc` (#3b4466 sur blanc), `CONTROLE.md` (tableau R1 à R22) et relecture R20.
- Points à surveiller : la scène d'accueil (rangée en bas + nappe pivotée) n'a jamais été vue ; l'index mobile de la carte est collant sous un en-tête de hauteur variable (`top: 6.2rem` à ajuster).

## Décisions et hypothèses
- 5 pages : groupes séparée de la carte (offre réelle distincte, O6).
- Note Google non affichée (marquée « à confirmer » dans donnees.json, R14) ; aucune distinction.
- Fermetures de fin d'année : seules les dates ≥ date de build s'affichent (au build du 01/01/2027 : « le 1er janvier ») ; disparaît aux builds suivants.
- Adresse retenue : 8 rue de la Halle (site et menu du restaurant).
- Photos écartées : 07 (visages), 08 et 09 (doublons horodatés de 2005) ; 10 recadrée au-dessus de l'horodatage (16:9, position 50 % 30 %).
- Aucune photo de plat : stratégie R7 = système typographique fort (capitales Cinzel sur nappes).
- Police de l'og:image : DejaVu Serif (PIL ne lit pas le woff2) ; à recomposer en Cinzel en phase 3 si le temps le permet.
- Skills : les 3 skills du harnais copiées dans `~/.claude/skills/` ; `website-art-direction` appliquée (étape « stop for approval » remplacée par la consigne : décider sans question). Socle D : seul DESIGN.md (`npx @google/design.md` lint + export) utilisé ; Refero, web-typography, Modern Web Guidance et Emil Kowalski non téléchargés dans cette passe (budget de 40 réponses) : à reprendre en phase 2 (Emil Kowalski pour le mouvement).
- Alegreya Sans 700 retirée pour tenir sous 60 Ko (pas de fontTools pour sous-ensembler) : les accents de graisse passent par Cinzel.
