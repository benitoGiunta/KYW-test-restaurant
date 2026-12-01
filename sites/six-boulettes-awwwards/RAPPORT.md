# 6Boulettes : variante awwwards
**Concept** : « le ticket de composition » (boulette, légume, féculent, sauce, total 12,60 €). **Stack** : Astro 5 + GSAP + Lenis, sans OGL (photos lisses, pas de GL justifié). Base `/six-boulettes/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/six-boulettes-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisé : pas d'outil Agent ni de critique neuf dans cette passe, et QA-build.md (agent captures) était absent. Aucune auto-notation chiffrée n'est avancée. À faire : `/jury` sur le site avec un critique neuf.

## QA sur preuves (passe unique, captures faites ici : accueil, carte, histoire, réservation)
- Audit : 0 FAIL, 1 WARN (« no sitemap » sous la racine de QA : faux positif, sitemap-index.xml présent). WARN « sentence repeated » corrigé (carte : « Compris dans le prix du plat »).
- Mesures : 0 erreur console, 0 requête échouée, aucun débordement horizontal, axe 0 violation sérieuse (13 contrastes à revoir à l'œil, non revus), reduced.moving false, pas de focus invisible, FPS mobile 60, CLS 0.
- Correction 1 : LCP mobile 2980 ms (> 2500) car le bol du hero démarrait rogné (clip-path animé en JS). Désormais rogné seulement ≥ 60 rem : LCP 2316 ms.
- Correction 2 : cibles tactiles mobiles de 20 px (liens de pied de page, « Toute la carte », e-mail, plan) portées à 44 px : smallTargets vide (vérifié sur réservation).
- reduced.hiddenText = 1 : faux positif, le rideau de transition `#curtain` est `aria-hidden`.
- `skipLinkFirst` false : faux positif connu, `keyboard.stops[0]` = « Aller au contenu ».
- Survols : seul `+32 496 49 07 89` en colorOnly sur l'accueil (lien d'en-tête secondaire), non retraité.
- Poids : page la plus lourde ~502 Ko, JS 61 Ko gz, polices woff2 uniquement.

## Points non résolus
- [Score] pas de critique jury indépendant.
- [A11y] 13 `contrastNeedsReview` non vérifiés à l'œil (lignes non cochées à 0,45 pendant le scrub).
- [QA] page 404 non rephotographiée (contrôle par audit seulement) ; transition de page et survols de la carte non capturés.

## Placeholders et hypothèses (à remplacer par le client)
Voir `placeholder: true` dans `src/data/site.ts` (compléments fictifs éventuels) ; « Marcassin » signalé suggestion/nouveauté selon les données. Aucun avis ni distinction inventé.

## Décisions de théâtre
Loader : non. GL : non. Repos : perforation du ticket qui défile. Accessoire retiré : aucun (non fait, faute de passe jury).

## Leçons structurelles
Voir data/usage/test-3/lecons-proposees/six-boulettes.md.
