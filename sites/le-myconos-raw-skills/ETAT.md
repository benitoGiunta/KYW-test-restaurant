# ETAT · le-myconos-raw-skills · phase 3 sur 3 terminée

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions (nappe double, store à lettrage, fronton éliminé), choix motivé. Objet directeur : la nappe blanche posée sur la nappe bleue, `photos/01-facade-terrasse.jpg`.
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 0 avertissement), export `css-vars` → `src/styles/tokens.css`. Contient les implementation principles, la palette du lieu (R9), les deux voix (Cinzel / Alegreya Sans), les 4 composants R1 (Nappe, Serviette, Rangée, Store), la table photo → emplacement, R1 à R22 en Do's and Don'ts, les « Outils raw-skills » (6 retenus : O6, O7, O8, O9, O11, O12).
- `PLAN-SECTIONS.md` : sections par page, motifs, forme exclusive par page.
- Contenu : `src/data.js` importe directement `data/restaurants/le-myconos/donnees.json` (80 lignes de carte, 2 menus groupes, horaires, histoire, presse, avis).
- Pages : accueil, carte (11 familles repliables, filtre CSS `:has` sans JS, index collant, sélection de 3 plats), groupes (deux menus en nappes jumelles), maison (récit 1986, coupure de presse, 3 plats maison), infos (grille horaires jours × services, téléphone géant unique, plan SVG stylisé, liens externes signalés), 404 de marque.
- Composants : `Entete` (Store collant), `Pied` (pied restaurant complet + Rangée), `Nappe` (Picture AVIF/WebP, srcset ≤ largeur native, affichage ≤ source / 1,5), `Serviette`, `Rangee`, `Fleche` (SVG unique, R21), `LienExterne`.
- Livraison : favicon SVG/ICO, apple-touch-icon, 5 og:image 1200×630 composées (PIL), JSON-LD Restaurant avec horaires, canonical, noindex, polices woff2 auto-hébergées (38 Ko), photos sources converties en WebP (évite l'émission des JPEG originaux dans `_astro/`).
- Build OK (`scripts/q.sh le-myconos-raw-skills-build node scripts/build-site.mjs sites/le-myconos-raw-skills`) ; `verifier-livraison.mjs` : OK R19 (6 pages). Prix : 80/80 sur la carte (83 avec la sélection), 5 plats avec prix sur l'accueil.

## Fait en phase 2 (01/01/2027)
- Skills Emil Kowalski (emilkowalski/skills @ 3ee2f06) dans `~/.claude/skills/` : emil-design-eng (courbes `--ease-out` 0.23,1,0.32,1 et `--ease-in-out` 0.77,0,0.175,1, survols < 300 ms, pas de `transition: all`, pas d'ease-in), choreograph (une entrée par bloc, décalages décroissants), improve-animations (pas d'opacité 0 sur le contenu, interruptible : transitions et non keyframes pour les survols).
- `src/styles/mouvement.css` (importé après global.css) :
  - entrée : le sol bleu monte (clip-path), la nappe de tête se pose de loin pendant que sa nappe bleue glisse dessous, titre et CTA suivent en chevauchement, les 30 nappes de la rangée se posent à intervalles décroissants (`--d` = 160 + 900·√(i/n) ms, calculé dans `Rangee.astro`), la serviette se plie en dernier ;
  - révélation au défilement (timeline native `view()`, sous `@supports`) : chaque nappe blanche (photos, familles de la carte, menus, fiches, coupure) descend se poser sur sa bleue ; les serviettes des intertitres se plient ; les nappes de la rangée du pied se posent une à une. Transformations seules : sans support, l'état posé s'affiche ;
  - signature « la serviette se plie » : triangle au repos (`--plie`, 4 points), carré déplié (`--deplie`) au survol des plats, de l'index, des intertitres, des photos ; dépliée tant qu'une famille de la carte est ouverte (remplace la rotation de la phase 1) ;
  - transition de page : `@view-transition { navigation: auto }` (cross-document, sans JS), `view-transition-name: nappe-tete` sur la photo de tête de chaque page, groupe 560 ms ease-in-out ; racine : sortie 200 ms puis entrée à 200 ms (aucun texte superposé) ; en-tête nommé `store`, immobile ;
  - survols à 2 propriétés mesurés (Playwright) : store__nom (couleur + soulignement), nav (bordure + translate), appel d'en-tête (fond + clip-path), bouton (fond + clip-path, flèche qui avance, pression scale 0.97), liens et pied (offset + couleur du soulignement), index (translate), filtres (clip-path), liens sans classe et liens externes ;
  - reduced motion : `@view-transition` seulement sous `no-preference`, toutes les animations sous `no-preference`, plus le verrou global de global.css ; mesuré : 0 animation en reduce.
- R16 : appel d'en-tête passé en contour ambre (le bouton plein de la page reste l'unique primaire de l'écran) ; un bouton plein « Réserver par téléphone » (groupes : « Réserver la tablée ») ajouté dans l'ouverture de carte, groupes, maison, infos. Pas de CTA collant mobile (restaurant à table, pas de commande) : l'appel d'en-tête collant suffit.
- R17 mesuré à 390×844 (reduce) : en-tête ≤ 91 px, image, h1 et bouton plein dans le premier écran sur les 6 pages (bas du bouton entre 428 et 633 px ; image de maison jusqu'à 806 px).
- Corrections trouvées à la mesure :
  - **fond marine/bleu absent partout** (bug phase 1) : `background: var(--marine) var(--tissage)` invalide (couleur hors dernière couche) → `var(--tissage) var(--marine)` ; en-tête, sections, pied, nappes bleues réapparaissent ;
  - carte à 390 : page élargie à 1560 px par le `fieldset` du filtre (`min-inline-size: 0`, `.carte > * { min-width: 0 }`) ; `main { overflow-x: clip }` contre la serviette de la photo (2 px) ; index collant calé sous l'en-tête (`top: 5.65rem`, mesuré 90 px contre 91) ;
  - accueil : le sol bleu passait sous l'adresse (texte marine sur bleu) : hauteur bornée (`clamp(8rem, 24%, 14rem)`, 6,5rem en mobile), pente qui part à 55 % ; mesuré sans recouvrement à 1440 et 390.
- Build OK, `verifier-livraison.mjs` (à lancer depuis la racine du dépôt) : OK R19.

## Fait en phase 3
- QA et corrections : voir `CONTROLE.md` et `RAPPORT.md`. Build OK, `verifier-livraison.mjs` OK.

## Reste
- Rien de bloquant. Facultatif : recomposer les og:image en Cinzel, essai sur appareil réel, mesure DOM des vides (R3).
- Non fait (hors périmètre de la phase) : commit, publication.

## Pièges
- `verifier-livraison.mjs` lit des chemins relatifs à la racine : `scripts/q.sh … node sites/le-myconos-raw-skills/verifier-livraison.mjs` depuis la racine.
- `background` avec `--tissage` : toujours `var(--tissage) var(--couleur)`.
- Les photos 07, 08, 09 restent dans `src/assets/photos/` mais ne sont importées nulle part (non émises).

## Décisions et hypothèses
- 5 pages : groupes séparée de la carte (offre réelle distincte, O6).
- Note Google non affichée (marquée « à confirmer » dans donnees.json, R14) ; aucune distinction.
- Fermetures de fin d'année : seules les dates ≥ date de build s'affichent (au build du 01/01/2027 : « le 1er janvier ») ; disparaît aux builds suivants.
- Adresse retenue : 8 rue de la Halle (site et menu du restaurant).
- Photos écartées : 07 (visages), 08 et 09 (doublons horodatés de 2005) ; 10 recadrée au-dessus de l'horodatage (16:9, position 50 % 30 %).
- Aucune photo de plat : stratégie R7 = système typographique fort (capitales Cinzel sur nappes).
- Police de l'og:image : DejaVu Serif (PIL ne lit pas le woff2) ; à recomposer en Cinzel en phase 3 si le temps le permet.
- Skills : les 3 skills du harnais copiées dans `~/.claude/skills/` ; `website-art-direction` appliquée (étape « stop for approval » remplacée par la consigne : décider sans question). Socle D : seul DESIGN.md (`npx @google/design.md` lint + export) utilisé ; Refero, web-typography et Modern Web Guidance non téléchargés (budget) ; Emil Kowalski téléchargé et appliqué en phase 2.
- Alegreya Sans 700 retirée pour tenir sous 60 Ko (pas de fontTools pour sous-ensembler) : les accents de graisse passent par Cinzel.

## Publication (02/01/2027)
- Fait : raw-skills construit (build de contrôle OK, noindex et pied KYW présents), index régénéré, publié sur la branche de travail (commit d4196b7a8 puis fusion c2559d487), vérifié en local (footer 1, lien index 1).
- Reste : REVUE-3 avait un F1 (titre des horaires) déjà corrigé dans src/pages/infos.astro et dist/ ; correction non revue par une nouvelle passe. Mise en ligne (scripts/publier.sh) non lancée : à faire après correction.
- Piège : dist/index.html et data/suivi.html sont régénérés par scripts/index.mjs, donc conflit à chaque fusion : prendre la version distante puis relancer index.mjs.
