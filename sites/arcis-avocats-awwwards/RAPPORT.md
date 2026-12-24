# ARCIS Avocats : variante awwwards

**Concept** : au pied de la citadelle, les douze matières posées comme des pierres en trois assises.
**Stack** : Astro 5 + GSAP + Lenis, sans OGL (aucun besoin). Base `/arcis-avocats/awwwards/`.
**Lancer** : `scripts/q.sh arcis-avocats-awwwards-build pnpm build:site sites/arcis-avocats-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4936`.

## Scores du critique jury

Aucun score : la skill `jury` n'a pas été lancée en phase 3 (budget de réponses, aucun critique indépendant disponible dans ce workflow). Le regard indépendant est celui du relecteur.

## QA (phase 3)

Corrigé :
- pied : adresse e-mail coupée au milieu de « .be » au téléphone (coupure désormais avant « @ ») ;
- logo d'en-tête sans retour au survol ;
- « Joindre une avocate » : cible de 22 px au téléphone, agrandie ;
- page Cabinet : case vide dans la grille des valeurs, titre collé à la grille, lien annuaire collé.

Vérifié : /cabinet/, /mentions/, /rendez-vous/ capturées à 390 et 1440 (`.shots/phase3/`), aucun débordement, aucune erreur console ni requête échouée ; contrôle métier sans ALERTE (lien du code 200, 0 police tierce, 3 occurrences §9 licites : titre de spécialiste publié, titre d'ouvrage, intitulé de diplôme) ; robots sur chaque HTML ; un h1 et un titre propre par page ; formulaire désactivé sans JavaScript, avec noscript et mise en garde.

## Mesures

Capture complète avant corrections (accueil ; matières) : LCP mobile 1132 ms ; 988 ms. CLS mobile 0,005 ; 0. FPS bureau et mobile 60. settledMs 2267 ; 2328. loaderMs null. axe : 0 violation. reduced : 0 texte caché, pas de mouvement. colorOnly : aucun.
Audit final : 0 FAIL, 7 WARN ; page la plus lourde 328 Ko, JS 61 Ko gzippé.

## Points non résolus

- [audit] 5 WARN « phrase répétée » : lignes directes et titre d'avocate répétés par nécessité (un numéro par matière).
- [audit] WARN robots.txt et sitemap : robots couvert par la balise meta, `sitemap-index.xml` présent sous la base.
- [keyboard] `invisibleFocus` sur les boutons radio du filtre : faux positif, l'anneau est dessiné sur le libellé voisin.
- [hero] à 320x640 et 900x700, la ligne d'adresse touche le bas du premier écran.
- [jury] scores non établis.

## Placeholders et hypothèses

- Aucun placeholder ni contenu illustratif hors mention du pied KYW.
- Barreau « Namur-Dinant » repris de l'annuaire AVOCATS.BE ; pas de page Honoraires (rien de publié).

## Décisions de théâtre

Pas de loader, pas de WebGL, immobile au repos. Accessoire retiré en phase 3 : aucun.

## Leçons structurelles

Aucune.
