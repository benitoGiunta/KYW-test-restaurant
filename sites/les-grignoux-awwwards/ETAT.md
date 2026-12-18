# ETAT : les-grignoux, variante awwwards, phase 1 (construction-1)

## Fait
- Brief, 3 concepts, Concept Card, système, checklist 1 à 18 dans DESIGN.md.
- Scaffold (engine copié de huile-sur-le-feu), tokens, polices (Familjen Grotesk, DM Mono), Base.astro (head complet, JSON-LD, robots noindex), Header (menu plein écran), Footer = fin du générique + KywFooter.
- Contenu réel : `src/data/site.ts`, `src/data/carte.ts` (généré depuis donnees.json, 35 lignes, aucun plat inventé).
- 5 pages : `/`, `/carte/`, `/a-propos/` (La maison), `/reservation/` (Venir : pas de réservation, tel:/mailto:), 404.
- Build passe (`pnpm build:site`), sortie `dist/les-grignoux/awwwards/`. Mesures hero à 1440, 1280, 1024, 390 : pas de débordement, CTA dans la flottaison, h1 à gauche = gutter.
- Favicon SVG + PNG, og.png (instantané du hero, à refaire en phase 3).

## Reste (phases 2 et 3)
- Phase 2 : projecteur de rail (signature), roulement des lignes du générique, repos (dérive du faisceau), hover plats, data-reveal fins, QA navigateur.
- Photos : aucune photo de plat ; la 2e photo (Caféo) n'est utilisée qu'à La maison. Le bloc « Au comptoir » de l'accueil réutilise la photo 01 recadrée (vérifier qu'elle charge : lazy). Envisager photos.mjs marquée placeholder si le jury juge l'accueil trop austère.
- Pas encore : `pnpm index`, RAPPORT.md, shoot/axe, pnpm index, `dist/` non commité tant que phase 3 non faite (commit du site et de dist/les-grignoux seulement).

## Décisions
- Concept B « générique » ; pas de loader, pas de GL.
- Page `/a-propos/` plutôt que `/histoire/` : histoire, équipe, chef, année inconnus, rien d'inventé.
- Horaires affichés tels quels avec la note « du 1er avril au 31 décembre ».
- Prix de carte toujours à deux décimales (alignement).
- Aucun avis ni note (non affichés par le client).
