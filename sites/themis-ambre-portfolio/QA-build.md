# QA build — themis-ambre-portfolio (variante portfolio, passe build, avocat-v1)

Source : `dist/themis-ambre/portfolio/` servi en local (port 4501), `/themis-ambre/portfolio/`.
Build : `scripts/build-site.mjs`, exit 0, 16 pages. Journal : `.logs/themis-ambre-portfolio-build-build.log`.
Captures : `.shots-themis-ambre-portfolio-build/<page>/` (report.json + PNG). Audit : `.logs/themis-ambre-portfolio-build-audit.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/themis-ambre/portfolio/`) | `.shots-themis-ambre-portfolio-build/home/` | `.shots-themis-ambre-portfolio-build/home/planche.png` |
| Matières (`/themis-ambre/portfolio/matieres/`) | `.shots-themis-ambre-portfolio-build/themis-ambre-item/` | `.shots-themis-ambre-portfolio-build/themis-ambre-item/planche.png` |
| Page 404 (URL inexistante, capturée par `--crawl`) | `.shots-themis-ambre-portfolio-build/404/` | `.shots-themis-ambre-portfolio-build/404/planche.png` |

Les planches ont été générées avec `scripts/planche.py` (19 images chacune, 1920 × 5280 px). Les options `--colonnes 4 --largeur 480` ont été lues comme des fichiers et ignorées (« ignoré 4 », « ignoré 480 ») ; le résultat fait 4 colonnes de 480 px, donc la mise en page voulue est obtenue.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste « à vérifier » (axe) | 113 | 54 | 0 |
| LCP desktop (ms) / élément | 92 / h1 | 68 / h1 | 28 / p |
| LCP mobile (ms) / élément | 904 / p | 892 / h1 | 208 / p |
| CLS desktop / mobile | 0 / 0 | 0 / 0,001 | 0 / 0 |
| Chargement desktop / mobile (ms) | 107 / 2761 | 77 / 2063 | 12 / 396 |
| FPS scroll desktop (pire trame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop | 8 (liens « § 1 » à « § 5», 17 × 22) | 0 | 1 (« la page d'accueil », 128 × 20) |
| Cibles tactiles petites mobile | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Éléments WebGL (desktop / mobile) | absent / absent | absent / absent | absent / absent |
| Mouvement en réduit-motion | non | non | non |
| Texte caché en réduit-motion | 0 | 0 | 0 |
| Mouvement d'idle | non | non | non |
| Lien de saut (skip link) en premier | non | non | non |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non |
| Survol sans changement visuel | 0 | 1 (« Matières », h-04) | 2 (h-01, h-02) |
| Survol couleur seule | 1 (« Droit des sociétés… », h-07) | 0 | 0 |
| Cibles recouvertes | 0 | 0 | 0 |
| Curseur suiveur | oui | oui | non |
| Titre `<title>` | « Themisambre \| Avocats à Namur » | « Matières \| Themisambre » | « Page introuvable · KYW » |
| Hauteur de page desktop / mobile (px) | 3664 / 5203 | 1638 / 1873 | 900 / 844 |

Violation axe 404 : `color-contrast` (serious), `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 requis.

Notes du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, non mesure matérielle) ; les chiffres mobiles sont à 4× de ralentissement CPU et connexion 4G lente.

Navigation (`nav`) : le clic sur le lien Matières depuis l'accueil mène à `/themis-ambre/portfolio/matieres/` ; le retour mène à l'accueil.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 4
  - `/themis-ambre/portfolio/` : phrase répétée 4 fois, « § 1 § 2 § 3 § 4 § 5 »
  - `/themis-ambre/portfolio/mentions/` : méta-description de 48 caractères (cible 50 à 160)
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
