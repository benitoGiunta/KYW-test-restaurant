# QA revue2 — gilson-avocat / portfolio (faits, pas d'analyse de design)

Build : `scripts/q.sh gilson-avocat-portfolio-revue2-build` exit 0 (15 pages + 404, `dist/gilson-avocat/portfolio/`).
Serveur : port 6170, journal « serving », PID arrêté après captures.
Crawl : 14 pages, URL de départ `http://127.0.0.1:6170/gilson-avocat/portfolio/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| `/` (home) | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-portfolio-revue2/home/planche.png` |
| `/avocats/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-portfolio-revue2/gilson-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-portfolio-revue2/gilson-avocat-item/planche.png` |
| 404 du site (`404.html`) | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-portfolio-revue2/404-site/` | `/home/user/KYW-test-restaurant/.shots-gilson-avocat-portfolio-revue2/404-site/planche.png` |

Le dossier `404/` (URL inexistante servie par le serveur) n'est pas la 404 du site : il est ignoré (voir « Notes »).

## Chiffres par page (report.json)

| Mesure | `/` | `/avocats/` | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 0 |
| CLS bureau / mobile | 0,03 / 0,024 | 0,001 / 0,002 | 0,001 / 0,001 |
| LCP bureau / mobile (ms) | 64 / 1032 | 48 / 928 | 108 / 916 |
| Débordement horizontal | non | non | non |
| Cibles tactiles < 24 px | 0 | 4 (« conditions » 83x21) | 0 |
| Éléments cachés (GL) | 0 | 0 | 0 |
| Focus clavier sans trace visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Piège clavier | non | non | non |
| Hover sans changement | 1 (sur 2 cibles) | 2 | 1 (sur 1 cible) |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Mouvement au repos | non | non | non |

Ordre de tabulation (premier arrêt) : « Aller au contenu » sur les trois pages.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 5
  - `/avocats/` : phrase répétée 2x « Van de Laer, Gilson & Associés »
  - `/avocats/` : phrase répétée 2x « Avocat associé , barreau de Namur-Dinant »
  - `/avocats/` : phrase répétée 4x « Accepte l’aide juridique ( conditions ). »
  - site : pas de robots.txt
  - site : pas de sitemap (le build produit pourtant un `sitemap-index.xml` dans `dist/`, à vérifier au contrôle)
- Poids : page la plus lourde `/avocats/` ≈ 551 Ko (HTML 5, JS 62 gz, CSS 6 gz, polices 117, images 362).

## Contrôle métier (controle-metier.sh)

Sortie complète : 8 lignes, aucune ligne ALERTE, « à juger » ou « montant sur ».
- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 15 page(s)
- polices tierces : 0
- 404 du site : `dist/gilson-avocat/portfolio/404.html`
- §9 : deux lignes de contenu extraites (« (U.C.L.)Diplôme d'études spécialisées en droit social (ULg) … », « sanctions ONEM)Pension, revenu garanti aux personnes âgées… ») : sortie brute du contrôle, à lire dans `.logs/gilson-avocat-portfolio-revue2-metier.log`.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/contact/`
- `/honoraires/`
- `/matieres/contrats-droit-commercial/`
- `/matieres/droit-des-biens/`
- `/matieres/droit-fiscal/`
- `/matieres/droit-penal/`
- `/matieres/droit-social/`
- `/matieres/reglement-amiable/`
- `/matieres/roulage/`
- `/mentions/`
- `/publications/`
- `/rendez-vous/`

## Notes

- Le dossier `404/` contient la page 404 servie pour une URL inexistante par le serveur local : elle reprend la 404 racine de `dist/` (restaurants, « Page introuvable · KYW », axe color-contrast x2). Ignorée comme demandé.
- La 404 du site (`404.html`) est propre : 0 violation axe, 0 erreur.
- Les captures ont été faites sur le serveur local ; les chiffres LCP/CLS sont ceux de la mesure locale, pas de production.
