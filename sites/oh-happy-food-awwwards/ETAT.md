# ETAT : oh-happy-food · awwwards · phase 1 (construction-1)
## Fait
- Brief, 3 concepts, choix « le cercle », Concept Card, système (DESIGN.md, points 1 à 18 cochés sauf 5 planifié).
- Scaffold, engine verbatim (copié d'un site frère sans GL), tokens.css et site.css réels, polices (Bricolage Grotesque, Hanken Grotesk), photos en webp.
- Contenu `src/data/site.ts`, `src/lib/photos.ts`, pages `/`, `/ateliers/`, `/a-propos/`, `/reservation/`, 404, en-tête, pied composé + `KywFooter`, JSON-LD `FoodService`, OG et favicon.
- Build passe ; mesures hero 1440, 1280, 1024, 390 : pas de débordement, h1 et CTA dans la flottaison, `.display` à gauche ≥ gutter (après retrait du retrait négatif).
## Reste (phases 2 et 3)
- Mouvement : `src/motion/` vide ; `data-split`/`data-reveal`/`data-intro` à poser (toujours avec split ou reveal), signature d'ouverture circulaire et rotation au repos de l'assiette, hovers des index, rideau (`#curtain` en place).
- QA navigateur complète, axe, clavier, LCP, jury, sloplint ; vérifier contraste du `.sec-pomme` et des états hover ; `apple-touch-icon` absent (non requis).
- Points 42 à 63 de la checklist.
## Décisions
- Pas un restaurant : `/carte/` devient `/ateliers/`, aucune carte ni horaire. Pas de loader, pas de GL. Réservation par `tel:`, `mailto:`, lien du site actuel, formulaire `mailto:`.
