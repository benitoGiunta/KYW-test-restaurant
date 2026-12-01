# QA revue 2 : pho-bo / awwwards (captures, audit)

Build : `dist/pho-bo/awwwards/` (scripts/build-site.mjs, exit 0, 5 pages). Serveur local : port 4502 (arrêté).
Captures : `/home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue2/<page>/` (report.json, d-*.png, m-*.png, h-*.png).
Audit : `.logs/pho-bo-awwwards-revue2-audit.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | /home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue2/home/ | /home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue2/home/planche.png |
| La carte (/carte/) | /home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue2/pho-bo-item/ | /home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue2/pho-bo-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue2/404/ | /home/user/KYW-test-restaurant/.shots-pho-bo-awwwards-revue2/404/planche.png |

## Chiffres par page (report.json)

| Mesure | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1) |
| CLS desktop | 0,007 | 0,013 | 0 |
| LCP desktop (ms, élément) | 84 (img) | 292 (p.entete__chapeau) | 44 (p) |
| LCP mobile (ms, élément) | 1120 (img) | 1936 (p.entete__chapeau) | 224 (p) |
| CLS mobile | 0 | 0,005 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés (texte masqué, reduced motion) | 0 | 0 | 0 |
| Cibles tactiles petites | 1 (« Ouvrir le plan » 116x23 ; mobile 104x20) | 1 (idem) | 1 (« la page d'accueil » 128x20) |
| Clavier : focus sans indicateur visible / focus invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien d'évitement en premier | non | non | non |
| Hover sans changement | 0 | voir report.json | 2 (h-01, h-02 : liens, react none) |
| FPS défilement desktop (pire trame) | 60 (17 ms) | 60 (17 ms) | 60 (17 ms) |
| FPS défilement mobile | 60 | 60 | 60 |

Pages en mouvement inactif : accueil oui ; carte non ; 404 non.

## Audit (audit.mjs, http://127.0.0.1:4502/pho-bo/awwwards/)

- FAIL : 0
- WARN : 15 (sur 4 pages explorées par l'audit)
  - 13 × « sentence repeated 2x » : horaires et prix répétés sur /pho-bo/awwwards/ (7 : « 4 plats, de 16,50 € à 20,00 € » et les jours Lundi à Samedi) et /pho-bo/awwwards/reservation/ (6 : jours Lundi à Samedi).
  - 1 × « no robots.txt »
  - 1 × « no sitemap »
- Poids le plus lourd : /pho-bo/awwwards/ (~972 KB ; JS 60 Ko gz ; CSS 6 Ko gz ; polices 56 ; images 844).

## Notes

- Le shoot a produit 3 dossiers de pages (accueil, carte, 404) ; l'audit a exploré 4 pages (dont /reservation/), sans capture dédiée dans cette passe.
- Les FPS desktop tournent en headless sur GPU logiciel : plancher, non mesure matérielle.
