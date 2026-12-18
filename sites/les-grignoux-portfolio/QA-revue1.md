# QA revue 1 : les-grignoux, variante portfolio

Faits seulement (captures, report.json, audit). Aucun avis de design. Build : `dist/les-grignoux/portfolio/` (7 pages, exit 0). Serveur local : port 4501, arrêté après captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/les-grignoux/portfolio/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-revue1/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-revue1/les-grignoux-item/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-revue1/les-grignoux-item/planche.png` |
| 404 (page absente, URL `__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-portfolio-revue1/404/planche.png` |

Remarque d'outil : `scripts/planche.py` ignore les options `--colonnes 4 --largeur 480` (il les lit comme des images : messages « ignoré 4 » et « ignoré 480 »). Les planches sortent quand même en 1920 px de large (4 colonnes de 480 px) avec 19 images chacune.

Crawl : 6 pages trouvées (accueil, carte, histoire, terrasse, cinéma, venir). Pages shootées : 3 (accueil, carte, 404). Le shoot a crawlé les 6 pages mais n'a capturé que ces 3 dossiers.

## Chiffres par page

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrast à vérifier 24) | 0 (serious 0, contrast à vérifier 15) | 1 : `color-contrast`, serious, x2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0,003 | 0,002 / 0,001 | 0 / 0 |
| LCP desktop / mobile (ms) | 136 / 1064 (élément `span`) | 56 / 1064 (élément `p.lead`) | 40 / 212 (élément `p`) |
| Chargement desktop / mobile (ms) | 118 / 2926 | 63 / 2028 | 22 / 397 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 60 / 60 (pire frame 17 ms) | 60 / 60 (17 ms) | 61 / 61 (17 ms) |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier arrêt | non | non | non |
| Clavier : focus bloqué | non | non | non |

Notes : le FPS desktop est mesuré sur GPU logiciel headless (plancher, pas mesure matérielle). Le mobile est sous ralentissement CPU 4x et 4G lente.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 10 WARN**. Journal : `/home/user/KYW-test-restaurant/.logs/les-grignoux-portfolio-revue1-audit.log`.

Les 10 WARN :
- Répétition de phrase « Horaires du jour Ouvert 7 jours sur 7 Place Xavier Neujean 12, 4000 Li… » : 2x sur `/`, `/carte/`, `/histoire/`, `/terrasse/`, `/cinema/`, `/venir/` (6 WARN).
- Répétition de « 11:00 à 23:00 cuisine 12:00 à 21:00 » : 3x sur `/` et 3x sur `/venir/` (2 WARN).
- Site : pas de `robots.txt` (1 WARN).
- Site : pas de `sitemap` (1 WARN).

Note : le sitemap est pourtant généré par Astro (`sitemap-index.xml` dans le build, cf. journal de build). L'audit ne le voit pas à la racine.

## Erreurs
Aucune erreur de build, aucune erreur console, aucune requête en échec, aucun FAIL d'audit.
