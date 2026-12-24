# Goisse-Lamal & Associés : variante awwwards
**Concept** : « Bornage », le plan parcellaire des matières avec ses bornes. **Stack** : Astro 5, GSAP, Lenis, sans OGL. Base `/goisse-lamal/awwwards/`.
**Lancer** : `scripts/q.sh goisse-lamal-awwwards-build pnpm build:site sites/goisse-lamal-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs dist --port 5701`.

## Scores (Self-score, non indépendant)
Une seule passe d'auto-notation sur les captures, sans la skill jury ni critique neuf : l'écart avec la règle des deux passes est assumé (budget de sobriété, pas d'outil Agent). Ces notes ne valent pas preuve.

| Critère | Score | Preuve |
|---|---|---|
| Design | 7,5 | plan de parcelles en aplats, typographie cohérente (planche accueil) |
| Usability | 8 | téléphone et adresse au premier écran à 320 et 390, 0 débordement |
| Creativity | 7 | bornes et cordeau ; idée moins visible sur les pages registre |
| Content | 8 | textes du cabinet, sept matières, quatre fiches |

Pondéré environ 7,6 ; estimation jury « environ 8,7 » (critique + 1,1), à ne pas tenir pour acquise.

## Mesures
- Agent captures (avant les corrections de cette passe) : LCP mobile 928 à 940 ms, CLS 0, FPS 60 bureau et mobile (GPU logiciel), settledMs 2236 sur l'accueil, pas de loader, 0 erreur console, 0 requête en échec, 0 violation axe sur l'accueil et les matières.
- Audit après corrections : 0 FAIL, 2 WARN (« no robots.txt » : le meta noindex couvre le site ; « no sitemap » : faux positif, `sitemap-index.xml` est présent dans dist).
- Contrôle métier après corrections : aucune ALERTE ; lien `https://avocats.be/deontologie` 200, 0 police tierce. Occurrences du grep § 9 : « experts » et « expertises » (texte d'honoraires), « 10 ans » (conservation des dossiers, publiée par le cabinet), pourcentages de mise en page.
- Formulaire : mailto composé et encodé (« Zoé & fils » vérifié) ; sans JavaScript le bouton reste désactivé, repli `noscript` dans le HTML.

## QA : corrections de la phase 3
- Fiches paires au téléphone : photo réduite à une vignette et texte en colonne étroite (spécificité de `.fiche:nth-of-type(even)`).
- Bornes : `nth-of-type` comptait les spans de texte, une borne tombait sur la première lettre (404, parcelles).
- Accueil à 320 px : « Goisse-Lamal » coupé après le trait d'union.
- Rendez-vous : numéro et titre « Écrire » collés au texte voisin.
- Lien « Lire les sept matières en détail » : cible portée de 22 à 44 px.

## Points non résolus
- [survol] `noHoverChange` sur les boutons du hero : leur contour de survol est hors de la boîte (`outline-offset: 4px`), que la mesure ne photographie pas.
- [mesure] `idleMotion` false : le tour des jalons attend 4 s sans geste et dure 4 s (WCAG 2.2.2), immobilité voulue (DESIGN.md).
- [jury] pas de critique indépendant : le relecteur en tient lieu.

## Placeholders et hypothèses
Aucun placeholder dans le site.
- Bureau de Bruxelles : publié par le cabinet, absent de la BCE comme unité d'établissement (à vérifier).
- Raison sociale : nom BCE « GOISSE-LAMAL & Associés » ; les mentions du site actuel portent un ancien nom, non repris. La page vie privée actuelle nomme « SRL G.L. & associés ».
- Barreau : « Namur-Dinant » (annuaire) ; serments 2022 « barreau de Namur » (fiches).
- Conditions de paiement du site actuel non reprises (clauses à faire valider par le cabinet).
- Réforme wallonne du bail à ferme : date du site non reprise. Articles 2019-2020 non repris (contenu daté).
- « Spécialiste », « spécialisé » : remplacés (aucun titre à l'annuaire).
- L'adresse de l'Autorité de protection des données remplace l'ancienne Commission de la vie privée citée par le cabinet.
- Horaires, accès, PMR, premier rendez-vous, assurance RC : non publiés, sections absentes.

## Décisions de théâtre
Sans loader, sans GL, sans suiveur de curseur, sans épinglage. Repos : un tour de jalons borné. Accessoire retiré : le décalage en cascade des bornes des titres de matières.
