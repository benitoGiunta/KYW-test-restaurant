# QA revue 2 : brasserie-entre-nous / legacy

Source : `dist/brasserie-entre-nous/legacy/` servi sur `http://127.0.0.1:4503/brasserie-entre-nous/legacy/` (build du jour, sans modification de fichier source).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-entre-nous/legacy/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-legacy-revue2/home/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-legacy-revue2/404/planche.png` |

Le crawl n'a trouvé qu'une page (`--nav` : aucun lien vers une autre page cliquable). Résumé : `/home/user/KYW-test-restaurant/.shots-brasserie-entre-nous-legacy-revue2/summary.json`.

## Chiffres (report.json)

| Mesure | Accueil | 404 |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (0 serious) | 1 : `color-contrast`, serious, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS bureau / mobile | 0,002 / 0,003 | 0 / 0 |
| LCP bureau / mobile (ms) | 420 / 836 (élément : img) | 44 / 212 |
| Chargement load bureau / mobile (ms) | 794 / 1629 | 20 / 395 |
| Stabilisation du premier écran bureau (ms) | 3084 | n/a |
| Débordement horizontal bureau / mobile | non / non | non / non |
| Éléments cachés (glHidden, offenders) | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| FPS défilement bureau / mobile | 60 / 60 (pire trame 17 ms) | non relevé |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non |
| Lien d'évitement en premier (`skipLinkFirst`) | false | false |
| Arrêts clavier | 12 | 3 |
| Survol : cibles sans changement / cibles couleur seule | 1 / 6 | non relevé |

Notes de mesure : bureau sans GPU réel (FPS à prendre comme plancher) ; mobile sous ralentissement CPU x4 et 4G lente.

Remarque : le journal d'arrêts clavier de l'accueil commence par « Aller au contenu » (lien d'évitement), alors que `skipLinkFirst` vaut false dans le report. Fait à vérifier par la revue suivante.

## Audit (audit.mjs, accueil)

Lignes FAIL : aucune.

Nombre de WARN : 10 (0 FAIL).
- Phrase répétée : « 9 h 00 à 15 h 30 » (3 fois) et « 9 h 00 à 21 h 00 » (2 fois).
- Site : pas de robots.txt, pas de sitemap.
- Polices TTF/OTF livrées (5 fichiers, à convertir en woff2).
- Fontes : 455 Ko (poids à réduire : moins de graisses, police variable, sous-ensemble).

Poids de la page la plus lourde (accueil) : ~928 Ko (HTML 7, JS 1 gz, CSS 5 gz, polices 455 Ko, images 460 Ko).

## Remarque sur l'outillage

`scripts/planche.py` traite les valeurs d'options (`4`, `480`) comme des fichiers et affiche « ignoré » ; les planches ont été produites (14 images pour l'accueil, 19 pour le 404).
