# ETAT · le-mechoui-raw-skills · fin de phase 3 (02/01/2027)

## Fait
- Direction (DIRECTION.md) : 3 directions, retenue « la broche de l'enseigne » (filet du logo `02-logo.png`).
- DESIGN.md (jetons en front matter, palette du lieu, deux voix, composants Enseigne / Broche / Pique / Braise / Tige de ligne, table photo, R1-R22, Outils raw-skills : O5, O7, O8, O12).
- PLAN-SECTIONS.md.
- Pages statiques : accueil, carte (59 plats, 59 prix vérifiés), avis, infos & accès, 404. Pied du restaurant + barre collante mobile + pied KYW.
- Polices auto-hébergées : Libre Caslon Text + Switzer 400/600 (59,9 Ko, préchargées). Images AVIF/WebP via astro:assets.
- og:image 1200 × 630 composées (`og.mjs`, Playwright), favicon / apple-touch-icon (PIL), JSON-LD Restaurant, 404 de marque.
- Build OK (`scripts/q.sh le-mechoui-raw-skills-build node scripts/build-site.mjs sites/le-mechoui-raw-skills`) ; `verifier-livraison.mjs` : OK R19 (dont R21 glyphes = 0, aucune mention de méthode).

## Fait en phase 2
- Skills Emil Kowalski téléchargées (@3ee2f06, `~/.claude/skills/`) : emil-design-eng (courbes, durées, jamais `ease-in`), choreograph (une entrée par conteneur, décalage non uniforme).
- R10 : séquence d'entrée CSS (étiquette, filet-broche qui s'allonge avec sa pique via `@property --trace`, h1, pièces enfilées de la gauche, action ; < 1,1 s) ; révélation au défilement (filets h2, broches, jauges d'avis, plan d'accès, lignes de l'étal) par `public/mouvement.js` (classe `a-venir` posée sous le pli seulement, révèle aussi ce qu'un défilement rapide a dépassé) ; interaction signature « enfiler » sur l'étal de l'accueil (lignes devenues liens vers `carte/#rubrique` : braise qui court le long du filet, pique jusqu'au prix, rubrique qui devient pièce ; aussi au focus clavier) ; transition de page `@view-transition` avec `view-transition-name` titre + filet (560 ms, sortie 160 ms, entrée après 260 ms : aucune superposition, image à 230 ms vérifiée).
- Reduced motion : transitions, animations et view transitions coupées, classe `mv` absente, aucun élément à opacité 0 (mesuré).
- R16 mobile : les boutons Commander de `main` sont masqués sous 760 px, la barre collante porte l'action (une seule par écran).
- R3/R4 bureau : h1 de l'accueil sur 2 lignes (≥ 1001 px, 106 px) : le bouton Commander tient dans 1440 × 900.
- Mesures (script Playwright ciblé) : R17 390 × 844 toutes pages = logo 9-67, h1 entier (≤ 336), image accueil 356-508, CTA barre 785-834 ; R22 390/768/1280 : 0 débordement ; survols : 90 liens, 0 sous 2 propriétés ; signature vérifiée au survol.
- Build OK + `verifier-livraison.mjs` OK R19 (lancer depuis la racine du dépôt).

## Fait en phase 3 (02/01/2027)
- Contrôle R1-R22 et relecture R20 (CONTROLE.md), corrections, RAPPORT.md ; build final et verifier-livraison OK.

## Reste
- Rien de bloquant. Non fait : lint DESIGN.md, Impeccable, Firefox/Safari, audit complet après corrections.

## Décisions et hypothèses
- Téléphone : 0494 48 83 89, celui de l'entrée `data/restaurants.json` (donnees.json cite trois numéros contradictoires).
- Horaires : ceux de donnees.json, sans la mention de méthode ; phrase client « Un doute sur l'ouverture du jour ? Un appel suffit. » ; aucun statut ouvert/fermé (R14).
- Action principale : « Commander en ligne » vers le-mechoui.be (commande Takeaway.com) ; pas de réservation de table (aucune trouvée).
- Page « esprit du lieu » remplacée par « Les avis » : histoire et équipe absentes de donnees.json ; les avis et notes réels portent l'esprit.
- Boissons : noms de plateforme normalisés (« Fanta Orange, 33 cl »), prix inchangés. « boeuf » → « bœuf », « bonne brochettes » → « bonnes brochettes » dans l'avis cité.
- Photo 01 (banque de plateforme) gardée en bandeau 1066 px max sous la broche de l'accueil, jamais ailleurs ; couverte par la mention KYW « données illustratives ».
- Archivo (90 Ko) remplacée par Switzer pour tenir ≤ 60 Ko.
- Mobile : l'appel de fin de page garde son titre sans bouton (la barre collante est l'action) ; « Voir la carte » reste en lien.

## Publication (phase test, agent publication)
- Build `scripts/build-site.mjs` OK (noindex et pied KYW vérifiés), `dist/le-mechoui/raw-skills/` régénéré, `scripts/index.mjs` OK (ligne du restaurant pointe sur `le-mechoui/raw-skills/`).
- Verdict de la revue 2 : A_CORRIGER, 0 F0, 0 F1 restant ; publiée en l'état avec les F2/F3 listés dans REVUE-2.md (non traités par ce rôle).
- Reste : vérification locale du footer et de l'index ; mise en ligne réelle non faite (décision de la session de correction).
