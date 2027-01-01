# ETAT · brasserie-entre-nous-raw-skills · construction-1 (phase 1 sur 3), 01/01/2027

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels, choix A « la vignette de carte manuscrite » (`carte-img/le-coin-du-boucher.png`).
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 3 avertissements « orphaned-tokens » sans effet), export `css-vars` → `src/styles/tokens.css` ; implementation principles, palette relevée (#3f3f3f, #ff0000 ajusté AA), deux voix (Kalam 700 / Barlow Semi Condensed 400-600), 4 composants R1 (bandeau de rubrique, points de suite, vignette, trait de feutre), table photo, R1–R22, outils retenus O2 O5 O7 O8 O12.
- `PLAN-SECTIONS.md` : sections par page, motif, fond, forme exclusive par page.
- Pages : accueil, carte, maison, infos, 404 ; `src/data.js` lit `src/donnees.json` (copie de donnees.json), aucun fait ajouté.
- Polices auto-hébergées en sous-ensemble (58,4 Ko), préchargées. og 1200×630 ×4, favicon svg/ico, apple-touch-icon (`generer-visuels.mjs`).
- Build OK (`scripts/q.sh brasserie-entre-nous-raw-skills-build node scripts/build-site.mjs sites/brasserie-entre-nous-raw-skills`) ; `verifier-livraison.mjs` : OK R19 ; 45/45 prix sur la carte (R12) ; « Prix sur place » 1 fois ; numéro géant 1 fois (infos).

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée, points de suite qui se tracent au défilement, trait de feutre qui s'écrit, transition de page à élément partagé sur le h1, survols à 2 propriétés partout, pied compris ; tout coupé en reduced motion).
- Phase 3 : contrôle C (captures 1440/390 de chaque page, R3, R4, R5 naturalWidth, R17 héros mobile, R22 largeurs), `CONTROLE.md`, relecture R20.
- À vérifier en navigateur : hauteur de l'en-tête mobile (nav sur 2 lignes) contre `top` de l'index collant de la carte (5,6 rem supposés) ; h1 de l'accueil ≥ 88 px et plus gros élément ; `.suite--deux` (column-count limité à la vedette, rubriques insécables) ; contraste du texte sur la photo.
- Refero, web-typography et Emil Kowalski non téléchargés dans cette passe (budget de réponses) : à charger en phase 2 si utile.

## Décisions et hypothèses
- Aucune photo du lieu : stratégie R7 « système typographique fort » + la seule image de banque (viande grillée) en héros de l'accueil, marquée « Photo d'illustration ». Aucune autre photo nulle part.
- Faits limités à donnees.json : services, paiements et accompagnements (présents au dossier seulement) omis ; Tripadvisor omis (non confirmé) ; aucun statut « ouvert maintenant ».
- Adresse et horaires : ceux de donnees.json (site officiel), malgré les autres sources contradictoires.
- « +/- 250 g » normalisé en « ± 250 g ».
- Kalam retenue (21 Ko) plutôt que Caveat (48 Ko même en sous-ensemble) pour tenir 60 Ko avec deux graisses de lecture.
