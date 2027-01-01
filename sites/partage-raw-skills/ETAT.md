# Partage · raw-skills · ÉTAT (fin de phase 2 sur 3, 01/01/2027)

## Fait en phase 1
Direction, DESIGN.md (palette, deux voix, R1 à R22, composants Lame / Demi-lune / Emboîtement / Signe), PLAN-SECTIONS.md, données (118 lignes de carte, tous les prix), 5 pages, livraison R19 (og PIL, favicon, JSON-LD, canonical, 404 de marque). Détail dans l'historique git (commit 1352662).

## Fait en phase 2
- **Mouvement R10** (skills Emil Kowalski téléchargées dans `~/.claude/skills/` : emil-design-eng, choreograph, improve-animations, fix-layout-shift ; courbes `--sortie` 0.23,1,0.32,1 et `--glisse` 0.77,0,0.175,1) :
  - entrée : lames de la scène d'accueil qui sortent du mur en alternant les côtés (0 / 90 / 160 / 210 ms, non uniforme), photo découverte par le haut ; pages intérieures : lame-titre, photo, chapeau. CSS seul sous `html.motion` (posé par un script de tête hors reduced motion), `animation-fill-mode: backwards`.
  - révélation au défilement liée à l'objet (`src/scripts/mouvement.js`, IntersectionObserver, une fois) : courbes d'emboîtement qui se referment (scaleY), photos Demi-lune découvertes (clip-path), listes en lames qui glissent (plats, frise, équipe, groupes), lunch dont les deux pièces se rejoignent. États de départ sous `html.io` seulement ; ce qui est déjà à l'écran n'est pas caché.
  - interaction signature « on partage » : sur la scène d'accueil, les lames 2 (convexe) et 3 (concave) s'écartent quand le pointeur approche de leur jointure (jusqu'à 14 px, rotation 0,6°), puis se réemboîtent ; pointeur fin seulement, rAF, transform posé sur chaque lame.
  - transition de page cross-document (`@view-transition`), élément partagé `titre-page` = la lame du h1 (accueil `.scene__lame--1`, pages `.ouverture__titre`) : le fond d'ardoise voyage 560 ms, l'ancien texte s'efface en 200 ms, le nouveau arrive à 260 ms (aucune superposition, vérifié par capture à 120 ms) ; en-tête nommé `entete` (fixe) ; entrée de la lame-titre sautée à l'arrivée (`pagereveal` → `html.vt-arrivee`).
  - survols : mesure Playwright sur tous les liens des 4 pages (hors pied KYW) : 0 lien à moins de 2 propriétés. Ajouts : logo (décalage + rotation + opacité), bouton ligne (forme), lien courant de la nav, pièces du Signe qui s'écartent dans l'index de carte, pression `scale(.97)`.
  - reduced motion : aucune classe motion, 0 animation, 0 élément à opacité 0 (accueil, maison, mesurés) ; `@view-transition { navigation: none }`.
- **R16** : CTA d'en-tête passé en contour (`Reserver variante="ligne"`) : un seul bouton plein par écran (celui du contenu). Téléphone géant toujours unique (infos). Pas de CTA collant mobile (restaurant à table, pas de commande).
- **R11** : filtre de carte progressif (formulaire `hidden` sans JS, accents ignorés, familles vides masquées, `details` ouverts sur résultat, statut `aria-live`), testé : « muscadet » → 1 ligne.
- **R17 / R22** (mesures à 390×844 et 1440×900) : h1 accueil 44 px à 390 (le mot débordait : min du clamp ramené à 2,5rem), marque + h1 + CTA (bas 527 px) + photo (haut 513 px) dans le premier écran ; `scrollWidth` = 390 sur les 5 pages (les états de départ décalés débordaient : `overflow-x: clip` sur les conteneurs animés) ; `top` de l'index de carte recalé sur l'en-tête mesuré (65 / 87 px → 64 / 86 px).
- h1 : 164 px (accueil), 107 px (pages) à 1440 ; h1 des pages à 261–464 px (R18).
- Build OK, `verifier-livraison.mjs` : OK R19 (polices 38 Ko).

## Reste (phase 3)
- Captures complètes (agent captures), `CONTROLE.md` (tableau R1 à R22), relecture R20.
- og:image encore composées par PIL avec DejaVu : les recomposer en Syncopate par capture navigateur (1200×630).
- Vérifier la séquence d'entrée et la révélation image par image (vidéo ou captures à 100 / 300 / 600 ms) ; vérifier le filtre à 390 (clavier mobile).
- `dist/partage/raw-skills/_astro/*.jpg` (originaux émis par le build, référencés nulle part) : non commités ; à laisser hors commit ou à supprimer par le build.
- `pnpm index` à la fin de la variante.

## Décisions et hypothèses
- Transition de page par l'API cross-document native (pas de ClientRouter Astro) : aucun JS de routeur, rien à casser sans JS ; navigateurs sans support : navigation normale.
- Heures de service omises, menus 49 € / 67 € omis, téléphone du site officiel seul (inchangé depuis la phase 1).
- Socle D partiel : seules les skills Emil Kowalski ont été téléchargées (Refero, web-typography, Modern Web Guidance non utilisés, budget de réponses).
