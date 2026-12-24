# Leçons · portfolio-jury (appel « preuves »)

Dédoublonné le 23/12/2026 pour la v2 (59 leçons → 14). Supprimées car traitées par l'outillage v2 : crawl partiel de
shoot.mjs et 404 racine du dépôt (capture-gabarit lit toutes les routes et la 404 du gabarit), absence d'outil Agent
(le critique est un appel séparé du workflow), ports partagés (ports par slug, serve-gabarit.sh), débordements sous
`overflow-x: clip`, puces, insécables « 00A0 », titres rognés (règles de controle-gabarit.mjs).

- Script Playwright maison : `import { launch } from '/home/user/KYW-test-restaurant/.claude/skills/awwwards/scripts/browser.mjs'` puis `const b = await launch()` ; jamais `chromium.launch()` nu (headless 1248 absent) ni `playwright install`. Chemins de sortie absolus (q.sh écrit à la racine du dépôt).
- Servir le `dist/` de la RACINE du dépôt (liens en `/gabarits/<slug>-<id>/`) ; vérifier `curl -w "%{http_code}"`, pas seulement le code de sortie de curl. Serveur lancé dans une sous-coquille `( … & )` : il meurt à la fin de l'appel Bash ; passer par `scripts/serve-gabarit.sh`.
- Un script de mesure écrit ses résultats page par page (un plantage en fin de script perd tout) ; `timeout` + `.catch` sur chaque survol ou clic.
- Cibles difficiles : boutons d'option `button[value=…]` ; tuiles `label` + radio masquée : `label:visible` + regex insensible à la casse ; menu en `<summary>` : `summary:visible` + `tap()` ; nom avec retour à la ligne : `locator('button', {hasText})` ; élément jamais « stable » (oscillation GSAP) ou SVG qui intercepte : `mouse.click` aux coordonnées.
- Un pointeur resté sur une zone fait apparaître un état de survol sur la capture suivante : le sortir avant de capturer.
- Un défaut intermittent (heros incomplet, tuiles à opacité 0) se prouve sur 6 à 10 chargements en contextes neufs, en comptant les éléments `visibility: hidden` ou d'opacité < 1, dans un sens comme dans l'autre.
- Transition de page ou rideau : captures en rafale (~60 ms) et luminance moyenne par image (PIL `ImageStat`) ; une `@view-transition` se lit dans `document.styleSheets`, pas sur une capture à 150 ms.
- Filtres et onglets : cliquer chaque filtre, attendre 3 s, défiler, capturer la fenêtre, compter les éléments visibles par opacité (pas par display).
- Widget piloté à la molette : 4 crans au-dessus du widget, puis lire `scrollY` et le compteur.
- Héros épinglé : juger la composition sur des cadres de fenêtre à plusieurs positions de molette, pas sur la pleine page (aplat vide trompeur).
- `keyboard.invisibleFocus` ou `noVisibleFocus` sur une case masquée dont le cadre est porté par le `label`, ou sur un lien SVG à contour : faux positif à vérifier par Tab + capture.
- Ouvrir le menu mobile à 390 et comparer ses entrées aux appels à l'action de l'en-tête bureau avant de juger « un clic depuis chaque page » ; un `tel:` dans un `<details>` fermé passe pour visible dans `getBoundingClientRect` : tester `elementFromPoint`.
- Une correction qui vise la vignette n'est faite que si `apercu.png` est postérieur aux sources révisées.
- Pour une valeur visible douteuse, comparer à `client/donnees.json` avant d'en faire un F0 ; une donnée `null` ne se réclame jamais (elle va dans `a-demander-au-client.md`).
- controle-gabarit ne voit pas les mots coupés au milieu dans les titres (police large, `overflow-wrap`) : les mesurer par Range (un mot avec deux `top`) sur h1-h3, toutes les pages, à 1440, 1024 et 360 (24/12/2026).
- Capture puis contrôle d'un gabarit de 21 pages dépassent 10 min dans un seul appel : les lancer dans deux appels séparés (24/12/2026).
- Animations liées au défilement (`animation-timeline: view()`) : les planches « page entière » montrent des listes blanches ; le confirmer en défilant avant d'en faire un défaut, et le signaler au critique dans `planches/INDEX.md` (24/12/2026).
- Machine chargée (jurys parallèles) : capture-gabarit peut prendre 10 min ; la lancer seule en arrière-plan puis controle-gabarit séparément, jamais enchaînés dans un même appel (le contrôle relancé à la main écrit alors le même JSON en parallèle) (24/12/2026).
- `capture-gabarit` complet sous forte charge (load > 70) : ~18 min, au-delà du délai maximal d'un appel : le lancer en arrière-plan. La signature liée au défilement sans épinglage n'est pas captée par les positions 0/50/100 de la page : capturer la course propre de l'élément (24/12/2026). Les mots coupés par césure hors h1-h3 (dos de volets, cartes) se voient seulement sur les planches.
- Lire les titres écrits en dur dans src/pages (h2 de méthode) : un intitulé peut inventer une étape (« visite », « tour de fin de chantier ») que controle-gabarit ne voit pas (24/12/2026).
- Dossier aveugle : la `mobile-haut.png` d'un étalon peut être un préchargeur vide et ses captures portent le badge « Site of the Day » (il trahit l'étalon) : regarder les 8 images, reprendre le mobile en direct après 12 s et masquer le badge (24/12/2026).
- controle-gabarit lancé pendant qu'une capture et d'autres jurys tournent : FAIL `page-pauvre` fantômes (24 mots) ; relancer seul avant de classer (24/12/2026).
- Ne jamais lancer capture-gabarit et controle-gabarit en même temps sur le même port : le contrôle réutilise le serveur de la capture, qui se ferme avant lui (faux FAIL « page-pauvre 24 mots » et « tel-en-tete » sur les dernières routes) (24/12/2026).
