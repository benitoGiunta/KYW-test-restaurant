# Brasserie Le Bovesse : variante awwwards
**Concept** : « La buée », une vitre embuée de brasserie que le pointeur essuie pour révéler terrasse et véranda. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (la buée est en CSS pilotée par GSAP, pas de WebGL nécessaire). Base `/brasserie-le-bovesse/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/brasserie-le-bovesse-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non produits : aucun outil Agent disponible dans cette session de test, aucun critique neuf lancé. Pas d'auto-notation chiffrée. Les critères de sortie mesurés sont ci-dessous.

## Mesures (passe finale, serveur de production sur copie de dist)
- LCP mobile : accueil 1304 ms (img), carte 952, a-propos 980, réservation 980. CLS 0 à 0,004. loaderMs null (pas de loader). settledMs accueil 2498.
- FPS défilement : 58 desktop (rendu logiciel), 60 mobile bridé. Axe : 0 violation sur 5 pages (accueil, carte, a-propos, réservation, 404 réelle). Débordement horizontal : aucun. reduced : 0 texte caché, 0 mouvement.
- Clavier : aucun focus invisible, pas de blocage ; le lien d'évitement est bien le premier arrêt (faux positif connu de `skipLinkFirst`).
- Hover : accueil, a-propos, réservation sans écart ; carte : voir points non résolus. colorOnly vide.
- Audit : 0 FAIL, 1 WARN (« no sitemap » de la racine de QA, justifié). Poids : JS 61 Ko gz, page la plus lourde 763 Ko.

## Corrigé en phase 3
- Cibles tactiles desktop sous 24 px (e-mail, Instagram, Facebook, « Ouvrir le plan » : 18 à 22 px) : `min-height` 24 px sur les liens du pied et des infos (vérifié, smallTargets vide sur les 5 pages).
- Meta description de la carte de 174 caractères ramenée à moins de 160 (retrait de « complète », « maison » non prouvé, « pâtes »).
- Survol de la page courante (index de la carte, en-tête) : épaississement du trait et léger décalage ajoutés.

## Points non résolus
- [Hover] carte : `noHoverChange` listait « Suggestion du mois » (index) et « La carte » (en-tête) : entrées déjà à l'état courant ; correctif posé, vérification dans ETAT.md.
- [Hover] carte : `covered` sur « Réserver une table » (bouton recouvert par l'en-tête fixe au moment du survol de l'outil) : non reproduit à la main, laissé.
- [Idle] carte, a-propos, réservation : immobiles au repos, assumé.
- [Jury] pas de score indépendant : relancer `/jury` sur l'URL avec un critique neuf.
- [Contraste] 23 `contrastNeedsReview` accueil et 18 carte non relus à l'œil un par un ; légende sur photo sous buée à contrôler.
- [Pages] la 404 capturée par le shoot brut est la réponse de serve.mjs (faux positif connu) ; la vraie 404 est propre (capture `d-01-hero`).

## Placeholders et hypothèses (à remplacer par le client)
Aucun `placeholder: true` publié. Hypothèses de `src/data/site.ts` : horaires du site officiel (9 h à 23 h, minuit vendredi et samedi) divergents d'autres sources, GPS approximatif, accès, parking et à emporter à confirmer, réservation par `tel:` et `mailto:` seulement.

## Décisions de théâtre
Pas de loader, pas de GL, pas de curseur suiveur ; repos : dérive de la buée sur l'accueil uniquement. Accessoire retiré : aucun en phase 3.

## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/brasserie-le-bovesse.md.
