# ETAT · chez-guillaume · raw-skills · phase 1 (construction-1, 01/01/2027)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions sur objets réels (mur aux arcs 05/09, banquette 10, rampe 04), choix motivé : **le mur de scène aux arcs de lumière** (`photos/05-scene-humoriste.jpg`).
- DESIGN.md au format google design.md : lint 0 erreur (4 avertissements « couleur non référencée par un composant »), export `css-vars` → `src/styles/tokens.css`. Palette du lieu, deux voix (Sue Ellen Francisco / Space Mono, 46,4 Ko woff2 auto-hébergés), R1–R22, composants Arcs / Niche / Rideau / Rampe, table photo → emplacement, « Outils raw-skills » (O6, O7, O9, O10 retenus).
- PLAN-SECTIONS.md : sections de 5 pages, formes exclusives (semainier, ardoise, frise de presse, numéro + plan).
- Pages statiques : accueil, carte, maison, infos, 404 ; `src/data.js` lit `src/donnees.json` (copie de data/restaurants/chez-guillaume/donnees.json) ; OG 1200×630 composées (PIL), favicon svg/ico, apple-touch-icon.
- Build OK : `scripts/q.sh chez-guillaume-raw-skills-build node scripts/build-site.mjs sites/chez-guillaume-raw-skills` → `dist/chez-guillaume/raw-skills/`.
- Contrôles rapides : téléphone 1 fois par page (numéro géant seulement sur infos), prix présents (accueil 6 €, carte 12 €).

## Reste
1. **R19 en échec (verifier-livraison.mjs)** : Astro émet les 10 JPG originaux dans `_astro/` (non référencés par le HTML). Piste : comparer avec `sites/bayti-raw-skills/src/components/Pose.astro` (pas de JPG émis) ; cause probable : l'objet image passé en prop à `Niche.astro` (import dans la page). Essayer d'importer via `import.meta.glob` dans Niche, ou `getImage`, puis relancer le vérificateur.
2. Phase 2 : mouvement R10 (entrée de la scène, arcs qui s'allument au défilement, survols à 2 propriétés, view-transition sur titre/niche), reduced motion.
3. Phase 3 : captures 1440/390, mesures R3/R4/R5/R17/R22, CONTROLE.md (tableau R1–R22), relecture R20.
4. À vérifier en capture : chevauchement h1/niche de la scène (margin-top négatif), hauteur du premier écran mobile (R17), carrousels mobile (semainier, presse), logo du pied recoloré par filtre.

## Décisions et hypothèses
- Horaires : ceux de donnees.json (lun.–sam. 18 h – minuit, dim. 10 h – 18 h), en tableau sur infos et une ligne dans le pied ; non publiés dans le JSON-LD (contradictions notées dans `manques`).
- Cheffe jamais nommée (donnée « à confirmer ») ; aucun avis ni note ; mardi affiché éteint sans texte.
- Titre du menu : « Le menu de janvier » seulement si le build a lieu en janvier, sinon « Le dernier menu publié (janvier) » (R14).
- Photo 03 (boudin) utilisée comme ambiance sans nommer le plat (absent du menu de janvier).
- Plan stylisé d'infos : lignes abstraites, seule la rue réelle est nommée, lien OpenStreetMap sur les coordonnées.
- Refero, web-typography, Modern Web Guidance non téléchargés (budget de réponses) ; principes appliqués d'après DESIGN.md.
