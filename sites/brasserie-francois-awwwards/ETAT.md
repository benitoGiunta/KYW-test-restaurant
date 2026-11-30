# ETAT, brasserie-francois, variante awwwards, phase 1 (construction-1)

## Fait
- Concept « La coupe » (DESIGN.md : brief, 3 concepts, Concept Card, système, checklist 1 à 18).
- Scaffold, engine copié du site frère chez-guillaume-awwwards (engine/*.ts, engine.css, url.ts), tokens, polices (Bodoni variable, General Sans 400/600), favicon, og.png (rendu Playwright).
- Contenu : `src/data/site.ts`, `src/data/carte.json` (56 lignes, généré depuis donnees.json), `src/lib/photos.ts` (10 photos du client).
- Pages : `/`, `/carte/`, `/a-propos/`, `/reservation/`, `/404.html` ; Base, Header, Footer, KywFooter, JSON-LD Restaurant, meta noindex, OG.
- Build `pnpm build:site sites/brasserie-francois-awwwards` : OK. Mesures 1440/1280/1024/390 : aucun débordement horizontal, CTA du hero dans la flottaison, `.display` à gauche ≥ gouttière.
- Seul mouvement : rideau de transition (setup.ts), `data-split`/`data-reveal` + `data-intro` sur h1 et hero. Pas de QA navigateur complète.

## Reste (phases 2 et 3)
- Phase 2 : signature (repère de niveau qui repeint le fond au défilement), idle, hovers vérifiés, aperçu curseur sur l'index de la carte, transition, menu.
- Phase 3 : QA complète (shoot, audit, axe, hover, mobile throttlé), RAPPORT.md, points 42 à 63 de la checklist, OG/favicon retouchés, jury.
- À contrôler : débord du lettrage `.pied__enseigne` (9,2vw, nowrap) sur d'autres largeurs ; le panoramique de la terrasse (900 px) est agrandi à 1,6x en pleine largeur ; contraste de l'or #d4ab52 sur le bordeaux (utilisé en grand seulement).

## Décisions et placeholders
- Aucun contenu fictif : équipe, histoire, fondateurs, année, chef, avis, presse absents (inconnus). Aucun `placeholder: true` nécessaire.
- Hypothèses : ordre vertical étage/salle/terrasse (convention) ; gibiers sept. à nov. dans le calendrier ; e-mail info@brasseriefrancois.be « à confirmer » ; prix « dès » = minimum numérique de la rubrique ; photo 12 (bannière brunch) et logo PNG non repris (texte incrusté, basse définition).
- Hors règle : `src/pages/` jamais vide ; engine copié de chez-guillaume (déjà sans GL).
