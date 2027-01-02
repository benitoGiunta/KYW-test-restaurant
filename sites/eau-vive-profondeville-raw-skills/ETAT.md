# ETAT · eau-vive-profondeville-raw-skills · fin de phase 1 (02/01/2027)

## Fait
- Direction : `DIRECTION.md` (audit observations / hypothèses, 3 directions, choix écrit). Objet directeur : le **déversoir en gradins** du moulin (`photos/06-cascade.jpg`).
- Système : `DESIGN.md` (front matter design.md, lint `npx @google/design.md lint` : 0 erreur, 5 avertissements non lus ; palette mesurée sur 06 et 21 ; deux voix Instrument Serif / Figtree ; R1 à R22 en Do's and Don'ts ; 4 composants : Gradins, Lame d'eau, Bief, Niveaux ; table photo → emplacement ; « Outils raw-skills » O2, O5, O6, O7, O11 retenus).
- Plan : `PLAN-SECTIONS.md` (formes exclusives : scène du déversoir, escalier des menus, grille de carte, échelle de crue, plan stylisé).
- Pages statiques : accueil, carte, maison, infos, 404 (`src/pages/`), `src/layouts/Base.astro`, `src/components/Photo.astro` (Picture AVIF/WebP, srcset ≤ largeur native), `Fleche.astro` (SVG, R21), `src/styles/site.css`, `src/data.js` (lit `src/donnees.json`, copie de data/…/donnees.json).
- Livraison : `verifier-livraison.mjs` (R19) branché dans `astro.config.mjs` ; og.jpg 1200×630 composé (PIL, cascade + logo), favicon, apple-touch-icon ; polices 40 Ko.
- Build OK : `scripts/q.sh eau-vive-profondeville-raw-skills-build node scripts/build-site.mjs sites/eau-vive-profondeville-raw-skills` → `dist/eau-vive-profondeville/raw-skills/` (5 pages, « [R19] livraison complète »).
- Contrôles rapides sur dist : mention Maquette 1 fois par page (portée par `@kyw/footer`, pas de doublon), 15 plats et 3 menus présents sur la carte (18 prix).

## Reste (phases 2 et 3)
- Aucune capture ni mesure navigateur faite (hors périmètre phase 1) : R3, R4 (h1 ≥ 88 px à 1440 : `--t-1` plafonne à 7,5rem = 120 px), R17 mobile, R18, R22 à mesurer.
- R10 mouvement : entrée, révélation des gradins au défilement, interaction signature (ex. la lame d'eau qui s'écoule au survol du CTA), transition de page à élément partagé (`view-transition-name` sur h1/photo de tête).
- Vérifier le recouvrement des `.gradins--haut` (marge négative 2 marches) sur le bas des sections précédentes, surtout à 390 px.
- Espaces (carrousel accueil) : indice de défilement à vérifier (R17) ; `tabindex="0"` sur la liste.
- Contraste des liens lichen sur mousse à mesurer ; `CONTROLE.md` (tableau R1–R22) à écrire en phase 3.
- Export CSS du DESIGN.md (`npx @google/design.md export`) non lancé : les variables sont recopiées à la main en tête de `site.css`.
- Socle D (Refero, web-typography, Modern Web Guidance, Emil Kowalski) non téléchargé (budget de 40 réponses) : à faire en phase 2 pour le mouvement.
- Commit fait sur la branche de travail (site + dist), sans pnpm-lock.yaml.

## Décisions et hypothèses
- Écartés comme non sûrs (R14) : Gault&Millau, année d'ouverture (1992/1994), samedi midi, outil de réservation précis. Réservation = lien eau-vive.be (bouton « Réserver » du site client) + téléphone.
- Description du Filet pur Black Angus : mention « à confirmer » retirée automatiquement par `nettoie()` dans data.js.
- « 30 ans en novembre 2021 » et la citation « Je n'ai jamais couru après les étoiles » viennent du titre de l'article L'Avenir (donnees.json → presse).
- Photos du Comptoir (37–40) écartées : autre adresse.
- Accent rouge nappe (#8a2e1f, photo 21) plutôt qu'un vert : seul accent assez contrasté pour un bouton plein, et présent dans la salle.
- Numéro en grand uniquement sur Infos (R16).
