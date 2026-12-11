# Pizza Mania Florennes : variante awwwards
**Concept** : « Quarante », le numéro de pizza choisi (1 à 40) est le fil du site. **Stack** : Astro 5 + GSAP + Lenis, sans OGL (aucun GL, texte réel). Base `/pizza-mania-florennes/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/pizza-mania-florennes-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.
## QA phase 3
Captures d'origine : accueil seul (carte et 404 avaient échoué, navigateur fermé) ; QA-build.md absent. Reprise par captures ciblées de l'accueil, carte, a-propos, réservation, 404.
Corrigé : contraste de l'encre du 40 (pseudo-élément), nom accessible du lien de marque, cibles de 23 px des liens du pied, survol « Toute la carte » et téléphone du pied, « Accompagnements » coupé, compteur du rail faux sur téléphone après saut.
## Scores du critique jury
Non réalisés : pas d'outil Agent ni de critique neuf dans cette passe. Aucun score estimé.
## Mesures (accueil, passe finale)
LCP mobile 1060 ms, CLS 0, loaderMs null (pas de loader), settledMs 2393, FPS 60 desktop / 60 mobile, axe sérieux 0, overflow aucun, noHoverChange [], colorOnly [], idleMotion true, audit 0 FAIL / 1 WARN.
Autres pages : 0 erreur, 0 axe, 0 overflow, reduced 0 texte caché, LCP 1056 à 1104 ms.
## Points non résolus
- [a11y] `skipLinkFirst` false : faux négatif du script (le premier arrêt est bien « Aller au contenu »).
- [hover] carte : `noHoverChange` « La carte » (page courante, filet déjà affiché) ; `colorOnly` du téléphone du pied : filet qui se trace, jugé suffisant.
- [motion] `idleMotion` false sur carte, a-propos, réservation : pages de lecture, immobilité voulue (DESIGN.md 36).
- [audit] « no sitemap » : racine de QA, `sitemap-index.xml` présent dans dist.
- [jury] pas de score indépendant ; `/jury` à lancer.
- [capture] mobile carte : pas de planche relue après la dernière correction du compteur (vérifié par test de défilement : 18, 34, 40).
## Placeholders et hypothèses (à remplacer par le client)
Aucun plat ni donnée fictive (`placeholder: true` : aucun). Deux extraits d'avis réels du site client (Takeaway.com, 4,5/5 sur 92 avis). Texte de maquette sur la page a-propos (histoire, équipe, année d'ouverture non communiqués). Photos : logo seul, pas de photos du restaurant. Horaires du dimanche douteux, GPS approximatif, « Maredsous Sp » gardé tel quel, numérotation 1 à 40 = repère KYW. Pas d'e-mail ni de formulaire.
## Décisions de théâtre
Aucun loader, aucun GL (texte réel). Repos = tampon d'encre du 40 (accueil, 404). Accessoire retiré : aucun dans cette passe (pas de critique).
## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/pizza-mania-florennes.md.
