# QA revue 1 : wallaw / portfolio (faits, sans analyse de design)

Build : `dist/wallaw/portfolio/` (8 pages, journal `.logs/wallaw-portfolio-revue1-build.log`, exit 0).
Serveur local : port 5795 (arrêté en fin de passe). Crawl : 7 pages (`/wallaw/portfolio/`, `matieres/`, `avocats/`, `cabinet/`, `contact/`, `honoraires/`, `mentions/`).

## Captures et planches

| Page | Dossier de captures | Planche | report.json |
|---|---|---|---|
| Accueil `/wallaw/portfolio/` | `/home/user/KYW-test-restaurant/.shots-wallaw-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-wallaw-portfolio-revue1/home/planche.png` | oui |
| Matières `/wallaw/portfolio/matieres/` | `/home/user/KYW-test-restaurant/.shots-wallaw-portfolio-revue1/wallaw-item/` | `/home/user/KYW-test-restaurant/.shots-wallaw-portfolio-revue1/wallaw-item/planche.png` | oui |
| 404 du site `/wallaw/portfolio/404.html` | `/home/user/KYW-test-restaurant/.shots-wallaw-portfolio-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-wallaw-portfolio-revue1/404-site/planche.png` | non (capture `--hovers 0`, images seules) |

Le dossier `.shots-wallaw-portfolio-revue1/404/` et son entrée de `summary.json` concernent `/__shoot-missing-page-…` à la racine de `dist/` (404 des restaurants, « KYW · Refontes… »). Elle n'est pas la 404 du site : ignorée.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | n.d. |
| Requêtes en échec | 0 | 0 | n.d. |
| Axe, violations sérieuses | 0 (5 « contrast needs review ») | 0 (5 « contrast needs review ») | n.d. (cf. ci-dessous) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | n.d. |
| LCP desktop / mobile (ms) | 188 / 1036 | 68 / 956 | n.d. |
| Débordement horizontal | non | non | n.d. |
| Cibles tactiles < 24 px | 0 | 0 | n.d. |
| Texte masqué (réduction mouvement) | 0 | 0 | n.d. |
| Focus clavier non visible / invisible | 0 / 0 | 0 / 0 | n.d. |
| Piège clavier | non | non | n.d. |
| Survol sans changement | 1 (couleur seule : 3) | 2 (couleur seule : 2) | n.d. |
| FPS desktop / mobile | 60 / 60 | 60 / 59 | n.d. |
| Mouvement au repos | non | non | n.d. |

Notes :
- Accueil : `skipLinkFirst` = false, bien que le premier arrêt clavier soit « Aller au contenu ».
- 404 du site (capture seule, sans report.json) : la passe `summary.json` ne contient pas cette page. Les chiffres ci-dessous viennent de `404-site` uniquement et sont d'un passage distinct (dossier `404/` du site, non celui des restaurants) : hors périmètre.

Le contrôle des pages du site 404 n'a pas produit de report.json ; à refaire sans `--hovers 0` si les chiffres sont requis.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 5 WARN**.
- WARN `/wallaw/portfolio/avocats/` : phrase répétée 4x « Droit de la famille et des personnes » ; répétée 2x « Surendettement et règlement collectif de dettes » ; répétée 2x « Avocate au barreau de Namur-Dinant, inscription en octobre 2022. »
- WARN site : pas de `robots.txt` ; pas de `sitemap`. (Le build produit pourtant `sitemap-index.xml` dans `dist/` : à vérifier.)
- Poids le plus lourd : `/wallaw/portfolio/avocats/` (~198 KB ; 4 HTML, 6 JS gz, 6 CSS gz, polices 95, images 88).

## Contrôle métier (`agents/avocat/v2/controle-metier.sh wallaw portfolio`)

Sortie complète (9 lignes) : aucune ligne ALERTE, « à juger » ou « montant sur ».
- `== wallaw/portfolio : 7 pages`
- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 1 page(s)`
- `polices tierces : 0`
- `404 du site : dist/wallaw/portfolio/404.html`
- Trois lignes `§9 :` (extraits de texte, pas des alertes) : « …ation Diplôme d'études spécialisées en droit international et européen » ; « …pte sa pratique.Sa mission est garantie par l'Ordre professionnel auquel il… » ; « …: son indépendance et son intégrité garantissent l'efficacité de son interventio… ». La dernière contient un caractère de remplacement (�) : encodage à vérifier.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/wallaw/portfolio/avocats/`
- `/wallaw/portfolio/cabinet/`
- `/wallaw/portfolio/contact/`
- `/wallaw/portfolio/honoraires/`
- `/wallaw/portfolio/mentions/`
