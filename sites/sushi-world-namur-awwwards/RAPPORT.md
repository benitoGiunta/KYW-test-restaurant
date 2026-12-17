# Sushi World Namur : variante awwwards
**Concept** : un roll de 8 pièces que le couteau coupe, écarte et repasse (verbe « trancher »), fuchsia et nori. **Stack** : Astro 5 + GSAP + Lenis (sans OGL : pas de GL, la signature est en CSS/GSAP). Base `/sushi-world-namur/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/sushi-world-namur-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Scores du critique jury
Non réalisés : passe QA limitée (budget 40 réponses, pas de critique neuf lancé). Aucun score annoncé. Auto-notation : aucune.
## Mesures (passe finale, accueil)
- LCP mobile 2024 ms (avant 2540, puis 2736 sans réduction de l'image), CLS 0,009, requêtes en échec 0, erreurs console 0, overflow non, axe serious 0 (avant : 1 color-contrast), idleMotion oui, settledMs 2485.
- Audit : 0 FAIL, 2 WARN (phrase répétée, sitemap absent de la racine de QA).
- Pages carte et 404 : non re-shootées ; correction de contraste commune (jetons), à confirmer par la revue.
## Corrections faites
- Contraste : `--c-rose-ink` #000 (4,66:1 sur fuchsia), `--c-rose-muted` #0d0006 (nav, entrées de menu, `.hero__sous`).
- LCP : préchargement `fetchpriority="high"` de l'image du hero, largeur 760 (106 Ko).
- Cibles : `.lien` en inline-block avec marge verticale (« Tout voir », « Voir sur le plan »).
## Points non résolus
- [clavier] `skipLinkFirst` faux : faux négatif connu (le lien « Aller au contenu » est le premier du DOM).
- [mobile] lien logo « accueil » 176x15 (cible basse, texte sr-only) : à agrandir par la revue.
- [hover] 404 : « la page d'accueil » et « Réalisé par » sans changement au hover dans le shoot de l'ancienne 404 (le shoot visait une URL inexistante, pas notre 404.html) ; 404 non re-shootée. `La carte` (nav courante) déjà soulignée.
- [contenu] « Croquez la vie à plein sushi ! » apparaît 2 fois (hero et accroche), accroche du restaurant conservée telle quelle.
- [audit] pas de sitemap/robots dans la racine de QA : justifié, `sitemap-index.xml` et `robots.txt` existent dans le build.
## Placeholders et hypothèses (à remplacer par le client)
Aucun placeholder détecté ; données de carte et horaires illustratifs (mention « Maquette KYW » en pied).
## Décisions de théâtre
Pas de loader, pas de GL ; repos = le couteau repasse dans chaque coupe. Accessoire retiré : non fait (passe jury non exécutée).
## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/sushi-world-namur.md.
