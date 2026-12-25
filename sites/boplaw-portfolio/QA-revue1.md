# QA revue 1 : boplaw / portfolio (avocat-v2, passe revue1)

Faits uniquement. Build : `sites/boplaw-portfolio` OK (18 pages, exit 0). Serveur : `dist` sur 127.0.0.1:6050, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-revue1/home/planche.png` |
| /matieres/ | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-revue1/boplaw-item/` | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-revue1/boplaw-item/planche.png` |
| /404.html (site) | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-boplaw-portfolio-revue1/404-site/planche.png` |

Remarque : les arguments `--colonnes 4 --largeur 480` de `planche.py` n'ont pas été lus (« ignoré 4 », « ignoré 480 »). Les planches sont sorties à la largeur par défaut (1920 px, 19 images pour l'accueil et la page matières, 14 pour la 404).

Pages non capturées par le crawl (à capturer par l'agent suivant) : `/avocats/`, `/contact/`, `/honoraires/`, `/mentions/`, `/rendez-vous/`, `/matieres/index.html` (déjà couverte par /matieres/), et les 8 fiches matière : `droit-commercial`, `droit-de-bail`, `droit-de-la-construction`, `droit-de-la-famille`, `droit-de-roulage`, `droit-des-biens`, `droit-des-societes`, `droit-penal`, `droit-social`, `responsabilite-assurances` (seule `/matieres/` est capturée).

## Chiffres (report.json)

| Mesure | / (accueil) | /matieres/ | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrastNeedsReview 2) | 0 (serious 0, contrastNeedsReview 2) | 0 (serious 0, contrastNeedsReview 2) |
| LCP desktop (ms) | 60 | 48 | 36 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, throttled) | 952 | 908 | 896 |
| CLS mobile | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 (desktop : mesure headless) | 60 / 60 | 60 / 60 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles tactiles (desktop) | 0 | 0 | 0 |
| Clavier : skipLinkFirst | false | false | false |
| Clavier : noVisibleFocus / invisibleFocus / stuck | [] / [] / false | [] / [] / false | [] / [] / false |
| Survol : cibles sans changement (react none) | 1 | 2 | 0 |
| Reduced motion : hiddenText / moving | 0 / false | 0 / false | 0 / false |

## Audit

- Lignes FAIL : 0.
- WARN : 5.

## Contrôle métier

Sortie de `agents/avocat/v2/controle-metier.sh boplaw portfolio` (17 pages, exit 0). Aucune ligne « ALERTE » ni « à juger » ni « montant sur ». Lignes présentes :

- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 1 page(s)
- polices tierces : 0
- montant : « Pour une première consultation au cabinet, sans ouverture de dossier, une facture de 50 euros vous est adressée. »
- montant : « Tarif de l’heure Stagiaire 65 euros Collaborateur 90 euro… »
- montant : « Avocat associé entre 110 et 150 euros »
- 404 du site : dist/boplaw/portfolio/404.html
