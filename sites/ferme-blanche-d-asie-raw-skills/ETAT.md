# ETAT · ferme-blanche-d-asie-raw-skills · fin de phase 3 (01/01/2027)

## Fait en phase 1 (inchangé)
- DIRECTION.md (objet directeur : le plateau tournant, 09-salle-ronde.jpg), DESIGN.md, PLAN-SECTIONS.md, contenu `src/data/site.ts` ← `donnees.json`.
- Pages : accueil, carte, domaine, infos, 404 ; en-tête sticky au logo réel ; pied restaurant + `@kyw/footer`.
- `verifier-livraison.mjs` (R19 + R21).

## Fait en phase 2
- Skills Emil Kowalski téléchargées (`emilkowalski/skills` @ 3ee2f06 → `~/.claude/skills/`) ; emil-design-eng et choreograph appliquées (courbes, durées, décalages non uniformes, rien ne bloque le clic).
- `src/styles/motion.css` + `src/scripts/mouvement.js` (importés par `Base.astro`) ; détail dans DESIGN.md § « Mouvement » :
  - entrée de l'accueil (plateau qui se pose en tournant, photo contre-rotée ; Anneau ; h1 ligne à ligne ; chapo, actions) ;
  - révélation au défilement : chaque Plateau fait un quart de tour ; les 5 services du menu découverte arrivent en tournant autour du centre ; avis posés ; un plateau dans un rail horizontal est révélé par son rail ;
  - signature : au survol d'un service, le plateau central tourne et son pion (`.tour__pion`, nouveau) désigne le plat ; l'Anneau tourne avec le défilement (rAF, pas de boucle) ;
  - transition de page : `@view-transition`, `plateau-tete` (accueil ↔ carte, classe `plateau--tete` posée par `Plateau.astro`) + `titre-page` (h1) en 560 ms, sortie 180 ms puis entrée : aucun texte superposé (3 images vérifiées) ; `entete` fixe ;
  - survols : nav (soulignement qui pousse + couleur), logo (rotation + couleur, espacement), boutons (rayon + fond, appui scale .97), liens (décalage de soulignement + couleur), index de la carte (gap + couleur) : contrôle script = 0 lien sous 2 propriétés ;
  - reduced motion : `html.mv` non posé, aucune animation ni transition ni transition de page (contrôle : 0 élément caché, pas de `mv`).
- Mobile : en-tête ramené de 154 à 110 px à 390 (nom sur deux lignes, bouton sur la même rangée) ; index collant de la carte calé à `top: 110px` (mesuré 108 → 110).
- R17 à 390×844 : accueil logo + plateau (134–469) + h1 (429–573) + CTA (bas 740) dans le premier écran ; pages intérieures : h1 entier, bouton « Réserver » de l'en-tête présent.
- R22 : infos débordait entre 761 et 860 px (numéro géant dans une colonne étroite) : tête d'infos en une colonne sous 1100 px, numéro `clamp(2.5rem, .5rem + 5vw, 5.75rem)`. 390 / 768 / 800 / 1280 / 1440 et 390 → 800 → 390 : scrollWidth = largeur sur les 5 pages.
- DESIGN.md : `npx @google/design.md lint` → 0 erreur, 0 avertissement (primary, rounded, graisses numériques ajoutés) ; export `css-vars` dans `src/styles/design-tokens.css` (référence, non importé : global.css porte déjà les mêmes valeurs).
- Build OK (`scripts/q.sh fba-raw-build node scripts/build-site.mjs sites/ferme-blanche-d-asie-raw-skills`) puis `verifier-livraison.mjs` OK. Aucune erreur console.

## Fait en phase 3
- QA et corrections (voir CONTROLE.md, RAPPORT.md) ; build et verifier-livraison OK.

## Reste (facultatif)
- OG en Cinzel ; photos de plats à demander ; doublons 81/57/48/109 de la carte (R15).
- Commit local fait (non poussé).

## Décisions et hypothèses
- CTA collant mobile : pas de barre basse ajoutée ; l'en-tête sticky porte déjà « Réserver » à 390 px (restaurant à table avec emporter, pas un restaurant de commande).
- Interaction signature au pointeur seulement (le tour de table reste une liste lisible au clavier et en mobile, où le cercle devient une liste).
- Phase 1 conservée : décisions de contenu (menus de fêtes passés omis, notes agrégées non affichées, etc.).
