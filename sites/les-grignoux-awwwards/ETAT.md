# ETAT : les-grignoux, variante awwwards, phases 1 et 2 (construction-1, construction-2)

## Fait
- Brief, 3 concepts, Concept Card, système, checklist 1 à 18 dans DESIGN.md.
- Scaffold (engine copié de huile-sur-le-feu), tokens, polices (Familjen Grotesk, DM Mono), Base.astro (head complet, JSON-LD, robots noindex), Header (menu plein écran), Footer = fin du générique + KywFooter.
- Contenu réel : `src/data/site.ts`, `src/data/carte.ts` (généré depuis donnees.json, 35 lignes, aucun plat inventé).
- 5 pages : `/`, `/carte/`, `/a-propos/` (La maison), `/reservation/` (Venir : pas de réservation, tel:/mailto:), 404.
- Build passe (`pnpm build:site`), sortie `dist/les-grignoux/awwwards/`. Mesures hero à 1440, 1280, 1024, 390 : pas de débordement, CTA dans la flottaison, h1 à gauche = gutter.
- Favicon SVG + PNG, og.png (instantané du hero, à refaire en phase 3).

## Fait en phase 2 (construction-2, 18/12/2026)
- Module pilote `src/motion/projecteur.ts` (signature : projecteur de rail) + `src/motion/idle.ts` (repos), appelés depuis `setup.ts`. Élément `#projecteur` (aria-hidden) dans `Base.astro`, tache `.hero__faisceau` dans le hero de l'accueil.
- Le faisceau suit la ligne de lecture (48 % de la hauteur) sur chaque `.credits` (extrait de l'accueil, carte, pied, 404), tire vers le pointeur, va chercher la ligne survolée ; la ligne dessous reçoit `is-lit` (prix en accent, rôle à l'encre).
- Reveals : plats de la carte (`data-reveal="up"`), titres de rôle (`data-split`), h2 et corps de Venir et de La maison, générique de la 404 en intro.
- Hovers : rôle 2 sans fond (la lumière vient du faisceau), liens texte (trait 2 px à l'encre) sur hover et focus, `.kyw-footer__link` souligné au survol/focus, `:active` sur les plats.
- Build passe. Contrôle Playwright : 0 erreur, pas de débordement à 390, menu OK, réduit sans texte caché ; DESIGN.md § Sur-utilisation points 19 à 47.

## Reste (phase 3)
- Shoot complet et jury (agent captures puis phase 3) : lire `idleMotion` (tache du hero : si `false`, augmenter l'amplitude dans `projecteur.ts` ou l'opacité de `.hero__faisceau`), `hover.*`, contraste (faisceau en `screen` sur texte), cibles, skip link.
- og.png à refaire, RAPPORT.md, `pnpm index`.
- Hero bureau : grand vide à droite du titre (phase 1), à juger au jury.
- Photos : aucune photo de plat ; le bloc « Au comptoir » réutilise la photo 01.

## Pièges
- `mix-blend-mode` posé sur un enfant d'un élément à `opacity` < 1 ne se fond qu'avec son groupe : le `screen` est posé sur `#projecteur` lui-même.
- Avec Lenis, `scrollIntoView` puis molette repart de la position Lenis : tester le défilement à la molette seulement.

## Décisions
- Concept B « générique » ; pas de loader, pas de GL.
- Page `/a-propos/` plutôt que `/histoire/` : histoire, équipe, chef, année inconnus, rien d'inventé.
- Horaires affichés tels quels avec la note « du 1er avril au 31 décembre ».
- Prix de carte toujours à deux décimales (alignement).
- Aucun avis ni note (non affichés par le client).

## Phase 3 (construction-3, 18/12/2026) : QA faite
- Corrections : aria-label de la marque, idleMotion (tache du hero), hover de la marque, pied sans phrase répétée, description a-propos < 160. Vérifié par shoot de l'accueil : idleMotion true, noHoverChange vide, 0 axe, 0 console, 0 échec.
- Audit : 0 FAIL, 1 WARN faux positif (sitemap sous base). RAPPORT.md écrit. Pas de passe jury indépendante (pas d'outil Agent) : self-score non établi.
- Reste : og.png non refait (instantané du hero de phase 1 conservé), jury indépendant, vide à droite du hero.
