# QA build : sushi-world-namur / raw-skills

Build : `scripts/build-site.mjs sites/sushi-world-namur-raw-skills`, exit 0, 5 pages construites, sortie `dist/sushi-world-namur/raw-skills/`.
Serveur : `serve.mjs dist --port 4504`, arrete apres les captures.
Journaux : `.logs/sushi-world-namur-raw-skills-build-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-build/home/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-build/home/planche.png |
| carte (sushi-world-namur-item) | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-build/sushi-world-namur-item/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-build/sushi-world-namur-item/planche.png |
| 404 (page manquante, controle) | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-build/404/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-build/404/planche.png |

Couverture : le shoot a produit 3 dossiers. L'audit a explore 4 pages (home, carte, maison, infos) : les pages maison et infos n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Page | Erreurs console | Requetes en echec | Axe (serious) | LCP desktop | LCP mobile | CLS desktop / mobile | Debordement X desktop / mobile | Cibles trop petites desktop / mobile | Clavier |
|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 1 (color-contrast, 8 noeuds) | 152 ms (img) | 1048 ms (img) | 0 / 0 | non / non | 8 / 7 | 0 focus invisible, 0 sans focus visible, pas bloque, lien d'evitement non premier |
| carte | 0 | 0 | 1 (color-contrast, 7 noeuds) | 120 ms (img) | 992 ms (img) | 0 / 0 | non / non | 5 / 5 | 0 focus invisible, 0 sans focus visible, pas bloque, lien d'evitement non premier |
| 404 | 0 | 0 | 1 (color-contrast, 2 noeuds) | 44 ms (p) | 324 ms (p) | 0 / 0 | non / non | 1 / 1 | 0 focus invisible, 0 sans focus visible |

Axe, color-contrast (home) : `.entete__lieu`, `.entete__cta`, `.scene__tel` et `.lien-externe` en #e0338a sur #1f1512 (4,26:1, 4,5:1 requis). Review contraste : 21 noeuds sur home, 44 sur carte.
Mobile : simulation reseau lent et CPU x4 (throttled). Desktop FPS : environnement logiciel headless, donnees indicatives.

## Audit (audit.mjs)

Resultat : 0 FAIL, 15 WARN.

WARN :
- Tirets em/en dans le texte visible : home 2, carte 3, maison 2, infos 9.
- Phrases repetees 2 fois sur carte : prix des rolls (Sakura, Budda, Tiger Poulet, Tiger Tempura, Dynamite, Fuji, Ozaka, Tiger saumon grille).
- Phrase repetee 2 fois sur infos : "Rue de la Monnaie 12, 5000 Namur".
- Site : pas de robots.txt, pas de sitemap (le sitemap-index.xml est pourtant cree par le build dans dist/ ; l'audit ne le trouve pas a cette URL).

Poids de la page la plus lourde (home) : ~547 KB ; html 6, JS 1 (gz), CSS 6 (gz), polices 34, images 500.
