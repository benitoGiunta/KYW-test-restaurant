# QA revue 2 : pizzeria-de-boninne, variante awwwards

Faits seulement. Build : `scripts/q.sh pizzeria-de-boninne-awwwards-revue2-build` (exit 0, 5 pages). Serveur local : port 4502, arrêté après les captures. Captures et audit faits sur le build de `dist/pizzeria-de-boninne/awwwards/`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-de-boninne/awwwards/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-revue2/home/planche.png` |
| Carte `/pizzeria-de-boninne/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-revue2/pizzeria-de-boninne-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-revue2/pizzeria-de-boninne-item/planche.png` |
| Page 404 (capture de page absente) | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-revue2/404/planche.png` |

Chaque planche fait 1920 x 5280 px, 19 images. `planche.py` ne reconnaît pas les options `--colonnes` et `--largeur` (lues comme des fichiers, ignorées avec un message) : la planche a été produite avec sa disposition par défaut.

Le résumé des captures est dans `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-revue2/summary.json`. Le journal du crawl est dans `/home/user/KYW-test-restaurant/.logs/pizzeria-de-boninne-awwwards-revue2-shoot.log`.

## Chiffres des report.json

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe serious | 0 | 0 | 1 (`color-contrast`) |
| Axe contrastNeedsReview | 16 | 4 | 0 |
| LCP desktop (ms) | 132 (img.photo) | 72 (p.carte-head__lead) | 32 (p) |
| LCP mobile (ms) | 1032 (p.hero__lead) | 956 (p.carte-head__lead) | 232 (p) |
| CLS desktop | 0 | 0.002 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors périmètre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop | 1 : « 081 21 11 13 » 104x23 | 1 : « 081 21 11 13 » 104x23 | 1 : « la page d'accueil » 128x20 |
| Cibles tactiles petites mobile | 0 | 0 | 1 : « la page d'accueil » 128x20 |
| Focus invisible / focus non visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué (stuck) | non | non | non |
| Hover sans changement | 0 | 1 : « La carte » (h-04) | 2 : « la page d'accueil », « Réalisé par » |
| Hover couleur seule | 0 | 3 : « 081 21 11 13 », « Pizzas au feu de bois », « La Dolce Vita » | 0 |
| H1 desktop | « La Dolce Vita » | « La carte » | « Page introuvable » |

Le rapport indique que le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure). Les vitals mobiles sont à 4x de ralentissement CPU, en 4G lente.

## Audit (`audit.mjs`)

4 pages crawlées depuis `http://127.0.0.1:4502/pizzeria-de-boninne/awwwards/`. Page la plus lourde : `/pizzeria-de-boninne/awwwards/histoire/` (~233 Ko ; html 3, JS 60 gz, CSS 6 gz, polices 80, images 83).

Lignes FAIL : aucune (0 FAIL).

Lignes WARN : 3
- `/pizzeria-de-boninne/awwwards/reservation/` : phrase répétée 2 fois, « Route d'Hannut 242 5021 Boninne (Namur) ».
- site : pas de robots.txt.
- site : pas de sitemap (le build indique pourtant la création de `sitemap-index.xml` dans `sites/pizzeria-de-boninne-awwwards/dist`).

Total : 0 FAIL, 3 WARN.

## Remarques de méthode

- Le serveur a été lancé en arrière-plan (PID 11842, journal `/home/user/KYW-test-restaurant/.logs/serve-awwwards.log`) puis arrêté.
- Aucun fichier source modifié, aucun commit.
