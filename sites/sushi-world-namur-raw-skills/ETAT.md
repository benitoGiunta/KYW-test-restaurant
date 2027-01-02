# ETAT · sushi-world-namur-raw-skills · fin de phase 3 (02/01/2027)

## Fait en phase 1 (résumé)
DIRECTION.md, DESIGN.md (objet : assiette-galet de `03`, composants assiette / coupelle / émail / baguettes / ombre), PLAN-SECTIONS.md, `src/data/site.json` (286 plats, 9 familles), 4 pages + 404, og, favicon, `verifier-livraison.mjs`.

## Fait en phase 2
- **Mouvement (R10)**, feuille dédiée `src/styles/mouvement.css` (Emil Kowalski : emil-design-eng, choreograph, fix-layout-shift, improve-animations copiées dans `~/.claude/skills/`) :
  - entrée : l'assiette de tête « se pose » (transform seul, 700 ms, `--sortie`) sur chaque page ; accueil : assiette moyenne +120 ms, coupelle « Namur » +380 ms, ombre du titre +300 ms. Titre, texte et CTA non animés (LCP).
  - révélation au défilement liée à l'objet : assiettes, galets des plateaux, coupelles des valeurs, assiette de service et pied « descendent » sur la table (`animation-timeline: view()`, sans opacité, clé `from` seule).
  - interaction signature « le soleil » : le pointeur déplace la lumière, toutes les ombres dures tournent à l'opposé (`--lx`, `--ly` sur :root, rAF) ; au tactile, le soleil suit le défilement ; survol d'une assiette = elle se soulève (ombre plus longue, galet tourné).
  - transition de page : `@view-transition` (sous `prefers-reduced-motion: no-preference`), élément partagé `assiette-tete` (560 ms, `--glisse`), page sortante 180 ms puis entrante (pas de texte superposé), en-tête figé (`view-transition-name: entete`).
  - survols : 72 liens sur 76 changent ≥ 2 propriétés (forme comprise) ; les 4 restants sont « Réalisé par » du pied KYW, laissé intact. Pression : `scale(.97)` sur les boutons.
  - reduced-motion : pas de classe `.motion`, aucune animation (`getAnimations()` = 0), pas de transition de page.
- **Carte (R11)** : script de page : l'index et les liens `#famille` ouvrent la famille ; filtre « Chercher un plat » injecté par JS (insensible aux accents, compte annoncé en `aria-live`) ; toutes les familles fermées à l'ouverture (hauteur 390 : 6 266 → 3 963 px).
- **Corrections de la phase 1** trouvées en mesure : grappe de la carte rendue en 0×0 (élément de grille à marges auto et enfants absolus) ; carte à 1 323 px de large en mobile (colonnes `1fr` → `minmax(0, 1fr)`, titre de famille « Accompagnements ») ; héros bureau : l'assiette moyenne couvrait « Appeler le restaurant » et les CTA passaient le pli → texte colonnes 1–5, assiette moyenne posée sur la grande, petite assiette (`05`) retirée de la page.
- Build OK, élagage, `verifier-livraison.mjs` OK (R19, R21). Mesures Playwright (script hors dépôt, scratchpad `swn-rs2-mesure.mjs`) : R4, R17, R18, R22 tenus, aucun écart.

## Fait en phase 3
QA et corrections (RAPPORT.md, CONTROLE.md). Build final OK.

## Reste
Rien de bloquant. Option : remonter la façade sur infos à 390. Pas de publication faite.

## Build
`scripts/q.sh sushi-world-namur-raw-skills-build node scripts/build-site.mjs sites/sushi-world-namur-raw-skills`, puis `bash scripts/elaguer-dist.sh dist/sushi-world-namur/raw-skills`, puis `scripts/q.sh swn-rs-verif node sites/sushi-world-namur-raw-skills/verifier-livraison.mjs dist/sushi-world-namur/raw-skills`.

## Décisions et hypothèses
- Élément partagé = l'assiette de tête, pas le h1 (les h1 diffèrent de taille et de texte : un morphing de texte serait illisible).
- Ombres pilotées par variables sur :root malgré la règle d'Emil (pas de variable de parent pour des transforms) : ce sont des `box-shadow` sur une quinzaine d'éléments au plus, mis à jour une fois par image.
- Exemples du filtre (saumon, avocat, tempura) : mots présents dans la carte.
- Décisions de la phase 1 inchangées (téléphone « 081 61 41 32 », aucun statut ouvert/fermé, plan stylisé non géographique, convives des menus déduits des noms).
