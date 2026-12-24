# Van de Laer, Gilson & Associés : variante awwwards

**Concept** : « La ligne directe » (le standard téléphonique : un numéro pour entrer, une ligne directe par dossier).
**Stack** : Astro 5 + GSAP + Lenis, sans OGL (filets et numéros suffisent). Base `/gilson-avocat/awwwards/`.
**Lancer** : `scripts/q.sh gilson-avocat-awwwards-build pnpm build:site sites/gilson-avocat-awwwards`, puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 6171`.

## QA (passe 3, 24/12/2026)

- Contrôle métier : aucune ALERTE. Liens du code de déontologie et de l'aide juridique en 200, polices tierces 0, 404 du site présente. Les lignes § 9 sont légitimes (« meilleurs délais » du cabinet, « revenu garanti » nom de prestation, diplôme « études spécialisées »). Le grep complet ajoute « Les 30 ans de la Charte de l'assuré social » (titre d'ouvrage) et des codes `%20` d'URL.
- Aucun formulaire, aucun montant, aucun « spécialiste ».
- Cabinet, rendez-vous, mentions et 404 du site capturées à 1440 et 390 : ni débordement, ni texte caché, ni erreur console, ni requête en échec.
- Corrigé : ponctuation double sans espace insécable (« message ; », « (BCE) : », listes de matières) ; marque d'en-tête sans retour au survol ; « Rendez-vous » coupé en deux à 320 px. Vérifié par captures ciblées.
- Écarté : le lien d'évitement visible sur les captures pleine page est un artefact (bas du lien à -16 px à l'écran sur cinq vues).
- Audit final : 0 FAIL, 4 WARN justifiés : trois répétitions factuelles (nom de matière, titre et matières de plusieurs avocats) ; « no sitemap » sous `base`, alors que `sitemap-index.xml` est bien généré et lié.

## Scores (Self-score, non indépendant, une seule passe, d'après les captures ; skill jury non relancée)

| Critère | Score | Preuve |
|---|---|---|
| Design | 7,5 | numéro pleine largeur entre filets, registre sombre à cordons |
| Usability | 8,5 | appel au premier écran à 320, 390, 1024 ; lignes directes en liste |
| Creativity | 7,5 | métaphore du standard, peu présente hors accueil |
| Content | 8 | contenu du cabinet seul |

Pondéré environ 7,8 (estimation jury « environ 8,9 » selon la carte, peu fiable en auto-notation). Développeur : non noté. Les deux passes avec critique neuf prévues par la phase 3 restent à faire.

## Mesures (accueil, shoot final)

LCP bureau 88 ms, mobile bridé 868 ms ; CLS 0 ; pas de loader ; settledMs 2296 ; 60 i/s bureau et mobile ; axe sérieux 0 ; débordement nul ; réduit : 0 texte caché, rien ne bouge ; `noHoverChange` vide. `colorOnly` signalé sur cinq cibles, qui gagnent aussi un soulignement ou un filet. Page la plus lourde environ 391 Ko (JS 61 Ko gz).

## Points non résolus

- [Creativity] les pages intérieures reprennent peu le motif des cordons.
- [Méthode] pas de critique indépendant ; aucun accessoire décoratif retiré en passe finale.
- [Index] `pnpm index` laissé à la session mère (`dist/index.html` partagé).

## Placeholders et hypothèses (à confirmer par le cabinet, jamais affichés)

- Aucun placeholder sur le site.
- Barreau « Namur-Dinant » (donnees.json), à vérifier à l'annuaire.
- Justine Nienhaus et Raphaëlle Coomans non présentées.
- Consultation à 80 € TVAC (fiches anciennes) non publiée ; assureur ETHIAS non cité.
- BCE de Rita D'Ortona, Guillaume Van de Laer et Clara Degueldre non publiés.
- Coordonnées de Guillaume Van de Laer reprises de sa fiche (la page contact et l'annuaire divergent).
- Aucun crédit photo : la source ne nomme pas l'auteur.

## Décisions de théâtre

Pas de loader (il retarderait l'appel), pas de WebGL, immobilité au repos (WCAG 2.2.2).
