# QA revue 2 : avocat-buy, variante legacy

Faits extraits des captures et des rapports, sans analyse de design.

Build : `scripts/q.sh avocat-buy-legacy-revue2-build` exit 0 (10 pages, `dist/avocat-buy/legacy/`).
Serveur : `serve.mjs dist --port 4503` (arrêté après la session ; le premier lancement s'était arrêté seul, relancé en détaché).

## Pages et captures

| Page | Dossier de captures | Planche | report.json |
|---|---|---|---|
| Accueil `/avocat-buy/legacy/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue2/home/planche.png` (1920 x 5280, 19 images) | oui |
| À propos `/avocat-buy/legacy/a-propos-de-nous/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue2/avocat-buy-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue2/avocat-buy-item/planche.png` (1920 x 5280, 19 images) | oui |
| Page 404 | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue2/404/planche.png` (1920 x 1272, 13 images) | absent |

Les captures mobiles `m-*.png` ne figurent que sur la page d'accueil et la page À propos ; la planche 404 n'a que des captures desktop et transitions.

## Chiffres par page (report.json)

| Indicateur | Accueil | À propos | 
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0, contrast à revoir 1) | 0 (serious 0, contrast à revoir 0) |
| CLS desktop | 0 | 0 |
| CLS mobile | 0.004 | 0.047 |
| LCP desktop (ms) | 84 | 64 |
| LCP mobile (ms) | 828 | 744 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments cachés (reduced.hiddenText) | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 |
| Mouvement en mode réduit | non | non |
| Hover : cibles / sans changement / changement de couleur seul / recouvertes | 7 / 1 / 6 / 0 | 7 / 0 / 7 / 0 |
| Clavier : invisibleFocus / noVisibleFocus / stuck | aucun / aucun / non | aucun / aucun / non |
| Clavier : skipLinkFirst | false | false |
| Clavier : premier arrêt de focus | « Aller au contenu » | « Aller au contenu » |
| Hauteur desktop (px) | 4571 | 2843 |

Remarques de l'outil (notes du rapport) : FPS desktop mesurés en headless sur GPU logiciel ; mobile à 4x de ralentissement CPU, 4G lente.

## Audit (audit.mjs, `scripts/q.sh avocat-buy-legacy-revue2-audit2`)

Résultat : 0 FAIL, 21 WARN, 9 pages explorées.
(Une première tentative `avocat-buy-legacy-revue2-audit` a échoué en exit 7 : le serveur était tombé ; relancée après redémarrage du serveur.)

WARN relevés :
- `twitter:card` absent : matieres-preferentielles, publications, honoraires, contact, seminaires, news, mentions-legales (7 pages).
- Pas de lien canonique : publications, honoraires, contact, seminaires, news, mentions-legales (6 pages).
- 12 tirets cadratins / demi-cadratins dans le texte visible de `/publications/` (signalé comme marque d'écriture IA).
- Site : pas de `robots.txt`, pas de `sitemap`.

Poids indicatif : page la plus lourde `/avocat-buy/legacy/` ~496 Ko (HTML 4, JS 1 gz, CSS 4 gz, polices 248, images 239).

## Note sur les outils

- `scripts/planche.py` : les options `--colonnes` et `--largeur` ne sont pas lues (le script les prend pour des fichiers, message « ignoré »). Les planches sont produites avec les réglages par défaut (largeur 1920).
- Dossier `404/` : pas de `report.json` produit par `shoot.mjs` pour cette page.
