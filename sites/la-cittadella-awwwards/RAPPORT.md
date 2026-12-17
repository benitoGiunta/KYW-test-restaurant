# La Cittadella : variante awwwards (QA phase 3, phase de test)
**Concept** : trois anneaux de livraison autour du four, tracés au scroll. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (aucun WebGL). Base `/la-cittadella/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/la-cittadella-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Scores du critique jury
Non faits : pas de critique indépendant en phase de test (pas d'outil Agent). Self-score, non indépendant : aucune note chiffrée donnée.
## Mesures (captures de l'agent captures, accueil rechecké après corrections)
- Audit : 0 FAIL, 9 WARN (phrases répétées : horaires, code ECO-10, adresse ; robots.txt et sitemap absents de la racine de QA, faux positifs).
- Accueil après correction : 0 erreur console, 0 requête en échec, 0 débordement, cibles petites vides, LCP mobile 1080 ms (texte), CLS 0.
- Carte : 0 erreur, LCP mobile 992 ms. FPS scroll desktop 52 à 57 en headless (plancher), mobile bridé 60.
- Axe : 0 violation sur accueil et carte ; la violation de la « 404 » vient de la sonde brute de serve.mjs (faux positif connu).
## Corrections de la passe
- Légende « La boîte de la maison. Photo : … » rognée en mobile (overflow hidden sur le figure) : rayon déplacé sur l'image, vérifié en capture m-05.
- Cibles tactiles de moins de 24 px (liens en ligne du statement, du crédit du pied, de l'intro) : `display:inline-block; min-height:24px` ; `smallTargets` vide desktop et mobile.
## Points non résolus
- [a11y] `contrastNeedsReview` 21 (accueil) et 20 (carte) non relus un par un.
- [hover] logo « La Cittadella » sans changement au survol (noHoverChange).
- [contenu] horaires répétés 5 à 10 fois par page (WARN), non réduit.
- [ship] image OG non régénérée par og.mjs, deux passes de critique non faites.
## Placeholders et hypothèses (à remplacer par le client)
Aucun placeholder. Données douteuses non corrigées : horaires (3 sources), n° 2 contre n° 20 avenue des Combattants, second numéro mobile, GPS, « une cinquantaine de pizzas » (51 lignes, dossier : soixantaine). Absents : e-mail, équipe, pizzaïolo, photos de salle, avis.
## Décisions de théâtre
Pas de loader, pas de GL ; repos : anneau 3 en 120 s et pizza au pointeur. Accessoire retiré : non fait.
## Leçons structurelles
Aucune.
