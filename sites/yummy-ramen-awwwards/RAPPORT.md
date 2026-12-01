# Yummy Ramen : variante awwwards
**Concept** : « kenbaiki », le distributeur de tickets (verbe « appuyer », touches A à E, afficheur ambre). **Stack** : Astro 5 + GSAP + Lenis, sans OGL (pas de WebGL : le concept est un objet mécanique en CSS). Base `/yummy-ramen/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/yummy-ramen-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Scores du critique jury
Non réalisés : pas d'outil Agent en session d'agent, pas de critique neuf. QA sur mesures uniquement (aucun score inventé).
## Mesures (passe finale, shoots 4 pages)
- Audit : 0 FAIL, 1 WARN (« no sitemap » sous base : faux positif connu, sitemap-index.xml présent). Page la plus lourde 419 Ko, JS 61 Ko gz.
- Accueil : LCP mobile 2148 ms (p.hero__chapeau, texte), CLS 0, loaderMs null (pas de loader), settledMs 2421, FPS 60/60, axe sérieux 0 (12 contrastNeedsReview à relire), overflow non, idleMotion oui, reduced hiddenText 0 / moving false, noHoverChange vide, colorOnly 2 (« Voir la carte », « Toute la carte » : lien secondaire, à renforcer éventuellement).
- Carte, a-propos, réservation : 0 erreur console, 0 requête échouée, pas de débordement, axe 0, LCP 880 ms, FPS 60, clavier sans arrêt ni focus invisible.
- Meta robots sur les 5 pages, pied KYW, sitemap lié, 0 tiret cadratin.
## Corrections de la passe
1. Afficheur sous les têtes de page (carte, maison, réservation, 404) : il héritait de `.page-tete p` (largeur 52ch, corps m) et se repliait sur plusieurs lignes. Correctif CSS, vérifié par capture de /reservation/ (desktop et mobile).
2. Horaires au téléphone : « 22 h / 30 » coupé en deux. Espaces insécables dans les créneaux, alignement à droite. Vérifié.
3. Réservation desktop : le numéro touchait la colonne Adresse. Corps limité à 4,4 vw au bureau. Vérifié.
4. Accueil, note d'avis : interligne 0,85 hérité par la mention sous la note. Interligne 1,5 (non recapturé, correctif CSS direct).
5. Image OG recomposée (nom, plat, prix, adresse, sans interface), 1200x630.
## Points non résolus
- [Creativity/Design] pas de critique jury indépendant : à lancer avec `/jury`.
- [A11y] 12 `contrastNeedsReview` de l'accueil non relus un à un.
- [Hover] `colorOnly` sur 2 liens secondaires de l'accueil.
- [Capture] 404 non recapturée (réponse brute de serve.mjs) ; transition sur page longue non revérifiée.
## Placeholders et hypothèses (à remplacer par le client)
Photos 02 à 04 d'origine à confirmer ; horaires du site (la carte imprimée indique 12 h à 15 h et 18 h à 22 h) ; avis Google 4,4 (266) et Takeaway 4,5 (62) sourcés Rankeat mars 2026 à confirmer ; prix plancher de l'afficheur hors menu enfant ; adresse Namur (le siège BCE de Dinant est écarté).
## Décisions de théâtre
Pas de loader, pas de GL, repos = afficheur défilant et lampe d'en-tête. Accessoire retiré : non fait faute de critique (candidat : la lampe d'en-tête qui respire).
## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/yummy-ramen.md.
