# Parfums d'Asie : variante awwwards
**Concept** : le numéro. Chaque plat de la carte est appelé par son numéro (116 plats), un odomètre le fait rouler. **Stack** : Astro 5 + GSAP + Lenis (OGL non : pas de besoin de concept). Base `/parfums-d-asie/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/parfums-d-asie-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## Scores du critique jury
Non réalisés : pas d'outil Agent en session d'agent, passe QA sur preuves mesurées uniquement. Aucun score annoncé.
## Mesures (passe finale, captures ciblées accueil, carte, a-propos, réservation)
- Console 0 erreur, requêtes en échec 0, overflowX non (desktop et mobile), axe serious 0 (404 brute de serve.mjs exclue : faux positif connu).
- LCP mobile 988 à 2340 ms (accueil 2340, img), CLS 0 à 0,005, pas de loader, FPS défilement 60 desktop.
- reduced.hiddenText 0, moving false ; focus visible partout ; noHoverChange vide après correction ; audit 0 FAIL, 1 WARN (sitemap sous racine QA, justifié).
- Poids : page la plus lourde ~341 Ko, aucune police ttf/otf.
## Corrections de la passe
- Cibles trop petites : logo mobile (119x22), « Voir le plan » (93x23), « Ouvrir le plan » (113x23), lien Facebook (276x23) : min-height 28 px (44 px au doigt). Vérifié par capture ciblée réservation et audit.
- Logo d'en-tête sans changement au survol : trait qui se trace (traitement existant).
## Points non résolus
- [Contraste] `.kyw-footer__note` #6b787d sur #fbfaf8 = 4,36:1 (axe, composant packages/kyw-footer, non modifiable ici) : relevé sur la 404 brute.
- [Repos] carte et réservation : `idleMotion` false ; page de lecture, immobilité assumée.
- [Jury] aucun critique indépendant lancé ; à faire par le superviseur.
## Placeholders et hypothèses (à remplacer par le client)
- Contenu réel (nom, adresse, tél. 081 73 88 22, horaires, 116 plats et prix) issu de donnees.json ; photos du restaurant ; aucun avis ni distinction inventé. Compléments `placeholder: true` : voir `src/data/site.ts` (aucun ajouté en phase 3).
## Décisions de théâtre
Ni loader, ni GL, ni curseur suiveur : le numéro seul fait le spectacle. Accessoire retiré : non fait.
## Leçons structurelles
Aucune.
