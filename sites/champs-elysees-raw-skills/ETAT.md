# ETAT · champs-elysees-raw-skills · fin de phase 1 (27/12/2026)

## Fait
- Skills du harnais copiées dans `~/.claude/skills/` (website-art-direction, section-layout-systems, design-imagery-photography, website-operating-rules) ; socle D téléchargé aux commits fixés (refero, design.md, web-typography, emil-skills).
- `DIRECTION.md` : audit observations / hypothèses, 3 directions sur objets réels, choix motivé : **la boiserie à médaillons** (`photos/05`, appuyé par `03`, `06`).
- `DESIGN.md` : jetons (lint `@google/design.md` : 0 erreur, 3 avertissements bénins), export css-vars → `src/styles/tokens.css` ; palette du lieu avec fichiers ; deux voix (Bricolage Grotesque 800 + Newsreader 400, 43 Ko woff2) ; 5 composants nommés (médaillon, panneau mouluré, frise, banquette, set de table) ; direction photo et table photo → emplacement ; R1 à R20 en Do's and Don'ts ; « Outils raw-skills » (O3, O4, O7, O8, O11, O12 retenus).
- `PLAN-SECTIONS.md` : sections par page, motifs, formes exclusives.
- Pages : accueil (scène à trois médaillons), carte (94 lignes, 15 familles en `<details>`, index collant, sélection vedette), maison, infos (horaires en 7 panneaux, numéro géant unique, plan stylisé), 404 de marque. Données importées directement de `donnees.json` (`src/data/site.ts`).
- og.png 1200 × 630 composée, favicon, apple-touch-icon, JSON-LD Restaurant, canonical, noindex, pied du restaurant + `@kyw/footer`.
- Build OK : `scripts/q.sh champs-elysees-raw-skills-build node scripts/build-site.mjs sites/champs-elysees-raw-skills` ; `verifier-livraison.mjs` : 5 pages, 0 écart.
- Contrôle éclair (Playwright, hors QA) : h1 accueil 121 px à 1440, h1 carte à 195 px du haut, aucun débordement horizontal à 390 et 1440.

## Reste (phases 2 et 3)
- R10 : séquence d'entrée, révélation des médaillons au défilement, interaction signature (proposition : la frise de médaillons qui s'allume au survol de l'index de carte), view-transition sur le médaillon de tête, survols à 2 propriétés sur tous les liens (pied compris).
- Carte : filtre (R11 > 60 lignes) ; mesurer la hauteur mobile (6 054 px avec 3 familles ouvertes, ramené à 2 ouvertes : à re-mesurer < 6 000) ; vérifier R15 (vedettes reprises dans leur famille : garder ou retirer le prix en vedette).
- Accueil : vérifier R3 (vides > 200 px dans les colonnes latérales à 1440) et la lisibilité du h1 sur la photo (text-shadow crème) ; cadrage de la mascotte dans le médaillon (format 2:3 coupe le dessin).
- Pages intérieures desktop : le h1 ne chevauche pas encore le médaillon (marge négative absorbée par la grille).
- og.png 600 Ko : passer en JPEG ou PNG optimisé.
- `CONTROLE.md` (tableau R1–R20 avec preuves) et relecture R20 : phase 3.

## Décisions et hypothèses
- Instagram non publié (URL non vérifiée dans donnees.json) ; aucune note d'avis ; menu des fêtes patronales omis (période passée au 27/12/2026, champ `manques`).
- Photo `12-menu-table` écartée (qualité 3, carte des vins hors données). `08` (moules) en héros sans nommer de plat absent de la carte.
- Adresse « 5000 Namur » (retenue par donnees.json).
- « 7/7 » déduit des horaires (7 jours renseignés) ; « au-delà de 10 personnes, téléphone » tiré de `site_actuel_analyse.reservation`.
- `font.mjs` de `.claude/skills/awwwards/scripts/` utilisé comme simple téléchargeur de polices (la skill awwwards elle-même n'a pas été chargée).
- Mention « Maquette KYW… » écrite une seule fois par page, par le composant `@kyw/footer`.
