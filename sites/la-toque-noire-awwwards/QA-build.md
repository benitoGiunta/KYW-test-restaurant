# QA build — la-toque-noire / awwwards (phase test, passe build)

Serveur local : `dist/` sur http://127.0.0.1:4502/la-toque-noire/awwwards/ (arrêté après le run).
Build : `scripts/build-site.mjs sites/la-toque-noire-awwwards` terminé, exit 0, 5 pages construites (404, carte, histoire, index, reservation).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| / (home) | /home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-build/home/ | /home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-build/home/planche.png |
| /carte/ | /home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-build/la-toque-noire-item/ | /home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-build/la-toque-noire-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-build/404/ | /home/user/KYW-test-restaurant/.shots-la-toque-noire-awwwards-build/404/planche.png |

Le shoot a produit 3 dossiers de page (home, carte, 404). L'audit a crawlé 4 pages (dont /histoire/ et /reservation/ ne figurent pas dans les dossiers de captures).

## Faits par page (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Contrast à revoir (contrastNeedsReview) | 9 | 16 | 0 |
| LCP desktop (ms) | 92 | 56 | 28 |
| LCP mobile (ms) | 1004 | 1028 | 216 |
| CLS desktop | 0 | 0.003 | 0 |
| CLS mobile | 0 | 0.003 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Offenders (desktop / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll mobile (min frame ms) | 60 (17) | 60 (17) | 61 (17) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : premier arrêt | « Aller au contenu » | « Aller au contenu » | « la page d'accueil » |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : skipLinkFirst | false | false | false |
| Hover : cibles / sans changement / couleur seule | 7 / 0 / 1 (h-04 « +32 81 30 87 05 ») | 7 / 0 / 0 | 2 / 2 (« la page d'accueil », « Réalisé par ») / 0 |
| Mouvement réduit : animation après 1,5 s / texte caché | non / 0 | non / 0 | non / 0 |

## Audit (scripts/audit.mjs)

- 1 FAIL : site, og:image `https://kyw-test-restaurant.vercel.app/la-toque-noire/awwwards/og.png` ne charge pas (image 1200x630 à créer).
- 3 WARN : phrase répétée 2 fois sur /carte/ (« Vins au verre et en pichet ») ; pas de robots.txt ; pas de sitemap.
- Total : 1 FAIL, 3 WARN.

## Journaux

- .logs/la-toque-noire-awwwards-build-build.log, -shoot.log, -audit.log, -ping.log
- .logs/serve-awwwards.log
