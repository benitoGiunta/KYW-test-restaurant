# Le Myconos : variante awwwards
**Concept** : « la nappe dressée », pli de serviette, bleu de nappe, ambre de la salle. **Stack** : Astro 5 + GSAP + Lenis (OGL non : pas de GL, le concept tient par le pli et les nappes). Base `/le-myconos/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/le-myconos-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisés : pas d'outil Agent ni de critique neuf dans cette passe (phase de test, 40 réponses). Self-score, non indépendant : aucune note chiffrée n'est donnée. Une seule passe de corrections vérifiée par captures ciblées ; les deux passes de critique exigées restent à faire.

## Mesures (passe finale, accueil + réservation + 404.html)
- LCP mobile 1276 ms, CLS 0, pas de loader, settledMs 2513, scroll 60 fps desktop et mobile (GPU logiciel).
- axe sérieux 0 (404.html comprise ; l'alerte de contraste du QA-build venait de la 404 brute de serve.mjs). 0 erreur console, 0 requête en échec, pas de débordement horizontal.
- reduced : hiddenText 0, moving false. noHoverChange vide, colorOnly vide, covered vide. smallTargets vide (desktop et mobile).
- idleMotion : false avant correction, true après (pli du hero agrandi, vent plus rapide).
- Audit : 0 FAIL, 4 WARN (phrases répétées volontaires : fermetures annuelles en bandeau et en pied, spécialité en deux endroits ; pas de sitemap à la racine de QA, `sitemap-index.xml` présent dans le build). Poids 527 Ko, JS 61 Ko gz.

## Corrections de la phase
1. Cibles < 24 px (liens `lien`, `lien-util`, téléphones, marque) : `padding-block` + marge négative.
2. `idleMotion` false : `--pli` du hero porté à clamp(2.5rem, 6vw, 6.5rem), amplitude du vent 0,32 à 1,1, fréquences doublées (`nappe.ts`).

## Points non résolus
- [Creativity/Design] jury indépendant non passé (deux critiques neufs à faire).
- [Design] hero à 1440 x 900 : environ 200 px de photo visibles (décision de phase 1) ; grand vide bleu au-dessus de la photo de « La ruelle dressée » non retouché.
- [Couverture] `/histoire/` non recapturée ; `/reservation/` vue par shoot ciblé sans défaut.
- Checklist 42 à 63 de DESIGN.md non cochée point par point (preuves ci-dessus).

## Placeholders et hypothèses (à remplacer par le client)
- Aucun placeholder fictif (carte 2026 réelle). Citation presse : média et date non précisés (indiqué sur le site). Adresse 8 rue de la Halle, horaires et fermetures du site client ; réservation par téléphone seulement.

## Décisions de théâtre
Pas de loader, pas de GL, repos vivant (pli au vent, bande qui glisse). Accessoire retiré : non fait (pas de passe critique).

## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/le-myconos.md.
