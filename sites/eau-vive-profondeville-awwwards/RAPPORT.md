# L'Eau Vive : variante awwwards
**Concept** : « La ride », la surface de l'eau qui s'agite au contact (rides au clic, transition goutte, anneaux). **Stack** : Astro 5 + GSAP + Lenis, sans OGL (aucun besoin de WebGL). Base `/eau-vive-profondeville/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/eau-vive-profondeville-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisés : pas d'outil Agent dans cette session et phase de test à budget réduit (40 réponses). Self-score, non indépendant : aucun score attribué ; la passe jury reste à faire par un critique neuf.

## Mesures (passe finale, captures ciblées accueil, réservation, histoire ; carte et 404 : captures de la passe build)
- Audit : 0 FAIL, 1 WARN (« no sitemap », faux positif sous `base` : `sitemap-index.xml` présent). Avant QA : 6 WARN.
- Console 0 erreur, 0 requête en échec, pas de débordement horizontal (desktop et mobile), texte caché en mouvement réduit 0, `reduced.moving` false.
- LCP mobile : accueil 1180 ms, réservation 968, histoire 1668 (carte 864 en passe build) ; CLS 0 ; pas de loader.
- `settledMs` accueil 2363 ms ; `scrollFps` 60 (rendu logiciel, plancher) ; `idleMotion` true.
- Cibles tactiles petites : accueil, réservation, histoire = 0 (avant : 8, 7, 1). `noHoverChange` : accueil et réservation vides ; histoire (marque du header) corrigé par la même règle CSS, non re-shootée.
- Clavier : focus visible partout, pas de focus bloqué.

## Corrections de cette passe
1. Titre de l'accueil raccourci (75 à 64 caractères) ; meta description 184 à 160 caractères.
2. Réservation : horaires regroupés par créneau identique (fin de la phrase répétée 4 fois) ; note de congé annuel reformulée (répétée avec le pied).
3. Liens `.lien`, `.nl`, `.btn--petit` : hauteur minimale 24 px.
4. Marque du header et numéro de téléphone de la réservation : trait accent et couleur au survol (étaient `noHoverChange`).

## Points non résolus
- [a11y] 404 : axe `color-contrast` 4,36:1 sur `.kyw-footer__note` (paquet `packages/kyw-footer`, non modifiable ici).
- [contenu] Contrastes axe « à revoir » (23 accueil, 16 carte) non relus à l'œil faute de budget.
- [jury] Pas de critique indépendant ; og.png de la phase 1 conservé, non régénéré.
- [capture] Carte, 404 et histoire non re-shootées après les corrections CSS communes.

## Placeholders et hypothèses (à remplacer par le client)
- Contenus douteux non corrigés (phase 1, voir ETAT.md) : carte issue d'un PDF, année de reprise, parking, Gault&Millau, avis. Menus indicatifs. Aucune distinction ni avis inventé ajouté.
- Mention « Maquette KYW, certaines données sont illustratives » portée par KywFooter.

## Décisions de théâtre
Pas de loader (LCP texte), pas de GL, curseur natif ; repos des sources toutes les 6 s. Accessoire retiré : non fait (passe finale jury non menée).

## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/eau-vive-profondeville.md.
