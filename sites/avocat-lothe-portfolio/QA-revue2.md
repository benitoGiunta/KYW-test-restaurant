# QA revue 2 : avocat-lothe, portfolio (avocat-v1)

Build : `scripts/q.sh avocat-lothe-portfolio-revue2-build` exit 0 (14 pages, `dist/avocat-lothe/portfolio/`).
Serveur local : `dist` sur port 4501, arrêté après mesure.
Captures : `/home/user/KYW-test-restaurant/.shots-avocat-lothe-portfolio-revue2/`
Journaux : `.logs/avocat-lothe-portfolio-revue2-{build,shoot,audit}.log`

Le shoot a capturé 3 pages (home, `avocat/`, page 404 de sonde). L'audit a crawlé 13 pages.

## Pages capturées

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/avocat-lothe/portfolio/` | `.shots-avocat-lothe-portfolio-revue2/home/` | `.shots-avocat-lothe-portfolio-revue2/home/planche.png` |
| Matière `/avocat-lothe/portfolio/avocat/` | `.shots-avocat-lothe-portfolio-revue2/avocat-lothe-item/` | `.shots-avocat-lothe-portfolio-revue2/avocat-lothe-item/planche.png` |
| 404 (URL inexistante, sonde) | `.shots-avocat-lothe-portfolio-revue2/404/` | `.shots-avocat-lothe-portfolio-revue2/404/planche.png` |

## Chiffres (report.json)

| Mesure | Accueil | Matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 (0 grave) | 0 (0 grave) | 1 grave : `color-contrast`, 2 nœuds (`.kyw-footer__note`, `span`), #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| Axe : contraste à vérifier | 13 | 7 | 0 |
| LCP desktop | 96 ms | 64 ms | 64 ms |
| LCP mobile (throttle) | 936 ms | 924 ms | 224 ms |
| CLS desktop | 0,009 | 0,001 | 0 |
| CLS mobile | 0,003 | 0,020 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Hauteur page desktop / mobile (px) | 8960 / 10250 | 2734 / 3671 | 900 / 844 |
| FPS scroll desktop (headless) | 58 | 60 | 61 |
| Fin de chargement mobile (ms) | 3993 | 4016 | 2349 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol : cibles sans changement visuel | 1 | 1 | 2 |
| Survol : cibles dont le seul changement est la couleur | 2 | 1 | 0 |

Note de l'outil : mesure FPS desktop faite en headless sur GPU logiciel (plancher, pas une mesure matérielle). Mobile à ralentissement CPU 4x, slow 4G.

## Audit (`audit.mjs`)

- 0 FAIL, 6 WARN.
- WARN répétition de phrase, `/avocat-lothe/portfolio/` : « Pierre Lothe, avocat au barreau de Namur » (2x).
- WARN répétition de phrase, `/avocat-lothe/portfolio/` : « Rendez-vous pour cette matière Lire la matière » (6x).
- WARN répétition de phrase, `/avocat-lothe/portfolio/` : « Droit civil et droit des biens » (2x).
- WARN répétition de phrase, `/avocat-lothe/portfolio/honoraires/` : « Une convention de frais et honoraires est présentée à la signature apr… » (2x).
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Crawl : 13 pages. Page la plus lourde : `/avocat-lothe/portfolio/contact/`, ~305 KB (HTML 3, JS 62 gz, CSS 6 gz, polices 117, images 117).

Remarque : le `robots.txt` et le sitemap sont listés en WARN par l'audit. Le sitemap est généré par le build (`sitemap-index.xml` dans `dist/`) ; le WARN porte sur la racine du site servi, pas sur le build.

## Faits à noter

- Page 404 : seule violation axe grave de l'ensemble (contraste du pied de page KYW, 4,36:1).
- Cible tactile trop petite : 1 sur la page 404 (desktop et mobile), 0 ailleurs.
- Aucune erreur console ni requête en échec sur les trois pages capturées.
