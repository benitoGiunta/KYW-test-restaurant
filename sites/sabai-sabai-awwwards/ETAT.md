# ETAT : sabai-sabai-awwwards, phase 1 sur 3 (construction-1)

## Fait
- Brief, trois concepts notés, choix A « Sabai sabai : deux temps », Concept Card, système (palette, typo, grille, plan de composition, mobile), checklist 1 à 18 : `DESIGN.md`.
- Scaffold Astro 5, engine copié de ferme-blanche-d-asie-awwwards, `tokens.css`, `engine.css`, `site.css`.
- Contenu : `src/data/site.ts`, `src/data/carte.json` (100 plats tirés de donnees.json par script), `src/lib/photos.ts` (18 photos, alt d'après `sujet`).
- Pages : `/` (poster, lunch, paire dim sum, index des currys, mur), `/carte/` (sommaire collant + 15 rubriques), `/histoire/`, `/reservation/` (CTA tel, lien en ligne, mailto, plan en lien externe, horaires), 404.
- Head complet (titre unique, description, canonical, OG, JSON-LD Restaurant sans geo ni avis), favicon SVG, `public/og.png` composée, noindex, pied KYW.
- Build : `pnpm build:site sites/sabai-sabai-awwwards` passe, écrit `dist/sabai-sabai/awwwards/`. `pnpm index` régénéré.
- Mesures Playwright 1440x900, 1280x720, 1024x768, 390x844, 360, 320 : h1 et CTA du hero visibles dans l'écran, aucun `scrollWidth` excédentaire, aucun `.display` sous la gouttière. Aucun tiret cadratin.

## Reste (phases 2 et 3)
- Phase 2 : signature (paire de mots qui se pose, repos qui dérive), transition de page (`setTransition`, rideau orange), reveals, hovers (aperçu des vignettes de carte), menu animé, `setupMotion` complet.
- Phase 3 : QA navigateur, audit, sloplint, jury (auto-notation), points 42 à 63, apple-touch-icon, RAPPORT final. Vérifier `.hero__titre` (poids de la paire à 1920), cibles tactiles du sommaire, photos du mur chargées (lazy).

## Décisions
- Concept A retenu (nom du groupe) ; pas de loader ni de GL.
- Un seul fichier de police variable (Bricolage 200 à 800) : le contraste de graisse porte le concept.
- Pas de page par plat ; carte en rubriques avec vignettes sur les 17 plats illustrés ; boissons renvoyées à la carte en ligne.
- Page « /histoire/ » intitulée « La maison » (faits du dossier seulement, marqués à confirmer).
- Pied : horaires résumés en une phrase pour éviter les phrases répétées avec la page réservation.

## Pièges
- `font.mjs google` : « 100..900 » donne 400 pour Bricolage, « 200..800 » passe.
- `.entete h1` en `--t-mega` fait déborder « doucement » (9 lettres) : `--t-xl`.
- Un hero en grille avec `align-items: end` pousse les CTA sous l'écran : `start`.
