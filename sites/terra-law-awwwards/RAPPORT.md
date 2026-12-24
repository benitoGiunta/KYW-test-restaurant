# Terra Law : variante awwwards

**Concept** : « L’alignement », un trait continu sur lequel tout se cale. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (pas de GL dans le concept). Base `/terra-law/awwwards/`.
**Lancer** : `scripts/q.sh terra-law-awwwards-build pnpm build:site sites/terra-law-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 5821`.

## QA (phase 3, 24/12/2026)

Scores du jury : **non mesurés**. La skill jury n'a pas été exécutée dans cette passe (budget de la phase) ; aucun score n'est revendiqué.

### Corrections
- Visée : le filet perpendiculaire traversait les titres et les boutons ; il se limite à la gouttière, entre le trait et le texte.
- Accueil : le titre et l'accroche restent peints dès le premier rendu (LCP mobile 3228 ms avant, 856 ms après, élément `span.chapo`).
- Rendez-vous et mentions : adresse e-mail longue sans retrait parasite au retour à la ligne.
- Logo de l'en-tête : retour au survol et au focus.

### Mesures
- Accueil (`shoot.mjs`) : LCP mobile 856 ms, CLS mobile 0,015, `settledMs` 2257, 0 requête en échec, 0 violation axe grave.
- `idleMotion` faux après la réduction de la visée : le relevé de repos ne déplace plus que la borne et un court filet, puis s'arrête.
- Accueil, matières (agent captures) ; cabinet, rendez-vous, mentions, 404 (captures 1440 et 390) : aucun débordement, aucune erreur console sur les pages recapturées.
- Formulaire : avec script, aucune requête réseau à l'envoi (mailto) ; sans script, bouton désactivé.
- Audit : 0 FAIL, 10 WARN. Répétitions : mêmes coordonnées en hero et au pied, mêmes faits sur plusieurs fiches. « no robots.txt » et « no sitemap » : l'audit lit la racine servie ; le meta noindex est sur chaque page et `sitemap-index.xml` est dans `dist/terra-law/awwwards/`.
- Contrôle métier : aucune ALERTE ; code de déontologie lié sur 6 pages, 0 police tierce. La ligne « §9 » est le mot « Expertise », situation listée par le cabinet.

## Points non résolus
- [jury] pas de critique ni de score : à faire avec `/jury`.
- [mesure] mouvement réduit, clavier et survols non remesurés sur les pages intérieures avec `shoot.mjs`.

## Placeholders et hypothèses
- Aucun placeholder ; seule la mention du pied KYW est illustrative.
- Pas de page Honoraires (rien de publié) ; pas de numéro général (lignes directes des associés).
- Lucas Conroux : ni téléphone ni e-mail publiés.
- Photos : celles du site du cabinet.

## Décisions de théâtre
Pas de loader, pas de GL. Repos : un relevé de la borne, arrêté en moins de 5 s. Accessoire retiré : la partie de la visée qui barrait toute la largeur.

## Leçons structurelles
Recopiées dans `data/usage/avocats-2/lecons-proposees/terra-law.md`.
