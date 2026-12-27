# PhilFa · raw-skills · ETAT (fin de phase 2 sur 3, 27/12/2026)

## Fait
- Direction (`DIRECTION.md`) : audit observations / hypothèses, 3 directions sur objets réels (plaque-enseigne et sceau ; quatre niches lumineuses ; guéridon à spiritueux), choix motivé : **« La plaque et le sceau »** (objet : `photos/13-logo-restaurant.png`, enseigne sur `09-facade.jpg`).
- Système (`DESIGN.md`) : front matter design.md (lint `npx @google/design.md lint` : 0 erreur, 1 avertissement « muted orphelin ») ; export `css-vars` → `src/styles/tokens.css`. Palette du lieu avec fichiers sources, deux voix (Jost / Newsreader), R1 à R20 en Do's and Don'ts, 4 composants nommés (Plaque, Sceau, Coin de plaque, Étiquette espacée) et leurs pages, table photo → emplacement (classement, écartées justifiées), section « Outils raw-skills » (O2, O5, O7, O10, O11, O12 retenus).
- Plan (`PLAN-SECTIONS.md`) : sections par page, forme exclusive par page (scène, liste d'affiche à sceaux, index à sceaux, frise de plaques, plan à sceau).
- Contenu : `src/data/site.ts` lit **directement** `data/restaurants/philfa/donnees.json` et normalise (prix fr-BE avec €, apostrophes, horaires « 12 h à 14 h 30 », menu du moment découpé en entrée/plat/dessert, notes de méthode retirées des titres de presse et du menu).
- Pages statiques : accueil, carte (24 plats + menu du moment, tous les prix, 6 signatures marquées du sceau, index collant), maison (côte à côte, frise 2013 · 2020 · 2025, salle, équipe, bar et cave), infos (horaires en phrase, plan SVG stylisé + sceau + façade, téléphone en grand une seule fois, Barestho, réseaux), 404 de marque. Pied restaurant complet + `@kyw/footer`.
- Matière : sceau extrait du logo réel (`src/assets/sceau.png`), logo détouré en en-tête, grain sur les fonds anthracite. og.png 1200×630 composé (logo + photo 03), favicon.ico / favicon-32 / apple-touch-icon depuis le sceau.
- Polices auto-hébergées : Jost variable 300–600 (23 Ko) + Newsreader 400 (19 Ko), sous-ensembles latin + €, préchargées (41,3 Ko au total).
- Build vert : `scripts/q.sh philfa-raw-skills-build node scripts/build-site.mjs sites/philfa-raw-skills` → `dist/philfa/raw-skills/`. `verifier-livraison.mjs` (R19) : ✓ (images servies en AVIF/WebP, repli WebP).

## Fait en phase 2 (27/12/2026)
- Skills Emil Kowalski téléchargées (`emilkowalski/skills` @ 3ee2f06, dans `~/.claude/skills/`) : courbes `--ease-out` (0.23, 1, 0.32, 1) et `--ease-in-out` (0.77, 0, 0.175, 1), jamais `transition: all`, jamais `scale(0)`, `:active` à 0,97, stagger non uniforme (choreograph), une entrée par conteneur.
- **R10 mouvement** (`src/styles/site.css`, section « Mouvement », + `src/scripts/mouvement.ts`) :
  - séquence d'entrée (chargement direct) : la photo s'ouvre depuis son coin (clip-path, 950 ms), la plaque se pose de biais (780 ms), le sceau frappe en dernier (460 ms à 700 ms) ; plaques des pages intérieures et leurs photos idem ; désactivée à l'arrivée par transition (`pagereveal` → `html.vt-arrivee`) ;
  - révélation au défilement liée à l'objet : `[data-pose]` (plaques menu du moment, vedette, frise, plan) se posent une fois par IntersectionObserver ; les 6 sceaux de l'affiche frappent l'un après l'autre (délais 0/80/145/195/235/265 ms) ;
  - interaction signature « coup de tampon » : survol (pointeur fin) ou toucher d'un classique (affiche, plats signature de la carte, plaque du héros) → le sceau tamponne (520 ms), le nom glisse de 0,4 rem ;
  - transition de page à élément partagé : `view-transition-name: plaque-titre` sur la plaque du h1 de chaque page (`@view-transition { navigation: auto }`), groupe 560 ms avec fond olive et rayon de plaque, ancien texte sorti en 170 ms, nouveau entré après 300 ms : jamais deux textes superposés ; en-tête figé (`entete`) ;
  - survols à 2 propriétés au moins sur tous les liens : liens texte (épaisseur + décalage du soulignement), nav (couleur + translateY), logo (rotation + opacité), distinction, index de carte, pied (couleur + padding du filet), flèches externes (↗ translate) ; boutons (rotation, rayon, fond) + `:active` ; pied KYW intact. Contrôle Playwright à 1440 sur infos + pied : 19 liens, aucun faible (le « 081 22 61 11 » signalé par la boucle est un faux positif, vérifié un à un).
  - reduced motion : `html.motion` n'est jamais posé, toutes les animations et transitions coupées ; mesuré : 0 plaque à opacité 0.
- **R16** : index de carte suivi (rubrique lue en `aria-current`, défilement horizontal de l'index en mobile). Brasserie avec réservation, pas de commande : **pas de CTA collant mobile** (hypothèse notée).
- **R17** : à 390×844, logo (non compressible, `flex: none`), photo, h1 (bas à 629 px) et « Réserver une table » (bas à 732 px) dans le premier écran ; nav mobile « Infos » court (« et accès » masqué < 600 px), barre défilante avec fondu d'indice qui disparaît au bout.
- Corrections : débordement horizontal de la carte à 390 (989 px : grille `minmax(0, 1fr)` sur `.carte`, `.carte__rubriques`, `dl` du menu), `overflow-x: clip` sur html/body (plaques inclinées), vignette de la carte à 250 px (R18 : h1 à 468 px à 1440, maison 498, infos 361, 404 398). R4 : h1 accueil 120 px à 1440.
- **R19** : `verifier-livraison.mjs` contrôle en plus la taille réelle d'og.png (1200×630), la 404 de marque et la présence d'une seule plaque de titre partagée par page ; build + vérification verts.

## Reste (phase 3)
- Shoot complet (agent captures), puis CONTROLE.md (tableau R1 à R20 avec preuves) et relecture R20.
- À regarder sur captures : premier écran 1440×900 (R3, vides), transition image par image (les captures Playwright de la transition sont peu fiables en headless : les images 90/200/330/480 ms ne montrent pas de superposition), état « posé » des plaques sur les captures pleine page (le shoot doit défiler à la molette pour déclencher l'IntersectionObserver).
- Skills Refero, web-typography, Modern Web Guidance non téléchargées (budget) : non appliquées.

## Reste de la phase 1 (historique)
- **Aucune capture ni QA navigateur faite** : vérifier R3 (premier écran 1440×900 : scène plaque + photo, vides), R4 (h1 accueil ≥ 88 px : `--t-display` vaut ~7,5 rem à 1440, à mesurer), R17 (390×844 : photo 46svh + plaque remontée ; vérifier que le bouton Réserver tient dans le premier écran), R18, débordements à 390 (nom de plat long + prix, liste d'affiche).
- R10 mouvement : séquence d'entrée (plaque qui se pose en rotation), révélation au défilement des plaques, interaction signature (sceau), transition de page avec `view-transition-name` sur la plaque du h1, survols (déjà 2 propriétés sur boutons, liens, nav, pied : à mesurer), reduced-motion.
- Index de carte : suivi de lecture (rubrique active) en JS progressif.
- Skills non téléchargées en phase 1 (budget de réponses) : Refero, web-typography, Modern Web Guidance, Emil Kowalski ; à appliquer en phase 2.
- CONTROLE.md (tableau R1 à R20) et relecture R20 : phase 3.
- Relire l'en-tête mobile : 4 liens dans la nav défilante + logo (vérifier l'indice de défilement R17).

## Décisions et hypothèses
- Concept : « PhilFa signe sa façade d'une plaque verte posée de biais et d'un sceau de couverts ; le site est fait de ces plaques. »
- Accent unique : jaune « Fa » #F2BD2F (jamais en texte sur crème). Fonds : crème, olive (+ olive sombre en variante de bande), anthracite.
- Photos sans plat : stratégie R7 typographique (liste d'affiche à sceaux). 06, 10, 11 écartées ; 09 (400 px) en petit sur le plan ; 02 sur la 404.
- Horaires identiques du mardi au samedi → phrase, pas de tableau ni de statut ouvert/fermé (R14, R15).
- Reconduction Gault&Millau 2027 (« à confirmer ») et notes d'avis non vérifiées : omises. Titre L'Avenir nettoyé de sa parenthèse de méthode ; seul le média et la date sont affichés.
- Capacité (55 + 20) et services (terrasse, air conditionné) : tirés de donnees.json (`manques`, `site_actuel_analyse`).
- En-tête : « Réserver » en lien de nav (même style que les autres commandes) ; une seule action pleine par écran dans le contenu.
- Le texte de la frise reste neutre (« ouvre ses portes », « rénovée et repensée ») : aucune anecdote inventée.
