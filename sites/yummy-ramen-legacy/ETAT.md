# ETAT · Yummy Ramen legacy · construction-1 (phase 1 sur 3)

## Fait
- AUDIT.md (sloplint --before : 18 FAIL, 7 REFLEX), deal/draw/scaffold Darkroom (amber), stamp en tête de `src/styles/page.css`, comp (2 comps), DESIGN.md (Picks, Approche, Composants, Sur-utilisation), comp.md.
- Paquet Astro : `package.json`, `astro.config.mjs` (copié de bayti-legacy, `_test-legacy` absent), `src/data/site.ts` + `carte.json` (89 lignes du dossier, rien inventé), Base.astro (noindex, lang fr, fonts, gate 62), composants Nav, Hero, Carte (Switcher), Apropos, Photos, Avis, Horaires, Pied, pages `index` et `404`.
- Build : `scripts/q.sh build pnpm build:site sites/yummy-ramen-legacy` passe ; `dist/yummy-ramen/legacy/{index,404}.html` portent noindex et le pied KYW.
- sloplint --render sur le build servi : 0 FAIL de rendu (pas de scroll horizontal), restent NOTE 58 (carte 152 mots : une liste, pas un écran de prose), WARN 28a (faux positif, l'image hero est `fetchpriority="high"`), REFLEX 26b (`:disabled` : aucun contrôle désactivable), FAIL 34 « source » (le linter ne suit pas l'`@import`, la règle `html, body { overflow-x: clip }` est dans `page.css:12` et `base.css:2`).

## Reste (phases 2 et 3)
- Phase 2 : nav mobile (liens masqués sous 60 rem : ajouter un menu), un reveal de la photo du hero (`--dur-long`), jour courant dans le Schedule, états de tous les contrôles (hover, active, focus faits en CSS), QA navigateur 375 / 768 / 1440 / 1920, planche-contact, les trois questions de reproduction du comp.
- Phase 3 : sweep, revues hero et finish, RAPPORT.md, entrée `.hallmark/log.json` (jamais écrite : commande `theme.mjs log` à passer par q.sh), photos libres si le client ne fournit pas de plats.

## Décisions et hypothèses
- Adresse : Rue de Bruxelles 26, 5000 Namur (site, carte, Rankeat) ; l'adresse BCE de Dinant n'est pas utilisée.
- Horaires du site (12:00 à 15:30, 18:00 à 22:30, lundi fermé sauf jours fériés) ; la carte imprimée dit 12 à 15 h et 18 à 22 h : à confirmer.
- Hero Poster (le draw offrait Index) : le titre porte le prix réel « dès 9,80 € ». Switcher de la carte par rubrique, pas midi/soir ; pas de créneaux de réservation (aucun outil).
- Photos en niveaux de gris (règle du thème). Hero : 1000×1000 seulement, la plaque est rendue à 640 px de large pour ne pas être étirée. Photos gyoza, tempura, yakitori : rendu de banque d'images, `data-placeholder="true"`, à remplacer ; photo bol en pierre non utilisée (plat absent de la carte).
- Avis : trois extraits Takeaway du dossier, mot pour mot, listés à vérifier (pas de note ni de nombre d'avis).
- Logo 70 px non repris (mot-symbole en Sofia Sans) ; Facebook gardé, Uber Eats et Too Good To Go non repris (WebSearch, non confirmés).

## Slots et manques déclarés
- `data-placeholder` : 3 plaques de plats. Aucun slot `.fill`. Manques : histoire, équipe, e-mail public, photos de salle.
## Pièges
- `capture.mjs` nomme toujours `screen-home-desktop.png` : le second comp écrase le premier.
- Le serveur de contrôle (python http.server, port 4873, PID dans `/tmp/claude-0/yr-legacy-server.pid`) est tué en fin de phase.
