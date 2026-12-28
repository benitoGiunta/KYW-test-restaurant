# El Greco · raw-skills · ETAT (fin de phase 2, 28/12/2026)

## Fait
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions (lavis du logo, bouteille à la ficelle, coupole des Cyclades), choix écrit : **le lavis bleu du logo** (`photos/05-logo.png`, copié en `public/lavis.webp`, 485 × 159).
- `DESIGN.md` : lint `@google/design.md` 0 erreur 0 avertissement ; export `css-vars` → `src/styles/design-tokens.css` (référence, `site.css` porte les mêmes valeurs). Palette relevée par script sur le lavis, deux voix (Instrument Serif italique / Figtree), 6 composants R1 (Badigeon, Fond de lavis, Trait, Touche, Bouton lavis, Marque), table photo → emplacement, R1–R20 en Do's and Don'ts, « Outils raw-skills » (retenus O1, O5, O7, O12).
- `PLAN-SECTIONS.md` : motifs par page, une forme exclusive par page (palette de touches, carte filtrable à index collant, trois produits de Grèce, plan stylisé).
- Pages : accueil, carte (62 lignes, tous les prix), maison, infos, 404 de marque. Données lues dans `donnees.json` par `src/data.ts` (le build échoue si un plat cité n'existe pas).
- R19 : og.png 1200×630 composée (script Playwright hors dépôt), favicon svg/32 + apple-touch, canonical, JSON-LD Restaurant, polices 41,3 Ko préchargées. `verifier-livraison.mjs` : ✓.
- Build : `scripts/q.sh el-greco-raw-skills-build node scripts/build-site.mjs sites/el-greco-raw-skills` ✓ → `dist/el-greco/raw-skills/`.
- Relecture texte rendu : aucun « à confirmer / source / inconnu / placeholder » visible.

## Fait en phase 2 (mouvement, interactions, mobile)
- Skills Emil Kowalski chargées (`~/.claude/skills/` : emil-design-eng, improve-animations, choreograph, fix-layout-shift) ; courbes reprises telles quelles : `--e-sortie` (.23,1,.32,1), `--e-pinceau` « draw » (.645,.045,.355,1), `--e-trajet` (.77,0,.175,1) ; stagger 70 ms ; survols 200–250 ms ; pression `scale(.97)` sur `.bouton-lavis`.
- `html.js` / `html.motion` posés par un script inline du `<head>` (motion absent en reduced motion, retiré au bout de 2,5 s si le module ne s'exécute pas) ; états de départ uniquement sous `html.motion` : sans JS ni animation, tout est visible.
- **Entrée** : le badigeon de l'accueil (et de la 404) se peint de gauche à droite (`clip-path`, 950 ms), surtitre / h1 / lieu / actions montent ensuite (300 ms + 70 ms par élément) ; pages intérieures : le fond de lavis du h1 se peint, le texte et le chapeau suivent ; « 1986 » monte.
- **Révélation au défilement liée à l'objet** (`src/scripts/mouvement.ts`, IntersectionObserver une fois) : traits, touches de la palette (texte qui suit, retard par colonne), touche du prix vedette, rue et repère du plan, trait des familles de la carte se peignent.
- **Signature** : sur la carte, une touche de lavis unique glisse sous la famille en cours de lecture dans l'index (vertical en bureau, horizontal en mobile avec défilement de l'index vers l'entrée active), `aria-current="location"`, suit le filtre (repart sur la première famille visible) ; clic sur l'index = ouvre la famille repliée.
- **Transition de page à élément partagé** : `@view-transition { navigation: auto }` (MPA, sans ClientRouter) sous `prefers-reduced-motion: no-preference` ; `view-transition-name: titre` sur le h1 de chaque page (groupe 600 ms, in-out), ancien titre effacé en 220 ms, nouveau qui n'apparaît qu'à 280 ms → jamais deux titres superposés (images à 120 / 330 / 520 ms vérifiées) ; en-tête nommé `entete` (immobile).
- **Survols** : mesurés (getComputedStyle) ≥ 2 propriétés sur liens de contenu, boutons, nav, pied ; marque = translate + rotation + interlettrage du nom ; touches de la palette s'étirent et pivotent au survol. Pied KYW intact.
- **R16** : sur l'accueil, le « Réserver » d'en-tête est caché tant que la scène est visible (un seul CTA par écran), puis apparaît (mesuré : hidden en haut, visible après défilement). Sans JS : les deux restent (repli accepté).
- **R11** : seules les 3 premières familles de cuisine sont ouvertes → carte mobile 5 256 px (6 395 avant).
- **Mesures 390×844** : accueil h1 bas 450 px, CTA bas 603 px ; carte/maison/infos h1 bas 223/297/259 px ; aucun débordement horizontal (scrollWidth 390). 1440 : h1 216 px. Reduced motion : pas de `motion`, h1 opacité 1, aucun clip ni animation.
- Build ✓, `verifier-livraison.mjs` ✓ (polices 41,3 Ko).

## Reste (phase 3)
- Shoot complet par l'agent « captures », puis `CONTROLE.md` (tableau R1–R20 avec preuves) et relecture R20.
- À regarder sur captures : contraste du texte blanc sur les zones effilochées du lavis (accueil, bouton clair au bord du pinceau), R3 à 1440 (vide à droite du titre dans la scène), en-tête mobile sur 2 lignes (112 px).
- Socle D non chargé hors Emil (Refero, web-typography, Modern Web Guidance) : à justifier dans CONTROLE.md ou à passer.
- `pnpm index` laissé à la session mère.

## Décisions et hypothèses
- **Aucune photo affichée** : les 3 photos du dossier sont des photos de stock (Santorin, Cyclades) qui ne montrent pas le restaurant (R6) ; stratégie R7 = système typographique + matière réelle (le lavis).
- Marque d'en-tête : le fichier logo ne contient que le coup de pinceau ; le nom « El Greco » est posé en HTML italique blanc dessus (comme sur le site actuel).
- Horaires : tous « à confirmer » et contradictoires → aucune grille ni statut ; phrase « Service du soir à partir de 18 h, jours d'ouverture au 081 20 07 47 » (les sources s'accordent toutes sur un début à 18 h le soir).
- Réservation : action principale = appel `tel:+3281200747` (outil réel indiqué par donnees.json) ; le lien `/contact/` du site actuel (cible non vérifiée) n'est pas utilisé.
- Avis : citations attribuées (prénom ou pseudo), notes Tripadvisor 4,0 (121) et Trustindex 4,2 (700) avec leur source ; l'avis négatif et le pseudo illisible ne sont pas cités. Le changement de propriétaire (à confirmer) est omis.
- Carte 62 lignes (> 60) → familles `details` (cuisine ouverte, boissons fermées), filtre CSS `:has()` sans JS, index collant (horizontal en mobile).
- « Trois produits venus de Grèce » : plats calculés par expression régulière sur les descriptions de la carte (feta AOP 7, huile de Crète 6, fèves de Santorin 2).

## Phase 3 (QA, 28/12/2026) : terminée
- Fait : contrôle R1 à R20 (`CONTROLE.md`), corrections (`RAPPORT.md`), build final ✓, `verifier-livraison.mjs` ✓.
- Reste : `pnpm index` et publication par la session mère.
- Pièges : le lavis s'effiloche sur son quart droit, un texte blanc doit rester sur la partie opaque ; l'index de la carte garde la dernière famille après un `scrollTo` instantané (artefact de capture).
