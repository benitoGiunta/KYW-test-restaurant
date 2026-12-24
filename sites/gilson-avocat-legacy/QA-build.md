# QA build — gilson-avocat-legacy (faits)

Build : `scripts/q.sh gilson-avocat-legacy-build-build node scripts/build-site.mjs sites/gilson-avocat-legacy` : exit 0, 15 pages Astro (dont 404), sitemap créé.
Serveur de contrôle : `serve.mjs dist --port 6172`, PID 5050, arrêté après les captures. Journal : `.logs/gilson-avocat-legacy-serve.log` (1re ligne « serving »).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/gilson-avocat/legacy/` | `.shots-gilson-avocat-legacy-build/home/` | `.shots-gilson-avocat-legacy-build/home/planche.png` (19 images) |
| Compétences `/competences/` (crawl « gilson-avocat-item ») | `.shots-gilson-avocat-legacy-build/gilson-avocat-item/` | `.shots-gilson-avocat-legacy-build/gilson-avocat-item/planche.png` (19 images) |
| 404 du site `/404.html` | `.shots-gilson-avocat-legacy-build/404-site/` (d-00 à d-07, k-01 à k-04 ; pas de m-*, pas de report.json) | `.shots-gilson-avocat-legacy-build/404-site/planche.png` (8 images) |

La 404 racine `.shots-gilson-avocat-legacy-build/404/` est ignorée (restaurants, hors site).

## Chiffres (report.json)

| Mesure | Accueil | Compétences |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0 ; 14 contrastNeedsReview) | 0 (serious 0 ; 0 contrastNeedsReview) |
| LCP desktop | 76 ms (h1#titre), CLS 0 | 48 ms (h1), CLS 0 |
| LCP mobile | 944 ms (h1#titre), CLS 0,072 | 812 ms (h1), CLS 0,072 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments cachés (reduced motion, hiddenText) | 0 | 0 |
| Cibles tactiles trop petites (desktop / mobile) | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non |
| Tab : arrêts | 12 (lien d'évitement « Aller au contenu » en premier) | 12 |
| Mobile : chargement / FPS scroll | 2054 ms / 60 | 1604 ms / 61 |
| Mouvement en reduced motion | non | non |

Hover : les cibles primaires testées ont `react: none` (aucun changement visuel mesuré au survol) sur les deux pages ; détail dans `hover` des report.json.

Hauteur de page desktop : accueil 3623 px, compétences 4149 px.

## Audit (`audit.mjs`)

Sortie : `0 FAIL, 35 WARN` (journal `.logs/gilson-avocat-legacy-build-audit.log`, 39 lignes). Aucune ligne FAIL. Les 35 WARN ne sont pas détaillés ici : à lire dans le journal si besoin (`grep -n WARN`).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh gilson-avocat legacy`)

Exit 0, 14 pages (journal `.logs/gilson-avocat-legacy-build-metier.log`). Sortie complète :

- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- lien 200 https://avocats.be/trouver-une-avocate
- lien 200 https://www.avocats.be/
- code de déontologie lié sur 2 page(s)
- polices tierces : 0
- 404 du site : dist/gilson-avocat/legacy/404.html
- §9 : M)Pension, prépension, revenu garanti aux personnes âgéesAllocatio
- §9 : roit (UCL)Diplôme d’études spécialisées en droit social (ULiège)

Aucune ligne ALERTE, « à juger » ni « montant sur » dans cette sortie. Les deux lignes « §9 » sont telles qu'imprimées par le script (texte tronqué) ; elles ne portent pas les marqueurs attendus.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

Pages construites présentes dans `dist/gilson-avocat/legacy/` :

- `avocats/index.html`
- `avocats/clara-degueldre/index.html`
- `avocats/france-lambinet/index.html`
- `avocats/guillaume-van-de-laer/index.html`
- `avocats/olivier-van-de-laer/index.html`
- `avocats/rita-dortona/index.html`
- `avocats/steve-gilson/index.html`
- `avocats/tessa-lecrit/index.html`
- `contact/index.html`
- `liens/index.html`
- `mentions/index.html`
- `publications/index.html`

Le crawl n'a capturé que l'accueil et `/competences/`. La 404 du site n'a que les captures desktop et clavier.
