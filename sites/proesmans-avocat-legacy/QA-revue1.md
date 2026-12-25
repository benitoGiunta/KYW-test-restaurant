# QA revue 1 : proesmans-avocat / legacy (avocat-v2)

Build : `dist/proesmans-avocat/legacy/` (3 pages : index, mentions-legales, 404). Serveur de capture : port 5487, arrêté après la capture.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/proesmans-avocat/legacy/`) | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue1/home/planche.png` |
| Mentions légales (`mentions-legales/`) | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue1/proesmans-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue1/proesmans-avocat-item/planche.png` |
| 404 du site (`404.html`) | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-proesmans-avocat-legacy-revue1/404-site/planche.png` |

Le dossier `404/` (racine de `dist/`, restaurants) n'est pas celui du site : ignoré.

Pages non capturées par le crawl : aucune. Le crawl a trouvé 2 pages (accueil, mentions-legales) ; la 404 du site a été capturée à part.

## Chiffres (report.json)

| Indicateur | Accueil | Mentions légales | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 0 (serious 0) |
| Contraste à revoir (axe) | 2 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 92 (img) | 64 (h1) | 64 (p.pied__bloc) |
| LCP mobile (ms, élément) | 1328 (img) | 828 (p) | 796 (p.pied__bloc) |
| Chargement desktop / mobile (ms) | 71 / 1316 | 44 / 929 | 45 / 899 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (mouvement réduit) | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 61 / 60 | 60 / 60 |
| Clavier : bloqué | non | non | non |
| Clavier : focus invisible | 1 (lien courriel `jean.proesmans@proesavo.com`) | 0 | 0 |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Survol : changement couleur seul | 3 (h-01 « Écrire au cabinet », h-03 « Proesmans Avocats », h-04 « Le cabinet ») | voir report | voir report |

Accueil : la page n'est pas en mouvement en mouvement réduit (`reduced.moving` = false).

## Audit (audit.mjs)

- Résultat : 0 FAIL, 7 WARN.
- WARN :
  - accueil : pas de lien canonique ;
  - accueil : `twitter:card` absent ;
  - mentions-legales : pas de lien canonique ;
  - mentions-legales : `twitter:card` absent ;
  - mentions-legales : phrase répétée 2 fois (« Proesmans Avocats, cabinet d’avocats, Rue des Cognassiers 1, 5020 Namu… ») ;
  - site : pas de `robots.txt` ;
  - site : pas de `sitemap`.

## Contrôle métier (controle-metier.sh)

Sortie complète (7 lignes) : aucune ligne ALERTE, « à juger » ou « montant sur ».

- 2 pages.
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- lien 200 https://avocats.be/trouver-une-avocate
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : `dist/proesmans-avocat/legacy/404.html`

## Notes de méthode

- FPS desktop mesuré en headless (logiciel) : plancher, pas une mesure matérielle.
- Mobile : ralentissement CPU 4x, 4G lente.
