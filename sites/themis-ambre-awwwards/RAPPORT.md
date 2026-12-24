# Themisambre : variante awwwards
**Concept** : « Au confluent », deux rives de matières qui se rejoignent à une adresse. **Stack** : Astro 5 + GSAP + Lenis (sans OGL : le SVG suffit, public pressé). Base `/themis-ambre/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/themis-ambre-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs <racine QA> --port 4400`.

## Scores du jury (Self-score, non indépendant, une seule passe)
| Critère | Score | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | palette et Gambetta tenues sur les 7 pages ; honoraires et mentions restent très textuelles |
| Usability (30 %) | 8 | appel et rendez-vous dans le premier écran à 390 ; aucun débordement |
| Creativity (20 %) | 7 | le confluent est lisible à l'accueil, au pied et en 404, discret sur les pages intérieures |
| Content (10 %) | 7,5 | textes réels du cabinet ; ni horaires ni déroulé du premier rendez-vous |

Sémantique/SEO 8, Animation 7,5, Accessibilité 8, WPO 9, Responsive 8, Markup 8. Pondéré 7,6, estimation jury « environ 8,7 » (formule critique + 1,1, peu fiable en auto-notation). Aucun critique neuf (pas d'outil Agent) : les deux passes prévues ne sont pas faites.

## Mesures
- Captures de l'agent (avant corrections, accueil) : LCP mobile 844 ms, CLS 0 à 0,001, aucun loader, settledMs 2358, 60 FPS desktop et mobile, `reduced.hiddenText` 0, `moving` false, 0 erreur console, 0 requête en échec.
- Après corrections : les 7 pages à 1440 et 390 sans débordement ni erreur ; audit 0 FAIL, 1 WARN (`no sitemap` : non vu sous `base`, `sitemap-index.xml` existe et est lié). Page la plus lourde 332 Ko, JS 60 Ko gz.
- axe : aucun sérieux ; `landmark-no-duplicate-contentinfo` modéré (pied du site + `KywFooter` partagé).
- `idleMotion` false dans report.json, mais mouvement réel : environ 2000 pixels changent en 1,5 s à 1440 (courant des brins).
- `noHoverChange` : lien de la page courante ; `colorOnly` « La médiation au cabinet » : lien déjà souligné au repos.
- Cibles sous 44 px : liens dans une phrase (exception WCAG) et « Réalisé par » du pied partagé (24 px).
- Déontologie, grep du § 9 sur dist : « 21 % » (TVA), « expert » (« expert-conseil » dans les débours), « succès » (honoraire de résultat publié).

## Corrections de la phase 3
- Mentions : noms collés (« IsabelleSohet ») ; note interne sur « SPRL » retirée du site.
- Deux phrases qui commentaient le site lui-même (matières, droit des étrangers) reformulées.
- Honoraires : le taux horaire n'est plus affiché en très grand (discrétion, déontologie § 2).
- 404 : faisceau décollé des boutons. Lien source : zone de clic agrandie.
- Accessoire retiré : la parallaxe de la photo de salle d'audience.

## Points non résolus
- [créativité] pages intérieures : le confluent n'y apparaît qu'au pied ; un brin propre à chaque page le ferait monter.
- [design] honoraires et mentions : longues colonnes de petit texte.
- [contenu] pas d'horaires ni de déroulé du premier rendez-vous : à demander au cabinet.

## Placeholders et hypothèses (à confirmer par le cabinet)
- Aucun placeholder sur le site.
- Me Coline Blanquart (entrée KYN) absente du site du cabinet : ni nommée ni contactée ; à trancher avant démarchage.
- Me Canvat affiché « Avocat » sans barreau (site contradictoire) ; matière limitée à celle de donnees.json.
- Les mentions actuelles du cabinet disent encore « SPRL » ; la maquette affiche « SRL ».
- Droits du portrait de Me Sohet à vérifier ; photo de salle d'audience non attribuée à un lieu.

## Décisions de théâtre
Pas de loader (retarderait l'appel), pas de GL ; repos : le courant coule lentement le long des brins.

## Leçons structurelles
Voir `data/usage/avocats-1/lecons-proposees/themis-ambre.md`.
