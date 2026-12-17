# Bord'O : variante awwwards
**Concept** : l'assiette ronde et son liseré tracé, une brasserie au bord de la Meuse. **Stack** : Astro 5 + GSAP + Lenis (OGL non : pas de GL, la Concept Card le justifie). Base `/bord-o-wepion/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/bord-o-wepion-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du critique jury
Non réalisés : pas d'outil Agent ni de critique indépendant dans cette passe (phase de test, budget de 40 réponses). Aucune auto-notation écrite. Une seule passe de corrections sur preuves ; le jury reste à faire.

## Mesures (passe de QA, après corrections)
- Accueil : LCP mobile bridé 1060 ms (3620 avant : bloc d'accroche masqué par l'intro, intro retirée de ce bloc), CLS 0, loader sans objet, settledMs 2396, FPS bureau 60 (GPU logiciel), idleMotion true, axe 0 violation, 4 contrastes à vérifier (à lire à l'oeil), débordement aucun, réduit : texte caché 0 et sans mouvement, noHoverChange vide, colorOnly vide.
- Réservation : LCP 1016, axe 0, 0 erreur, 0 requête en échec, aucune cible trop petite, aucun débordement.
- 404 (404.html réelle) : 0 violation axe (le contraste signalé venait de la réponse brute du serveur), noHoverChange vide.
- Carte : mesures de la capture initiale (0 erreur, 0 échec, 0 violation) ; recapture ciblée interrompue (délai), seul le pied de page a changé depuis.
- Audit : 0 FAIL, 1 WARN (« no sitemap » sous la racine de QA, faux positif : sitemap-index.xml présent dans dist). Poids : page ~1053 Ko, JS 60 Ko gz, polices 116 Ko, aucune image > 500 Ko (og.png 479 Ko).

## Corrections faites
- LCP : `hero__bas` n'est plus masqué par l'intro (index.astro).
- Phrases répétées : pied de page abrégé (« Lun. à sam. », « Dim. et fériés », « sans pause ») et note d'horaire retirée du pied (Footer.astro).
- Cibles : `.lien` en inline-block de 24 px minimum (site.css:15), vérifié par build seulement (pas de recapture).
- OG composée depuis le hero réel (public/og.png), vérifiée à l'oeil : lisible, contient aussi la barre de navigation.

## Points non résolus
- [jury] aucun critique neuf : scores non établis ; à lancer avec l'outil Agent.
- [responsive] cibles `.lien` (24 px) non recapturées ; carte non recapturée.
- [design] bande vide d'environ 150 px entre le nom et l'accroche à 1440x900 : laissée, aspect aéré jugé acceptable.

## Placeholders et hypothèses (à remplacer par le client)
- Adresse n° 29 (restaurants.json : 27) ; téléphone 081/812 229 (restaurants.json : +32 483 16 36 71) ; lien de réservation à confirmer ; menu Saint-Valentin non repris ; « Semih » sans nom de famille.
- « Un parking public à proximité » sur /reservation/ est une paraphrase du site client.
- Vignettes rondes de l'index d'accueil : photos décoratives non appariées aux plats (alt vide).
- Carte de 60 plats issue de donnees.json ; aucun plat fictif signalé en phase 2.

## Décisions de théâtre
Pas de loader (LCP et sobriété), pas de GL, repos : marli de pointillés qui coule. Accessoire retiré : aucun (passe unique, non réalisée).

## Leçons structurelles
Voir data/usage/test-4/lecons-proposees/bord-o-wepion.md.
