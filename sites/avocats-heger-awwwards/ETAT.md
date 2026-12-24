# ETAT : avocats-heger awwwards

## Fait (phase 1)
Concept « Le constat », DESIGN.md, `src/data/site.ts`, pages `/`, `matieres/`, `cabinet/`, `honoraires/`, `rendez-vous/`, `mentions/`, 404 ; engine copié d'avocats-svs (sans GL) ; favicon, og.png ; build vert ; contrôle statique sans débordement (1440 à 320).

## Fait (phase 2, 24/12/2026)
- Signature : croix tracée en deux traits au cochage, effacée au décochage, relevé réécrit (`src/motion/constat.ts`, `Case.astro`).
- Repos : le stylo repasse le contour des cases vides visibles (constat, 404) après 3 s d'inactivité ; premier écran immobile par décision.
- Transition A / B (`src/motion/setup.ts`, rideau à deux panneaux dans `Base.astro`) ; intro de l'index du hero (`data-intro`).
- Reveals : `data-split="words"` sur les h2/h3 de section, `data-reveal` sur blocs sans lien (accueil, situations des matières).
- Hovers et focus : encre (CTA), trait (nav, liens), case (index, constat) ; `::selection` en jaune B ; focus 3 px.
- Menu mobile sous 40rem (`src/motion/menu.ts`) ; en-tête mobile : marque + Menu, téléphone en 2e ligne.
- Favicon PNG 32 et apple-touch 180 générés depuis `favicon.svg`.
- Contrôle Playwright (script de scratchpad) : 0 erreur console ; navigation et retour ; aucun débordement 390 et 320 sur les 7 pages ; menu (ouverture, piège, Échap) ; mouvement réduit sans texte caché.
- Build vert (`scripts/q.sh heger-aw2-build pnpm build:site sites/avocats-heger-awwwards`).

## Reste (phase 3)
- QA navigateur complète (captures), jury, sloplint, axe, clavier sur les cases, contraste de chaque état de hover, `report.json` (points 35, 36, 39, 45 de DESIGN.md), RAPPORT.md.
- Vérifier à l'œil la transition A / B et le repos du constat ; `idleMotion` du premier écran attendu à false (immobilité décidée).
- `pnpm index` non relancé (dist/index.html partagé avec des agents frères).

## Décisions et hypothèses
- Nom public « Heger Association » ; adresse BCE (Route de Louvain-la-Neuve), ancienne adresse ignorée ; e-mail du cabinet seulement.
- Classement A / B des situations : éditorial. Matières par avocat : d'après leurs fiches ; aucun avocat affiché en pénal.
- Honoraires repris avec leurs conditions ; « matière spécialisée » reformulé « particulière », « nombre garanti » en « convenu » ; promesse « rien à débourser » retirée.
- Photo de groupe et mur au logo non utilisés. Portraits recadrés 4:5.
- Occurrences restantes du grep déontologie : « expertise » (acte d'expertise médicale ou technique) et pourcentages du tarif publié.
- Phase 2 : aucun compteur ni chiffre animé (le nombre de cases cochées du relevé est un texte, pas une statistique) ; décocher efface la croix (choix d'usage, un formulaire en ligne doit pouvoir se corriger).

## Pièges
- GSAP arrondit les valeurs en px (`autoRound`) : un `stroke-dashoffset` de 1,05 devient 1 et laisse un point ; `gsap.defaults({ autoRound: false })` dans `constat.ts`, et écriture directe du style pour les états sans animation.
- Port 4417 occupé par un autre agent : serveur de test sur 4463.
