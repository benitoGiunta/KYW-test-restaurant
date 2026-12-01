# QA revue 2 — yang-guo-fu-legacy (captures)

Build : `dist/yang-guo-fu/legacy/` (build-site.mjs, rc 0). Serveur statique local port 4503, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue2/`
Journaux : `.logs/yang-guo-fu-legacy-revue2-{build,shoot,audit}.log`

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yang-guo-fu/legacy/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue2/home/planche.png` |
| Contact `/yang-guo-fu/legacy/contact/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue2/yang-guo-fu-item/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue2/yang-guo-fu-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue2/404/planche.png` |

Le dossier `yang-guo-fu-item` correspond à la page Contact (le shooter a nommé le dossier d'après le gabarit).

## Chiffres (report.json)

| Mesure | Accueil | Contact | 404 |
|---|---|---|---|
| Erreurs console | 14 (403 `google.com`, desktop) | 36 (403 `google.com`, dont 8 chargement, 14 clavier, 14 réduit-mouvement) | 0 |
| Requêtes en échec | 14, toutes `www.google.com` (403, tuiles Maps) | 36, toutes `www.google.com` (403) | 0 |
| Axe : violations | 0 (serious 0, contrastNeedsReview 4) | 0 (serious 0, contrastNeedsReview 4) | 1 serious : color-contrast, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1) |
| CLS desktop / mobile | 0 / 0,001 | 0,001 / 0,044 | 0 / 0 |
| LCP desktop / mobile (ms) | 488 (img) / 948 (img) | 544 (h1) / 780 (h1) | 28 (p) / 220 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 1 / 0 | 1 / 0 | 1 / 1 |
| Éléments sans changement au survol | 4 | 3 | 2 |
| Survol, changement couleur seul | 3 | 4 | 0 |
| Survol, éléments recouverts | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non (sortie du document sur `body` en fin de tabulation) |
| Clavier : lien d'évitement en premier (`skipLinkFirst`) | false | false | false |
| Mouvement réduit : texte caché / mouvement | 0 / false | 0 / false | 0 / false |
| WebGL | absent | absent | absent |

Remarques de mesure : la première tabulation de l'accueil et du contact atteint le lien « Aller au contenu » ; le champ `skipLinkFirst` reste à false sur les trois pages (valeur brute du rapport, non interprétée). Sur le 404, la dernière étape du parcours clavier est « body: focus left the page ».

## Audit (audit.mjs, URL racine)

- Résumé : **0 FAIL, 13 WARN**.
- WARN (regroupés) :
  - Phrase répétée 2x sur l'accueil : « Au poids 3,49 € / 100 g Commande minimum à partir de 400 g ».
  - Site : pas de `robots.txt`, pas de `sitemap`.
  - Polices : 4 fichiers `.ttf/.otf` livrés (accueil, et de nouveau sur contact) ; « fonts 376 KB (fewer weights, variable font, subset) » sur les deux pages.
  - Décompte : accueil 8 WARN (phrase répétée, robots.txt, sitemap, 4 fichiers ttf/otf, poids des polices) ; contact 5 WARN (4 fichiers ttf/otf, poids des polices) ; total 13, conforme au résumé de l'audit.

Pas d'analyse de design dans ce fichier : faits seulement.
