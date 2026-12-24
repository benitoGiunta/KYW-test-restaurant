# Julien Buy, avocat fiscaliste : variante awwwards

**Concept** : « La ligne lue », une règle jaune suit la matière que le visiteur lit. **Stack** : Astro 5, GSAP, Lenis ; pas de WebGL ni de loader. Base `/avocat-buy/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/avocat-buy-awwwards`, puis `serve.mjs` sur une racine contenant `avocat-buy/awwwards/`.

## Score (auto-notation, « Self-score, non indépendant »)
Design 7,5 ; Usability 8,5 ; Creativity 7 ; Content 8. Pondéré 7,7 (jury estimé environ 8,8, peu fiable sans critique neuf).
Deux corrections qui feraient le plus monter : un geste de concept plus visible au premier écran (la règle n'apparaît qu'avec le registre) ; une composition du hero plus tendue sur grand écran.

## Mesures (passe finale)
LCP mobile 896 ms, CLS 0, pas de loader, settledMs 2317, 60 FPS, axe sérieux 0, aucun débordement, audit 0 FAIL et 1 WARN (sitemap non reconnu sous base ; `sitemap-index.xml` présent).

## QA phase 3, corrigé
- Cabinet : titre de page collé au nom et à la section suivante ; Rendez-vous : titre collé au formulaire.
- Talon : crédit photos posé sur le filet.
- Cibles sous 44 px (carte, e-mail, déontologie, lien KYW).
- Lien d'évitement qui dépassait en haut à gauche à 1920 px.
- axe `aria-prohibited-attr` sur la citation de l'accueil.

## Points non résolus
- [méthode] critique jury indépendant non exécuté (pas d'outil Agent).
- [outil] `hover.noHoverChange` h-03, h-04 : lignes déjà actives (faux positif) ; `idleMotion` false.

## Placeholders et hypothèses
Aucun placeholder. La seule mention illustrative est celle du pied KYW.

## Leçons structurelles
Aucune nouvelle.


## Données écartées ou à confirmer avec le cabinet (non affichées)
- Déclaration libératoire unique (DLU) citée par le site sous « Régularisation fiscale » : procédure dont l'actualité est douteuse ; seule l'assistance au rapatriement de fonds est reprise.
- SRL BUY AVOCATS (BCE 0759.984.607) : absente du site du cabinet ; seule la personne physique figure dans les mentions.
- Langues, aide juridique, accès, parking, PMR, assureur RC, documents à apporter : non publiés.
- Séminaires datés de 2023 et actualités à taux datés : non repris.
- Taux horaire repris avec son millésime « 2025 ».
- Logo (balance) non repris : cliché proscrit ; nom en typographie.
- « Droit du bail » et « bail commercial » regroupés en une ligne.
- Liste « Divers » : la phrase sur les conflits entre actionnaires est rendue par sa ligne.
