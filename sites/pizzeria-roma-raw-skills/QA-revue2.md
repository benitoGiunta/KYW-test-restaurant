# QA revue 2 — pizzeria-roma / raw-skills

Faits extraits des captures et des `report.json` (build `sites/pizzeria-roma-raw-skills`, servi en local sur le port 4504). Aucune analyse de design.

## Build et serveur

- Build : exit 0, 5 pages construites, sortie `dist/pizzeria-roma/raw-skills/`.
- Serveur local : `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4504` (arrêté après les captures). Un premier lancement en arrière-plan n'avait pas démarré ; relancé avec `nohup`, réponse HTTP 200.

## Pages et captures

Le script `shoot.mjs --crawl --nav` a produit 3 dossiers de capture. L'audit a crawlé 4 pages (voir plus bas), dont `maison/` et `infos/`, sans dossier de capture.

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil `/pizzeria-roma/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue2/home/planche.png` |
| carte `/pizzeria-roma/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue2/pizzeria-roma-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue2/pizzeria-roma-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue2/404/planche.png` |

Planches : `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (lues comme fichiers, avec un avertissement). Le résultat par défaut fait 1920 px de large, 4 colonnes de 480 px, 19 vignettes par planche.

Synthèse `summary.json` : `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-revue2/summary.json`.

## Chiffres par page (report.json)

| Indicateur | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 96 (img) | 916 (h1#titre-carte) | 36 (p) |
| LCP mobile (ms) | 1332 (img) | 900 (section.carte-ouverture) | 232 (p) |
| FPS desktop / mobile | 60 / 60 | 60 / 61 | 60 / 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Texte caché réduit | 0 | 0 | 0 |
| Focus sans contraste visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol sans changement (noHoverChange) | 0 | 2 | 2 |
| Mouvement permanent sans demande | non | non | non |

Détails :

- Accueil : axe 0 violation ; `contrastNeedsReview` 13. Survol : les éléments interactifs testés changent (`moves`).
- Carte : axe 0 violation ; `contrastNeedsReview` 24. Survol : 2 éléments sans changement (`hov.noHoverChange` dans `report.json`).
- 404 : `color-contrast` sérieux sur `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1). Survol sans changement sur les 2 liens.

Clavier (ordre de tabulation) :

- Accueil : « Aller au contenu », accueil, Carte, La maison, Infos et livraison, Commander (×2), Voir les 94 plats, puis les boutons de pizzas. `stuck` false.
- Carte : même début, puis champ de recherche (`input`), puis les onglets de catégories. `stuck` false.
- 404 : accueil, « Réalisé par », puis sortie de la page (« body: focus left the page »). `stuck` false.
- Le champ `skipLinkFirst` vaut `false` sur les trois pages alors que le lien « Aller au contenu » est le premier arrêt : à vérifier, le contrôle semble mal calibré.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**. Aucune ligne FAIL.

WARN :

1. `/pizzeria-roma/raw-skills/` : 4 tirets em/en dans le texte visible.
2. `/pizzeria-roma/raw-skills/carte/` : 4 tirets em/en dans le texte visible.
3. `/pizzeria-roma/raw-skills/maison/` : 4 tirets em/en dans le texte visible.
4. `/pizzeria-roma/raw-skills/infos/` : 15 tirets em/en dans le texte visible.
5. `/pizzeria-roma/raw-skills/infos/` : phrase répétée 2 fois, « Rue Général Michel 23, 5000 Namur ».
6. site : pas de `robots.txt`.
7. site : pas de sitemap.

Crawl : 4 pages. Page la plus lourde : `/pizzeria-roma/raw-skills/maison/`, environ 380 Ko (HTML 4, JS 1 gz, CSS 6 gz, polices 44, images 324).

## Limites de cette passe

- Les captures ne couvrent que l'accueil, la carte et la 404 ; `maison/` et `infos/` ne sont pas capturés, seulement audités.
- Les CLS desktop ne figurent pas dans `summary.json` ; la valeur desktop vient de `report.json` (`desktop.vitals.cls` = 0 sur les trois pages).
- Aucun fichier source modifié, aucun commit.
