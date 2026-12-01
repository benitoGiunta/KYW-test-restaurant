# Toque & Chez Vous : variante awwwards
**Concept** : le liseré rose de la veste du chef devient un fil de lecture qui court le long de la page et s'allume étape par étape. **Stack** : Astro 5 + GSAP + Lenis (sans OGL : aucune scène GL ne sert le concept). Base `/toque-chez-vous/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/toque-chez-vous-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non produits : pas d'outil Agent dans cette session et phase de test (budget 40 réponses). Self-score, non indépendant : aucun score chiffré revendiqué. `/jury <url>` donnera la note avec un critique neuf.

## Mesures (passe finale, captures du 01/12/2026)
| Page | LCP mobile | CLS | settledMs desktop | overflowX | axe serious | erreurs/échecs | idleMotion |
|---|---|---|---|---|---|---|---|
| accueil | 2312 ms (p.lede) | 0 | 2360 | non | 0 | 0 / 0 | oui |
| carte | 2232 ms | 0 | 2348 | non | 0 | 0 / 0 | oui |
| histoire | 2480 ms | 0 | 2389 | non | 0 | 0 / 0 | oui |
| reservation | 2128 ms | 0 | 2323 | non | 0 | 0 / 0 | oui |
Défilement mobile bridé 60 fps ; `reduced.hiddenText` 0, `moving` false ; `smallTargets` vide ; `noVisibleFocus` vide. Audit : 0 FAIL, 1 WARN (sitemap/robots absents de la racine de QA, faux positif sous `base` : meta noindex et robots.txt du dépôt). Page la plus lourde 1242 KB, JS 60 Ko gz, aucune image > 500 Ko, polices woff2.

## Corrections de cette passe
- Index des occasions (accueil), mobile : le nom et le texte de chaque ligne s'accolaient (« Chef à domicileUn dîner… ») ; `display: block` sur `.nom` et `.txt` sous 900 px (`src/styles/base.css`).

## Points non résolus
- [a11y] `keyboard.stuck` vrai sur carte et réservation : champs de formulaire (`type="date"`, textarea) et lien téléphone répété, faux positif connu (lecons/commun.md).
- [perf] LCP mobile de l'histoire à 2480 ms (limite 2500) : le lede est révélé en intro ; le servir sans retard le ferait descendre sous 2300 ms.
- [contraste] `contrastNeedsReview` : 20 éléments sur l'accueil (textes gris sur fond sombre) non revus un par un.
- [design] Le liseré traverse le bord gauche du texte à 390 px sur quelques sections (planche mobile accueil, 3e capture) : à décaler de 4 px si le jury le relève.
- [jury] Aucune note critique indépendante ; OG existante non recomposée.

## Placeholders et hypothèses (à remplacer par le client)
- Aucun complément fictif (`site.ts` : aucun placeholder). Adresse affichée = celle du site client (Spontin) ; la BCE (Chaussée de Liège 966, Namur) est à confirmer. Tarifs « sur devis » partout où le dossier n'en donne pas.
- Citation du chef et parcours : tels que dans le dossier. Formulaire : ouvre le site de réservation du chef ou le client mail, aucun envoi.

## Décisions de théâtre
Pas de loader (LCP texte), pas de GL, pas de curseur suiveur. Repos : couture rose qui court. Accessoire retiré : aucun nouveau retrait cette passe (la pointe du liseré reste l'effet le plus faible, à couper en premier).

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/toque-chez-vous.md.
