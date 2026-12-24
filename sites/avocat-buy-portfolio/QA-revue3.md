# QA revue 3 : avocat-buy, portfolio (faits)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 19 pages, sortie `dist/avocat-buy/portfolio/`.
Serveur local : port 4501 (arrêté après contrôle).
Captures : `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue3/`
Journal de capture : `/home/user/KYW-test-restaurant/.logs/avocat-buy-portfolio-revue3-shoot.log`

Note : `shoot.mjs --crawl` n'a produit des dossiers que pour 3 pages (home, `avocat-buy-item` = `/matieres/`, `404`). L'audit a crawlé 18 pages. Les 15 autres pages n'ont pas de capture ni de report.json.
Note : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (ignorés) ; les planches ont été produites à la taille par défaut (1920 x 5280 px, 19 vignettes).

## Pages

### home (`/avocat-buy/portfolio/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue3/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue3/home/planche.png`
- Console / réseau : 2 erreurs en mobile, `net::ERR_CONNECTION_REFUSED` sur `photos/entretien-document.webp` et `kyw/kyw-signature-720.webp` (2 requêtes en échec).
- Axe : 0 violation, 0 serious ; 137 nœuds « contrast needs review ».
- CLS : desktop 0 ; mobile 0.
- LCP : desktop 100 ms (img) ; mobile 2052 ms (img).
- Débordement horizontal : non (desktop et mobile).
- Cibles tactiles trop petites : 0 (desktop et mobile).
- Éléments en débordement (offenders) : 0 (desktop et mobile).
- Clavier : 12 arrêts ; lien d'évitement en premier : non ; focus invisible : 0 ; focus sans indicateur visible : 0 ; piège : non.
- Mouvement réduit : texte masqué 0 ; mouvement persistant : non.

### avocat-buy-item (`/avocat-buy/portfolio/matieres/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue3/avocat-buy-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue3/avocat-buy-item/planche.png`
- Console / réseau : 0 erreur, 0 requête en échec.
- Axe : 0 violation, 0 serious ; 59 nœuds « contrast needs review ».
- CLS : desktop 0 ; mobile 0.001.
- LCP : desktop 68 ms (h1) ; mobile 912 ms (span.ligne__detail).
- Débordement horizontal : non (desktop et mobile).
- Cibles tactiles trop petites : 0 (desktop et mobile).
- Éléments en débordement : 0 (desktop et mobile).
- Clavier : 12 arrêts ; lien d'évitement en premier : non ; focus invisible : 0 ; focus sans indicateur visible : 0 ; piège : non.
- Mouvement réduit : texte masqué 0 ; mouvement persistant : non.

### 404 (`/__shoot-missing-page-…`, page d'erreur)
- Dossier : `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue3/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue3/404/planche.png`
- Console / réseau : 0 erreur, 0 requête en échec.
- Axe : 1 violation, 1 serious : `color-contrast`, 2 nœuds (élément « la page d'accueil », 128 x 20 px).
- CLS : 0 (desktop et mobile). LCP : desktop 24 ms ; mobile 204 ms (p).
- Débordement horizontal : non. Cibles tactiles trop petites : 1 (« la page d'accueil », 128 x 20 px, desktop et mobile).
- Clavier : 3 arrêts ; focus sorti de la page au second Tab ; piège : non.

## Audit (`audit.mjs`, 18 pages crawlées)
- Résultat : 0 FAIL, 5 WARN.
- WARN :
  - `/avocat-buy/portfolio/` : phrase répétée 2 fois (« TVA de 21 % en sus ; frais et débours comptés séparément ; facturation »).
  - `/avocat-buy/portfolio/honoraires/` : même phrase répétée 2 fois.
  - `/avocat-buy/portfolio/publications/` : 12 tirets cadratins ou demi-cadratins dans le texte visible.
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
- Poids de la page la plus lourde (`/avocat-buy/portfolio/`) : environ 311 Ko.

## Non vérifié
- 15 pages sur 18 : pas de capture ni de report.json (voir note ci-dessus).
- Le FPS desktop est mesuré en headless sur GPU logiciel (plancher, non représentatif).
