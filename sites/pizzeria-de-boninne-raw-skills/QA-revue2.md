# QA revue 2 — pizzeria-de-boninne / raw-skills (rôle captures, passe revue2, phase test)

Build : `scripts/q.sh pizzeria-de-boninne-raw-skills-revue2-build` → exit 0 (5 pages, `dist/pizzeria-de-boninne/raw-skills/`).
Serveur local : port 4504, arrêté après les captures.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-de-boninne/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue2/home/planche.png` |
| Carte `/pizzeria-de-boninne/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue2/pizzeria-de-boninne-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue2/pizzeria-de-boninne-item/planche.png` |
| Sonde 404 (`/__shoot-missing-page-…`, pas une page du site) | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue2/404/planche.png` |

Remarques de capture : le crawl (`--crawl`) a trouvé 4 pages (accueil, carte, maison, infos) mais seules l'accueil et la carte ont un dossier de captures ; `maison/` et `infos/` ne sont pas capturées dans cette passe. Les planches ont été produites sans les options `--colonnes`/`--largeur` : `planche.py` les a lues comme des fichiers (« ignoré ») et a utilisé sa largeur par défaut (1920 px).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Contraste à vérifier (axe) | 35 | 48 | 0 |
| LCP desktop | 96 ms (`section.scene`) | 108 ms (`h2#selection-titre.titre`) | 44 ms |
| LCP mobile | 992 ms (`h2#parts-titre.cartouche__titre`) | 964 ms (`p.chapeau`) | 256 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 7 / 7 | 7 / 7 | 1 / 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement en réduit (reduced motion) : éléments en mouvement / texte caché | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol : sans changement / couleur seule | 0 / 1 | 0 / 1 | 2 / 0 |

Détails : survol couleur seule sur l'accueil et la carte : `h-06 a "081 21 11 13"`. Petites cibles desktop accueil : `081 21 11 13` (83×19), `Accueil` (53×19). Aucune violation axe sur l'accueil et la carte.

## Audit (audit.mjs)

Résultat : **0 FAIL, 8 WARN**.

- `/pizzeria-de-boninne/raw-skills/` : 5 tirets em/en dans le texte visible.
- `/pizzeria-de-boninne/raw-skills/carte/` : 3 tirets em/en ; phrase répétée 2 fois « I Pizzas au feu de bois » ; phrase répétée 2 fois « II Pizzas spéciales au feu de bois ».
- `/pizzeria-de-boninne/raw-skills/maison/` : 3 tirets em/en.
- `/pizzeria-de-boninne/raw-skills/infos/` : 5 tirets em/en.
- Site : pas de `robots.txt` ; pas de sitemap signalé par l'audit (le build a pourtant créé `sitemap-index.xml` dans `dist/`).

Poids de la page la plus lourde : ~204 KB (images 147, polices 45).
