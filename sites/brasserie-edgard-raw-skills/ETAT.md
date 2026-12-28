# ETAT · brasserie-edgard-raw-skills · fin de phase 1 (28/12/2026)

## Fait
- DIRECTION.md (audit, 3 directions, choix : le mur de bois sculpté et son passe-plat, photo 08).
- DESIGN.md (palette du lieu, deux voix Jost + Newsreader, composants Cernes / PassePlat / Noeud / Veine, R1 à R20, table photo → emplacement, outils retenus et écartés).
- PLAN-SECTIONS.md.
- Pages : accueil, carte (71 plats, filtre sans JS, index collant, rubriques repliables, formules, ardoise), maison, infos (numéro en grand, plan stylisé), 404 de marque.
- Données : `src/data.ts` lit `data/restaurants/brasserie-edgard/donnees.json` (prix normalisés fr-BE ; build en échec si les horaires changent).
- Livraison R19 : og.png 1200×630 composé, favicon.svg + favicon-32.png + apple-touch-icon, canonical, JSON-LD Restaurant, polices 41,3 Ko préchargées, images AVIF/WebP (repli WebP). `node sites/brasserie-edgard-raw-skills/verifier-livraison.mjs dist/brasserie-edgard/raw-skills` : OK.
- Build : `scripts/q.sh brasserie-edgard-raw-skills-build node scripts/build-site.mjs sites/brasserie-edgard-raw-skills` passe.

## Reste (phases 2 et 3)
- Aucune capture faite (phase 1 sans QA navigateur) : vérifier R3/R4/R17 à 1440×900 et 390×844 (scène d'accueil, recouvrement du h1 sur la façade, en-tête mobile sur 2 lignes + index collant de la carte sous l'en-tête : `top` à mesurer).
- R10 : entrée, révélation des cernes au défilement, interaction signature (passe-plat qui s'ouvre), transition de page à élément partagé (`view-transition-name: titre` déjà posé sur les h1) ; survols à vérifier sur tous les liens (pied compris).
- CONTROLE.md : tableau R1 à R20 avec preuves, relecture R20.
- Hauteur mobile de la carte (< 6000 px) à mesurer ; affichage des prix multiples (« 10,90 € (1 pce) · 16,10 € (2 pces) ») à relire en 390.
- `DESIGN.md` : lint et export `@google/design.md` non lancés (front matter minimal écrit à la main).

## Décisions et hypothèses
- Skills du harnais : appliquées d'après les consignes de `commun.md`, `phase-1.md`, `regles.md`, `outils.md` ; socle D (Refero, design.md, web-typography, Modern Web Guidance, Emil) **non téléchargé** dans cette phase faute de budget de réponses (40 max). À faire en phase 2 si utile.
- Polices copiées d'un autre site raw-skills du dépôt (Jost var 300–600, Newsreader 400, latin) : pas de téléchargement.
- Non affichés car incertains (R14) : notes Google/TripAdvisor (à confirmer), chef « Titi » (sauf dans le nom du plat), année 2009 (date de société), supplément emballage (absent de donnees.json).
- E-mail affiché avec la mention du site client : les réservations par e-mail ne sont pas enregistrées.
- Suggestions présentées comme « À l'ardoise, selon la saison », sans date.
- 4 pages + 404 ; lunch et groupes sur la carte (pas de page Groupes séparée).
- pnpm index non relancé (dist/index.html déjà modifié par d'autres sessions) : à faire par la session mère.
