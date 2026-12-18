# Le D'Arville : variante awwwards
**Concept** : « La Balade », un sentier écarlate qu'on parcourt de la porte (0 m) à la Villa Barabas (200 m). **Stack** : Astro 5 + GSAP + Lenis, sans OGL (concept calme, aucun GL). Base `/le-darville/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/le-darville-awwwards` puis `node .claude/skills/awwwards/scripts/serve.mjs sites/le-darville-awwwards/.qa-root --port 4400`.

## Scores du critique jury (auto-notation, non indépendant)
Self-score, non indépendant : aucun outil Agent disponible, un seul passage, sur les mesures et les planches de la passe 3 (pas de critique neuf).
| Critère | Score | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | planche home : hero poster sobre, typographie Zodiak, sentier lisible ; peu de variété d'images |
| Usability (30 %) | 8,5 | axe 0, clavier sans piège, cibles >= 24 px, menu mobile testé |
| Creativity (20 %) | 7,5 | sentier et transition à borne cohérents, mais effet discret |
| Content (10 %) | 8 | données réelles du dossier, aucun faux avis |
| Sem/SEO | 8,5 | JSON-LD, canonical, OG, sitemap |
| Anim | 7,5 | repos visible, rideau nommé, pas de pin |
| A11y | 8,5 | `report.json` a11y, reduced propre |
| WPO | 8 | LCP 0,9 à 2,4 s mobile bridé, JS 61 Ko |
| Responsive | 8 | 390 sans débordement |
| Markup | 8 | un h1, titres ordonnés |
Pondéré environ 8,0. Estimation jury environ 9 (critique + 1,1) : à confirmer, non fiable en auto-notation. Lecture de l'idée : non évaluable sans critique neuf.

## Mesures (passe finale, build du 18/12)
LCP mobile : home 2360, carte 888, réservation 896, histoire 1936 ms ; CLS 0 ; loaderMs null (pas de loader) ; settledMs 2228 à 2412 ; FPS 60 desktop et mobile ; axe sérieux 0 (contrastNeedsReview 54 à 61 : textes sur fond uni, non relus un par un) ; overflow aucun ; noHoverChange vide ; colorOnly : lien courant « La carte » sur la page carte (la nav a déjà un trait tracé) ; idleMotion true ; audit 0 FAIL, 1 WARN (no sitemap sous base : faux positif).

## Corrections de la passe 3
Cibles : liens texte à 22 px passés à >= 24 px ; hover du logo et du lien courant ; `reduced.hiddenText` 1 à 0 (libellé du rideau masqué en réduit) ; repos du sentier visible (27 px/s, halo élargi) ; virgule orpheline après « du vivier » (nowrap) ; LCP mobile de /histoire/ 2704 à 1936 ms (photo prioritaire, sans reveal).

## Points non résolus
- [Usability] réservation `keyboard.stuck` = true : faux positif connu (champ date, groupe de radios).
- [WPO] LCP mobile home 2360 ms : proche du seuil 2500 ; réduire l'image du hero en 640 px sur téléphone le ferait baisser.
- [Contenu] aperçu photo au curseur sur l'index de la carte non fait (hausse possible de Creativity).
- [Process] pas de critique neuf : lancer `/jury` avec outil Agent.

## Placeholders et hypothèses (à remplacer par le client)
Aucun `placeholder: true` dans `site.ts` : tout vient du dossier. Julien Bouillé « à confirmer » (source secondaire). Aucune heure de service, distinction ni avis. Photos : `data/restaurants/le-darville/photos/`. OG : texte en police de repli serif (rendu navigateur), à refaire si besoin.

## Décisions de théâtre
Pas de loader, pas de GL, repos = pas qui avancent et point qui respire. Accessoire retiré : le libellé de station du rideau en mouvement réduit.

## Leçons structurelles
Idle : mouvement mesuré par deux captures à 1,5 s ; une vitesse de 9 px/s sur un motif de 12 px change trop peu de pixels (proposée dans data/usage/test-4/lecons-proposees/le-darville.md).
