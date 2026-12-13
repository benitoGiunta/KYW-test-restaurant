# Bos Taurus : variante awwwards
**Concept** : « herd-book », le registre de la maison, verbe poinçonner (transition en coup de poinçon, boucles de bœuf). **Stack** : Astro 5 + GSAP + Lenis, sans OGL (pas de GL : le sujet est la typographie et la viande). Base `/bos-taurus/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/bos-taurus-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Scores du critique jury
Non réalisés : pas d'outil Agent ni de critique neuf dans cette passe (phase de test, budget de 40 réponses). Aucun score inventé ; auto-notation non faite. Le jury reste à passer par une session disposant de l'outil Agent.
## Mesures (passe finale, accueil, `.shots/home/report.json`, audit)
Console 0, requêtes en échec 0, débordement horizontal non (bureau et mobile), CLS 0, LCP mobile ~1350 ms (img), FPS bureau 60, idleMotion true (après correction), axe 0 violation. Audit : 0 FAIL, 1 WARN (« no sitemap », faux positif sous base : `sitemap-index.xml` présent et lié). Page la plus lourde ~1052 Ko, JS 60 Ko gz, polices woff2 seules.
Phase de build (agent captures) : carte et 404 sans erreur, LCP mobile carte 984 ms.
## Corrections de cette passe
- idleMotion false : la boucle pendante du hero passe de ±3,6° à ±7,5° (registre.ts) ; mesuré true.
- Favicon PNG 32 et apple-touch-icon 180 générés depuis favicon.svg, liés dans Base.astro.
- OG recomposée depuis le hero réel (1200x630, nom, accroche, photo).
- `.reg__race` à 320 et 360 px : plus de dépassement (mesuré).
## Points non résolus
- [jury] aucun critique neuf : scores non établis.
- [OG] le bouton secondaire du hero est coupé en bas de l'image OG ; une composition dédiée serait plus propre.
- [a11y] 404 : contraste `.kyw-footer__note` signalé sur la réponse brute de serve.mjs (sans CSS du site) ; sur `404.html` réelle la couleur est #55646a sur #f3f2ef (conforme). Faux positif connu.
- [clavier] carte : `keyboard.stuck` true avec 8 arrêts seulement ; pas de piège constaté (focus visible, pas de trou), non investigué plus loin.
## Placeholders et hypothèses (à remplacer par le client)
Données issues de data/restaurants/bos-taurus ; mention « Maquette KYW, certaines données sont illustratives » sur chaque page ; photos du restaurant crédité. Aucun lorem détecté. Domaine non inventé (site = KYW_SITE).
## Décisions de théâtre
Loader : aucun. GL : aucun. Repos : boucle pendante du hero. Accessoire retiré : non fait (pas de passe jury).
## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/bos-taurus.md.
