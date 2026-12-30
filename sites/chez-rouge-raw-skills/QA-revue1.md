# QA revue 1 : chez-rouge / raw-skills

Site servi depuis `dist/chez-rouge/raw-skills/` (serve.mjs, port 4504). Build : exit 0, 5 pages construites (journal `.logs/chez-rouge-raw-skills-revue1-build.log`).

## Captures et planches

Le crawl de `shoot.mjs --crawl --nav` a capturé 3 dossiers ; `audit.mjs` a crawlé 4 pages (voir section Audit).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/chez-rouge/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue1/home/planche.png` |
| Carte `/chez-rouge/raw-skills/carte/` (dossier `chez-rouge-item`) | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue1/chez-rouge-item/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue1/chez-rouge-item/planche.png` |
| Page 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-chez-rouge-raw-skills-revue1/404/planche.png` |

Les planches font 1920 x 5280 px (4 colonnes de 480 px, 19 images chacune). `planche.py` a affiché « ignoré 4 » et « ignoré 480 » : les valeurs de `--colonnes` et `--largeur` sont lues comme fichiers. Le résultat est correct mais les options ne sont pas prises en compte par le script.

Le dossier `maison/` et `infos/` n'ont pas de captures : `shoot.mjs` n'a pas produit leurs dossiers.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds, `color-contrast` (serious) |
| LCP bureau (ms) | 80 | 64 | 44 |
| CLS bureau | 0 | 0 | 0 |
| LCP mobile (ms, throttled) | 1376 | 880 | 212 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible / focus bloqué | 0 / non | 0 / non | 0 / non |

Détails utiles :
- 404 : contraste insuffisant `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (exigé 4,5:1). Cible petite : « la page d'accueil » 128 x 20 px.
- Clavier, accueil : ordre des arrêts = « Aller au contenu », accueil, Carte, La maison, Infos, Réserver (nouvel onglet), puis le reste. Le premier arrêt est le lien « Aller au contenu » ; le champ `skipLinkFirst` du rapport vaut false (non détaillé).
- Accueil H1 : « Un bistrot de quartier, rue Saint‑Jean ». Carte H1 : « Le menu du moment ». 404 H1 : « Page introuvable ».

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**. Pages crawlées : 4 (`/`, `carte/`, `maison/`, `infos/`). Poids de la page la plus lourde : environ 590 Ko (HTML 4, JS 1 gz, CSS 5 gz, polices 40, images 540).

WARN :
1. `/chez-rouge/raw-skills/` : 2 tirets cadratin ou demi-cadratin dans le texte visible.
2. `/chez-rouge/raw-skills/carte/` : 2 tirets (idem).
3. `/chez-rouge/raw-skills/maison/` : 2 tirets (idem).
4. `/chez-rouge/raw-skills/infos/` : 12 tirets (idem).
5. Site : pas de `robots.txt`.
6. Site : pas de `sitemap`.

Le WARN 5 et 6 sont dans le journal, mais le build a bien écrit `sitemap-index.xml` (`[@astrojs/sitemap]`) : le contrôle ne le voit pas à la racine du dossier servi.

Total : 6 WARN, dont 4 sur les tirets et 2 sur robots/sitemap. Aucun FAIL.
