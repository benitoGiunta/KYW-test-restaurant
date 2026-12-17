# ETAT : pizzeria-treviglio awwwards, fin de la phase 1

## Fait
- DESIGN.md complet : brief, 3 concepts notés (A choisi : « Trois couches », Margherita rosso/bianco/verde), Concept Card, palette, typo (Tanker + General Sans), grille, plan de composition, checklist 1 à 18 prouvée.
- Scaffold Astro + engine verbatim (sans GL ni loader), tokens, `engine.css`, `site.css`, Base (JSON-LD Restaurant, OG, noindex, KywFooter), Header, Footer, Disc, Mark.
- Contenu : `src/data/site.ts` + `carte.json` (68 plats réels, prix en nombre).
- 5 pages : `/`, `/carte/`, `/a-propos/` (« Le four »), `/reservation/`, 404. Build OK (`scripts/q.sh pt-build pnpm build:site sites/pizzeria-treviglio-awwwards`), `dist/pizzeria-treviglio/awwwards/`.
- Mesures hero à 4 tailles, débordement horizontal 0 sur les 5 pages à 390, captures accueil 1440 et 390 lues.

## Reste (phases 2 et 3)
- Phase 2 : moteur de mouvement : « napper » (clip-path circle + `#curtain` aux couleurs des couches, `src/motion/`), révélations, hovers (3 rôles), repos (Margherita qui tourne), transition de page ; `setup.ts` est vide.
- Phase 3 : QA navigateur complète (carte, à propos, réservation, 404 : non capturées en détail), audit, a11y, contraste (rosso/bianco sur `--c-muted` sur rosso), LCP, OG à regénérer (`public/og.png` = capture 1200 x 630 de l'accueil statique), favicon PNG facultatif, points 19 et suivants de la checklist.
- Insécables : « 12 h 30 » dans les horaires et le pied sont en espaces simples.

## Décisions
- Pas de loader, pas de GL (justifié dans la Concept Card).
- Page d'histoire nommée « Le four » (`/a-propos/`) car aucune histoire datée n'existe.
- Réservation : `tel:`, `mailto:`, formulaire `mailto:` ; pas de faux envoi.
- Photos en ronds (règle de forme) à cause des 300 px.

## Pièges
- Le hook de sobriété refuse la chaîne entière dès qu'une commande de script (font.mjs, planche.py) n'est pas sous q.sh : une seule commande refusée n'exécute rien du reste.
