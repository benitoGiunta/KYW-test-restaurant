# Jury 2 : gabarits/avocats-d11 (d11 « Panneau de roulage »)

Estimation, sans lien avec Awwwards. **Auto-évaluation** : la session n'a pas d'outil Agent, donc pas de critique neuf
en sous-agent. Les notes viennent des seules preuves (captures et mesures), sans lecture du code source ni des jurys
précédents. Le pitch de la direction a été lu avant les captures : la note n'est donc pas pleinement aveugle.
Preuves : 3 pages du crawl (`.shots-avocats-d11-jury2/` : accueil, `/matieres/`, 404 racine) et 2 pages ajoutées par
capture ciblée, serveur port 4521 (`.shots-avocats-d11-jury2b/message/` = `/message/tribunal-de-police/`,
`.shots-avocats-d11-jury2b/p404/` = `/404.html` du gabarit), audit `.logs/avocats-d11-jury2-audit.log` (17 pages),
23/12/2026.

**L'idée telle que lue :** un panneau routier à messages variables (lettres de points jaunes sur fond noir) fait défiler
les situations pénales et de roulage d'un cabinet namurois ; on arrête un message pour ouvrir sa page (situation,
question, qui appeler), et l'appel au cabinet reste toujours à portée.
**Note pondérée stricte : 7,65** (0,4 Design + 0,3 Usabilité + 0,2 Créativité + 0,1 Contenu)
**Estimation jury : environ 8,8** (stricte + 1,1, `calibration.md`)
**Bande, depuis l'estimation :** zone Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,5 | `home/d-01-hero` : le panneau à points tient seul comme affiche, condensée géante, un seul accent jaune. Système tenu partout : `home/d-03` (aplat jaune « VICTIME ? »), `home/d-05` (Honoraires sur papier clair), `p404/d-01` (« SENS INTERDIT » sur le panneau), survols en une voix (`hover-home` : CTA jaune qui se remplit de blanc, lignes de liste jaunes + flèche + filet). Retenu sous 8 : `gabarits-item/d-04`/`d-05`, longues colonnes de texte gris sur noir avec un tiers gauche vide ; `home/d-01`, bande morte de ~140 px sous le panneau à 1440 × 900 ; rangée de pastilles et boutons sous le panneau qui lit comme un carrousel ; `home/d-07` « Mercredi / : à bureau fermé » coupé avant les deux-points. |
| Usabilité (30 %) | 8 | Appel permanent : en-tête desktop et barre basse fixe « Appeler 081 23 08 13 / Rendez-vous » sur toutes les captures `m-*`. LCP mobile throttlé 1,2 s, CLS 0, 60 fps partout (`report.json`), 0 violation axe sérieuse sur les pages du gabarit, focus visible sur tous les arrêts, lien d'évitement « Aller au contenu » en premier arrêt (`keyboard.stops[0]`, le détecteur `skipLinkFirst` le manque), réduit : `moving false`, `hiddenText 0`. Panneau avec Pause et flèches. Aucune cible primaire dans `noHoverChange`. |
| Créativité (20 %) | 7,5 | Idée propre au roulage et au pénal, portée par le héros de chaque page (`gabarits-item/d-01` « TOUTES LES MATIÈRES », `message/d-01`) et la 404 (« SENS INTERDIT »). Sous 8 : passé le héros, le site redevient des listes et des colonnes classiques (`home/d-04` à `d-06`, `gabarits-item/d-02` à `d-06`), le concept ne pilote pas la mise en page des sections. |
| Contenu (10 %) | 7,5 | Textes du cabinet réels et précis (matières, honoraires 125 € HTVA, frais, déontologie AVOCATS.BE), portraits réels, mentions `EXEMPLE` sur les étapes du premier rendez-vous (`home/d-06`). Sous 8 : `message/d-02`, le bloc « LA QUESTION » n'apporte pas de réponse (il enchaîne deux autres questions) ; « Qui vous défend : le cabinet. » répété 3 fois (audit) ; « Ouvrir la page de ce message » répété 9 fois. |

| Développeur | Note | Preuve |
|---|---|---|
| Semantics/SEO | 7,5 | 0 FAIL ; un h1 par page ; 3 titres > 70 caractères (`/message/accident-de-la-route/`, `/tribunal-correctionnel/`, `/detention-preventive/`) ; robots/sitemap signalés absents à la racine servie (ils existent dans le dossier du gabarit). |
| Animations/Transitions | 7,5 | `home/d-90-a..c` : fondu par le noir puis le panneau s'allume ; `idleMotion true` (le panneau tourne au repos) ; survols remplis, pas de simple changement de couleur sur les CTA. |
| Accessibilité | 8 | 0 sérieuse sur accueil, matières, message, 404 du gabarit ; focus visible ; lien d'évitement présent ; rien ne bouge en réduit. |
| WPO | 9 | LCP mobile 1,06 à 1,22 s, CLS 0, pas de loader, page la plus lourde ~259 Ko. |
| Responsive | 8,5 | Pas de débordement, 0 petite cible sur les pages du gabarit, barre d'appel au pouce (`m-01` à `m-06`). |
| Markup/Meta-data | 8 | 0 FAIL d'audit ; `noindex`, mention « Maquette KYW » et `kyw-signature` présents sur toutes les pages contrôlées. |

