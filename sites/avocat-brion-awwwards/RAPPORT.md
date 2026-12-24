# Yvon Brion, avocat à Namur : variante awwwards

**Concept** : le dossier validé, des cases paraphées : rien ne se fait sans l'accord du client (voir DESIGN.md, Concept Card).
**Stack** : Astro 5, GSAP, Lenis. Ni OGL ni loader. Base `/avocat-brion/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/avocat-brion-awwwards`.

## Scores du critique jury
Non faits : aucun critique indépendant (pas d'outil Agent) et pas de passe `jury` dans ce budget de phase 3. Aucun score n'est avancé.

## QA (passe finale)
- Preuves : captures de l'agent captures (accueil, matières, `.shots-avocat-brion-awwwards-build/`), puis shoots de cabinet, rendez-vous, mentions et 404 (`sites/avocat-brion-awwwards/.shots/`).
- Audit : 0 FAIL, 1 WARN (`no sitemap` à la racine de QA ; `sitemap-index.xml` est bien dans `dist/avocat-brion/awwwards/`).
- axe : 0 violation sur les pages du site. 0 erreur console, 0 requête échouée, aucun débordement, aucune petite cible, mouvement réduit : 0 texte caché, rien ne bouge.
- LCP mobile bridé : accueil 2152 ms, matières 860, cabinet 1824, rendez-vous 1988, mentions 928, 404 1884. CLS au plus 0,003.
- Poids de la page la plus lourde : environ 432 Ko (JS 60 Ko gz).
- Grep déontologie § 9 : seules occurrences « 3% » et « 63% », encodage de l'URL d'itinéraire (faux positif). Robots sur toutes les pages, aucun tiret cadratin.
- Repos : immobilité décidée (DESIGN.md), `idleMotion` false attendu.

## Corrections de la phase 3
- Survol et focus ajoutés au nom du cabinet et au téléphone d'en-tête (soulignement accent), vérifiés sur l'accueil.
- Matières : les trois liens « Prendre rendez-vous à ce sujet » portent un `aria-label` avec la matière.
- Cabinet : espace insécable avant le deux-points qui passait en début de ligne.
- Rendez-vous, mobile : espace entre le formulaire et « Venir » (vu par capture).

## Points non résolus
- [jury] Pas de score extérieur : lancer `/jury` sur le site servi.
- [clavier] `stuck: true` sur rendez-vous : deux champs consécutifs lus « INPUT » par l'outil, faux positif (l'ordre continue dans les champs étiquetés ; non rejoué à la main jusqu'au bouton).
- [404] La sonde de `shoot.mjs --crawl` signale un contraste 4,36:1 : elle photographie une page servie hors du site, pas `404.html` du site (0 violation).
- [typo] Mentions, mobile : les liens dans le texte (`.lien`, marge verticale) élargissent l'interligne de leur ligne.

## Placeholders et hypothèses (à confirmer par le cabinet)
- Aucun placeholder ni contenu illustratif hors la mention du pied KYW.
- Adresse : Chaussée de Charleroi 63/002 (BCE, depuis le 01/03/2025) ; le site actuel donne Rue des Quatre Maisons 1.
- Photo de Namur : auteur et licence inconnus, à vérifier avant mise en ligne réelle.
- Aucune « spécialisation » (domaines de prédilection) ; pas de page honoraires.

## Décisions de théâtre
Loader : aucun (téléphone visible tout de suite). GL : aucun (sans objet). Repos : ce qui est validé ne bouge plus, seule la case vide a une plume. Accessoire retiré : aucun dans cette phase (faute de critique pour désigner le plus faible).

## Leçons structurelles
Voir `data/usage/avocats-1/lecons-proposees/avocat-brion.md`.
