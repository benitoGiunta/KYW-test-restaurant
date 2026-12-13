# ETAT : gecko-thai, variante awwwards, phases 1 et 2 (construction-1, construction-2)

## Fait
- Brief, 3 concepts, Concept Card, système (palette, typo, grille, plan de composition), checklist de sur-utilisation points 1 à 18 : `DESIGN.md`.
- Scaffold Astro, engine copié de bayti-awwwards (engine/*.ts, engine.css, lib/url.ts, public/kyw), polices Tanker + General Sans, `tokens.css`, `site.css`.
- Contenu : `src/data/site.ts`, `carte.json` (38 plats numérotés, prix Grez-Doiceau et Namur), `boissons.json`, `src/lib/photos.ts` (12 photos du client).
- Pages : `/`, `/carte/`, `/a-propos/`, `/reservation/` (commander), 404 ; Header, Pied, Adresse, Photo.
- `public/favicon.svg`, `public/og.png` (hero), JSON-LD Restaurant + department Namur, meta noindex.
- Build OK (`scripts/q.sh build pnpm build:site sites/gecko-thai-awwwards`), dist/gecko-thai/awwwards/ généré. Hero mesuré aux 4 viewports : CTA dans la flottaison, `left` de h1 ≥ gutter, pas de débordement horizontal.
- Seul script client : `src/motion/setup.ts` calcule l'heure de retrait (maintenant + 30 min) dans `[data-retrait]`, sans animation.

## Fait en phase 2 (13/12/2026)
- Module pilote `src/motion/retrait.ts` (heure réelle + 30 min) appelé par `src/motion/setup.ts` : palettes à volets (`[data-retrait]`, `[data-horloge]`, `[data-secondes]`, `[data-palette]`), intro qui roule jusqu'à l'heure, secondes et deux-points au repos, tableau qui penche avec le pointeur, rideau à volet portant le numéro de la page d'arrivée, libellés qui basculent (`.roll`).
- Titres de page en `data-bascule` (lignes en rotationX, texte peint d'emblée) ; photo du hero sans clip (scale) ; reveals `up` sur les valeurs.
- Survols par rôle, focus, `:active`, `::selection`, favicons PNG 32 et 180, lien du pied KYW souligné au survol (`site.css`, bloc PHASE 2).
- Mobile : en-tête tenu à 320 px (`scrollWidth` 320), photo du hero en 16:10 sous 52rem, CTA dans la flottaison à 390×844 (781) et 360×780 (745).
- Mesures (script maison, serveur port 4437 arrêté) : 0 erreur console ni requête échouée ; repos 1 643 px changés en 1,5 s à 1440×900 ; réduit : captures identiques, heure posée ; rideau « 02 La carte » vérifié.
- Build OK : `scripts/q.sh aw2-build pnpm build:site sites/gecko-thai-awwwards`.

## Reste (phase 3, historique)
- Shoot complet par l'agent captures, puis QA : report.json (`idleMotion`, `hover.noHoverChange`, `reduced.*`, cibles, axe, contraste du texte orange sur le volet noir et de `.hero__horloge`), LCP mobile, `RAPPORT.md`, points 35 à 63 de la checklist.
- Vérifier à l'œil l'intro (roulement des chiffres), la transition sur chaque page et la 404 (`/gecko-thai/awwwards/404.html`).
- Options non faites : aperçu image au curseur sur la carte ; « ouvert / fermé » par adresse (`creneauxMin` de `site.ts`).

## Décisions et hypothèses
- Pas de loader ni de GL (justifiés dans DESIGN.md). Pas de menu burger : 3 liens tiennent de 320 à 1440 px (point 19 « sans objet », décision écrite dans DESIGN.md).
- Heure calculée sur l'horloge du visiteur (pas Europe/Brussels) : c'est l'heure de retrait « si vous commandez maintenant » ; à revoir si la revue l'exige.
- Adresse du JSON-LD = Grez-Doiceau ; Namur en `department`. Pas de `Menu` JSON-LD.
- Aucun placeholder inventé : pas d'avis, de réseaux, de distinction, de photo de salle ni de façade. Textes de liaison rédigés sans fait nouveau.
- Plats principaux : pas de description ni de prix par plat dans les données, donc liste de numéros avec tableau de prix commun (Grez-Doiceau ; Namur cornet / boîte-assiette).
- Données douteuses laissées telles quelles, à signaler dans RAPPORT.md : 14 Guay Tiew Nam (Namur 12,50 € « avec supplément », Grez-Doiceau 10,00 € à 12,50 € selon garniture) ; 36 Kiew Krob (description Grez-Doiceau mentionne aussi 14,50 € alors que le prix est 11,50 €) ; 39 Pla Muk Tod et 42 Mu Dat Diow (descriptions avec prix résiduels, prix retenu 14,50 €) ; boissons seulement pour Grez-Doiceau ; plats absents de la carte Namur affichés « Non listé à la carte de Namur » (déduit des données).
- Photos : 05 (scampis en bol carré) et 07, 10, 13 non utilisées en phase 1 ; 13 (traiteur, qualité 2) écartée. Portraits sépia utilisés avec la légende « d'après le site officiel ».

## Phase 3 (13/12/2026) : QA faite
- Corrigé et vérifié par capture ou mesure ciblée : hiddenText, noHoverChange (logo, téléphones), cibles tactiles, sauts de titres, CLS mobile 0,057 vers 0 (grille mobile du bloc retrait), repli de polices, 404 réelle propre. Build final OK, audit 0 FAIL / 13 WARN (justifiés dans RAPPORT.md).
- Reste : aucun critique jury indépendant (pas d'outil Agent), 28 `contrastNeedsReview` accueil non relus, og.png non recomposée (hero de phase 1 conservé).
- Pièges : serveur de QA arrêté (PID noté dans le scratchpad) ; `.qa-root/` et `.shots/` non commités.