## Lecture étalon (jaszczuk, `reference_etalon`)

Planche : `gabarits/avocats-d11/etalon-jury2.png` (gauche `home/d-01-hero`, droite
`data/portfolio-avocats/captures/jaszczuk/desktop-haut.png`).

**Verdict : `proche`.** Ce que l'étalon demande à égaler est là : condensée géante sur fond sombre, un seul accent de
couleur, appel toujours visible ; l'objet unique (le panneau) remplace les lignes, la pilule et les gommettes, et il
est plus identifiable en vignette que le titre de jaszczuk. Ce qui manque pour `egal` : jaszczuk compose son héros
avec une lumière et une profondeur (halo radial, chiffres en marge, bloc de texte d'accroche aligné sous le titre),
alors que le héros d11 est un rectangle centré suivi d'une rangée de commandes et d'une bande vide ; le soin du détail
autour du panneau (commandes, bas d'écran) est moindre.

## Lecture métier

- **Parcours principal V3 (appeler tout de suite)** : trouvable en moins de 3 s et à 1 clic depuis chaque page
  contrôlée : bouton jaune « Appeler le cabinet · 081 23 08 13 » dans l'en-tête desktop, barre basse fixe sur mobile,
  aussi sur la page message et la 404 du gabarit ; `tel:+3281230813` dans toutes les pages construites.
- **Parcours essentiels V1 et V2** : « Rendez-vous » à 1 clic (en-tête et barre mobile) ; `/rendez-vous/` porte un
  formulaire qualifiant (vous êtes, matière, urgence, date d'audience, partie adverse pour les conflits d'intérêts,
  protection juridique, situation, disponibilités).
- **Contenus obligatoires** : matières avec situations concrètes et avocats référents, avocats (7, portraits réels du
  client), honoraires et frais (taux, forfait, frais, TVA, indemnité de procédure, aide juridique), premier
  rendez-vous, contact et horaires, mentions déontologiques (Barreau de Namur, AVOCATS.BE) : tous présents.
- **Données d'exemple** : marquées `EXEMPLE` là où elles s'affichent (étapes du premier rendez-vous, `home/d-06`) ;
  « Prix non publié » pour le forfait plutôt qu'un prix inventé. Rien d'inventé non marqué relevé.

## Corrections, les plus rentables d'abord

1. **F2 · contenu** — `message/d-02` : « LA QUESTION » ne donne pas de réponse, alors que le panneau promet « lire la
   question et la réponse publiées ». Mettre sous la question la réponse publiée par le cabinet (deux à quatre phrases
   tirées de son site), ou renommer le bloc pour ce qu'il est.
2. **F2 · design** — `gabarits-item/d-04`, `d-05` : sur `/matieres/`, de longues colonnes de texte avec le tiers gauche
   vide sur plusieurs écrans. Épingler le titre de la matière à gauche pendant sa lecture (ou y poser l'index des
   questions de la matière) pour que la colonne vide travaille.
3. **F2 · design** — `home/d-01-hero` : à 1440 × 900, bande morte d'environ 140 px sous les boutons ; caler le héros sur
   la hauteur d'écran (panneau plus haut ou boutons en bas de l'écran) et alléger la rangée de pastilles et de
   commandes qui lit comme un carrousel.
4. **F3 · creativite** — `home/d-04` à `d-06` : le panneau disparaît après le héros ; reprendre un rappel du langage à
   points (titre de section ou séparateur) dans une ou deux sections pour que le concept tienne la page.
5. **F3 · contenu** — audit : « Qui vous défend : le cabinet. » (3×) et « Ouvrir la page de ce message » (9×) ;
   varier ou nommer l'avocat référent, donner un libellé propre à chaque lien.
6. **F3 · technique** — audit : raccourcir sous 70 caractères les titres de `/message/accident-de-la-route/`,
   `/message/tribunal-correctionnel/`, `/message/detention-preventive/`.
7. **F3 · design** — `home/d-07` : « Mercredi / : à bureau fermé » coupé avant les deux-points ; insécable avant « : »
   ou présentation en deux colonnes comme dans le pied de page.
8. **F3 · technique (hors gabarit)** — une URL inexistante sous `/gabarits/avocats-d11/` sert la 404 racine de la
   collection (« maquettes de sites de restaurants namurois », 2 contrastes axe sérieux, `404/d-01-hero`) au lieu de la
   404 « SENS INTERDIT » du gabarit. À traiter au niveau de la collection, pas dans ce gabarit.

## Mesuré

LCP mobile throttlé 1 220 ms (accueil), 1 200 ms (matières), 1 060 ms (message) ; CLS 0 partout ; pas de loader ;
FPS défilement 59 à 61 ; 0 violation axe sérieuse sur les pages du gabarit (2 `color-contrast` sur la 404 racine) ;
aucun débordement ; `noHoverChange` vide sur les pages du gabarit ; `colorOnly` : panneau (filet jaune) et CTA d'appel
(remplissage blanc vérifié sur `h-04`, vrai traitement) ; `idleMotion` true à l'accueil ; audit 0 FAIL, 22 WARN.
Non noté : ce que des images fixes ne montrent pas (sensation du mouvement du panneau).

## Verdict

Estimation jury environ 8,8 ≥ seuil 8 ; étalon `proche` ; 0 F0, 0 F1. **Verdict : `ACCEPTE`.**
