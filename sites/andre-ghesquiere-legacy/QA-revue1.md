# QA revue 1 : andre-ghesquiere-legacy (captures, faits)

Build : `dist/andre-ghesquiere/legacy/` (exit 0). Serveur local port 5437, arrêté après capture.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/andre-ghesquiere/legacy/` | `.shots-andre-ghesquiere-legacy-revue1/home/` | `.shots-andre-ghesquiere-legacy-revue1/home/planche.png` |
| Mentions légales `/andre-ghesquiere/legacy/mentions-legales/` | `.shots-andre-ghesquiere-legacy-revue1/andre-ghesquiere-item/` | `.shots-andre-ghesquiere-legacy-revue1/andre-ghesquiere-item/planche.png` |
| 404 du site `/andre-ghesquiere/legacy/404.html` | `.shots-andre-ghesquiere-legacy-revue1/404-site/` | `.shots-andre-ghesquiere-legacy-revue1/404-site/planche.png` |

La 404 de la racine de `dist/` (`.shots-andre-ghesquiere-legacy-revue1/404/`) n'est pas celle du site et n'est pas comptée.

Pages du site non capturées par le crawl : aucune. Le crawl a trouvé 2 pages (accueil, mentions légales) ; la 404 du site a été capturée à part.

## Chiffres par page (report.json)

| Mesure | Accueil | Mentions légales | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious, 0 contrast à revoir) | 0 (0 serious, 0 contrast à revoir) | 0 (0 serious, 0 contrast à revoir) |
| LCP desktop (ms) | 124 (h1#titre) | 56 (p) | 56 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, throttled) | 2132 (img) | 728 (p) | 692 |
| CLS mobile | 0.001 | 0.001 | 0.022 |
| Débordement horizontal | non (desktop et mobile) | non (desktop et mobile) | non |
| Cibles tactiles petites | 0 (desktop et mobile) | 0 (desktop et mobile) | non relevé |
| Éléments cachés (texte) | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus absent | 0 | 0 | 0 |
| Clavier : piège | non | non | non |
| Clavier : `skipLinkFirst` | false (1er arrêt : « Aller au contenu ») | false (1er arrêt : « Aller au contenu ») | false |
| Mouvement en réduit | aucun texte caché, pas de mouvement | idem | idem |

FPS de défilement : 60 (desktop, valeur plancher headless) ; mobile 61.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 4
  - `/andre-ghesquiere/legacy/` : `twitter:card` absent
  - `/andre-ghesquiere/legacy/mentions-legales/` : `twitter:card` absent
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

## Contrôle métier (controle-metier.sh andre-ghesquiere legacy)

Aucune ligne ALERTE, « à juger » ni « montant sur ». Lignes recopiées :

- 2 pages
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- 404 du site : dist/andre-ghesquiere/legacy/404.html

## Notes de méthode

- Première tentative de capture de la 404 du site : échec `ERR_CONNECTION_REFUSED` (serveur arrêté trop tôt). Recapturée avec un serveur relancé : OK. La planche de la 404 du site a été refaite après cette recapture.
- `scripts/planche.py` : les options `--colonnes` et `--largeur` ne sont pas reconnues (leurs valeurs sont lues comme fichiers et ignorées, « ignoré 4 », « ignoré 480 »). Les planches sont produites avec la largeur par défaut.
