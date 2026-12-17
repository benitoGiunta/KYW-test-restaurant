# QA revue 1 — casa-mia-vedrin / portfolio

Faits extraits des `report.json` et de l'audit. Aucune analyse de design. Serveur local `dist/` sur le port 4501, build sans erreur (exit 0, 7 pages Astro).

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/casa-mia-vedrin/portfolio/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue1/home/planche.png` |
| Carte `/carte/` (dossier `casa-mia-vedrin-item`) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue1/casa-mia-vedrin-item/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue1/casa-mia-vedrin-item/planche.png` |
| Page introuvable (URL inexistante, sonde 404) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-revue1/404/planche.png` |

Remarques sur la capture : `shoot.mjs --crawl --nav` a photographié 3 pages (home, carte, 404). L'audit a crawlé 6 pages (home, carte, histoire, sur-place, traiteur, reservation). Les pages histoire, sur-place, traiteur et reservation n'ont pas de capture. La planche a été produite par `planche.py` avec ses largeurs par défaut (1920 px de large) : les options `--colonnes` et `--largeur` n'étaient pas reconnues et ont été ignorées.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 27 contrastes « à vérifier ») | 0 (serious 0 ; 17 contrastes « à vérifier ») | 1 : `color-contrast` (serious), 2 nœuds, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis |
| LCP desktop | 128 ms (`p.hero__slogan`) | 96 ms | 36 ms |
| CLS desktop | 0,021 | 0,007 | 0 |
| LCP mobile (throttled) | 2160 ms (`img`) | 1136 ms | 244 ms |
| CLS mobile | 0,006 | 0,003 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments hors champ (offenders) desktop | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |
| Clavier : lien d'évitement en premier (`skipLinkFirst`) | false (le 1er arrêt est « Aller au contenu ») | false | false |
| Titre | « Casa Mia \| Pizzeria à Vedrin » | « La carte \| Casa Mia » | « Page introuvable · KYW » |

Autres faits relevés : sur l'accueil, la navigation vers la carte est OK (`/carte/`, titre « La carte | Casa Mia »). Défilement : 58 ips, pire trame 33 ms (desktop) ; 60 ips (mobile).

## Audit (audit.mjs sur l'accueil)

- FAIL : 0
- WARN : 10

Détail des WARN :
- « sentence repeated 2x » sur `/`, `/carte/`, `/histoire/`, `/sur-place/`, `/traiteur/`, `/reservation/` : « Horaires du jour Service du soir du mercredi au dimanche Rue de la Sit… » (6 WARN).
- « sentence repeated 2x » sur `/reservation/` : « 12:00 à 13:30, 18:00 à 22:00 » (1 WARN) et sur `/` : même phrase (1 WARN).
- `site` : pas de `robots.txt` (1 WARN).
- `site` : pas de `sitemap` (1 WARN).

Poids de la page la plus lourde (`/`) : ~675 Ko ; HTML 7, JS 74 (gz), CSS 7 (gz), polices 69, images 517.

## Hors périmètre, à noter

- Le dépôt a des modifications non commitées qui ne viennent pas de cette passe : `data/suivi.html` et `dist/suivi/index.html`. Rien n'a été commité ni modifié dans les sources du site.
- Le serveur local (PID 21768) est arrêté.
