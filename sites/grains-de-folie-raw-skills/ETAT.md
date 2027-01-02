# ETAT — grains-de-folie-raw-skills (fin de la phase 1 sur 3, 02/01/2027)

## Fait
- Direction : `DIRECTION.md` (audit observations / hypothèses, 3 directions sur objets réels, choix motivé). Objet directeur : le **tablier noir brodé du logo**, `photos/01-serveuse-tablier-coupes.jpg`.
- Système : `DESIGN.md` (front matter de jetons, principles, palette mesurée sur les photos, Cinzel 600 + Figtree, composants Bavette / Cordon / Poche / Écusson / Toile, table photo → emplacement, R1–R22 en Do's and Don'ts, « Outils raw-skills » : O2, O3, O7, O9, O11 retenus).
- Plan : `PLAN-SECTIONS.md` (motifs par page, formes exclusives : poches, grille asymétrique de formules, étiquettes brodées, cartons de table, plan stylisé).
- Pages statiques : `/`, `/formules/` (la carte, 5 formules, « Sur devis » une fois), `/maison/`, `/lieux/` (11 salles), `/contact/` (téléphone en très grand, unique sur le site), `404`. Données dans `src/data.js`, tirées de `donnees.json`.
- Livraison : favicon svg/ico, apple-touch-icon, 5 og 1200×630 composées (PIL : toile + photo en bavette + logo clair), JSON-LD, canonical, noindex, polices woff2 auto-hébergées préchargées (34,5 Ko), AVIF/WebP via `astro:assets`.
- Build OK : `scripts/q.sh grains-de-folie-raw-skills-build node scripts/build-site.mjs sites/grains-de-folie-raw-skills` ; `verifier-livraison.mjs` → « OK R19 ».

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée, cordon qui se noue au défilement, survol surpiqûre, view-transition sur la bavette), reduced-motion.
- Phase 3 : contrôle C complet en navigateur (R3, R4 ≥ 88 px, R5 ratio naturalWidth, R17 390×844, R22 largeurs), `CONTROLE.md`, relecture R20. **Aucune capture n'a été faite en phase 1** : la mise en page n'est pas encore vue (en particulier le chevauchement du h1 sur la bavette, `margin-right: -34%`, et l'en-tête mobile en deux rangs).
- Points à vérifier : couverture des accents par `cinzel-600-normal.woff2` (copiée d'un autre site, fontTools absent) ; poids de `dist/` (18 Mo : réduire les largeurs du srcset si besoin) ; le `.scene__ecusson` de la CSS n'est pas utilisé (le logo brodé est déjà visible sur la photo 01) : à retirer ou employer.
- Socle D non téléchargé (Refero, DESIGN.md lint/export, web-typography, Modern Web Guidance, Emil Kowalski) : budget de réponses de la phase 1. Les variables CSS sont écrites à la main depuis le front matter de DESIGN.md.

## Décisions et hypothèses
- Coordonnées : celles que le traiteur affiche sur son site (`adresse_site` Ciney, `telephone_site` +32 490 11 25 52), plutôt que le siège BCE (Namur, +32 497 02 13 46). Le h1 dit « à Namur » (traiteur namurois selon le dossier et le positionnement).
- Aucune année (2022 / 2023 contradictoires), aucune ancienneté (20 / 30 ans), aucun avis, aucun horaire (R14) : phrase client « Sur devis, pour vos événements ».
- Aucun prix dans donnees.json : R12 sans objet, « Sur devis » une seule fois sur la page formules.
- Garden party et food truck n'ont pas de description utilisable dans donnees.json : phrase neutre tirée du nom et de la photo (« La réception se tient dehors… », « La cuisine se sert au comptoir du camion »).
- Communes des salles : seulement celles que donne donnees.json (5 salles sans commune affichée).
- JSON-LD `FoodEstablishment` (+ `additionalType` Restaurant) : pas de salle ouverte au public.
- Photos écartées et raisons : table de DESIGN.md.
