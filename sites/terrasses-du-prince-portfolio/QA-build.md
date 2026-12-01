# QA build : terrasses-du-prince-portfolio

Passe : build · Phase : test · Rôle : captures · Serveur local : `dist/` servi sur http://127.0.0.1:4501/ (arrêté après la passe).

## Étapes

- Build (`scripts/build-site.mjs sites/terrasses-du-prince-portfolio`) : exit 0, 7 pages construites, sitemap créé. Journal : `.logs/terrasses-du-prince-portfolio-build-build.log`.
- Captures (`shoot.mjs --crawl --nav`) : exit 0, journal `.logs/terrasses-du-prince-portfolio-build-shoot.log`. Dossier : `.shots-terrasses-du-prince-portfolio-build/`.
- Audit (`audit.mjs`) : 0 FAIL, 9 WARN. Journal `.logs/terrasses-du-prince-portfolio-build-audit.log`.

## Captures et planches

Le crawl a relevé 6 pages, mais le shoot n'a produit que 3 dossiers : les pages `/carte/`, `/formules/`, `/salle/`, `/histoire/`, `/reservation/` partagent le dossier `terrasses-du-prince-item` (écrasé à chaque page). Seules `home` et `terrasses-du-prince-item` (= `/carte/`) sont fiables pour le contrôle visuel.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-build/home/planche.png` |
| Carte `/carte/` (dossier `terrasses-du-prince-item`) | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-build/terrasses-du-prince-item/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-build/terrasses-du-prince-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-build/404/planche.png` |

Chaque planche : 19 images (13 desktop, 6 mobile), 1920 × 5280 px. Le lancement `planche.py` a signalé « ignoré 4 » et « ignoré 480 » : les valeurs de `--colonnes` et `--largeur` sont lues comme des fichiers (le script ne reconnaît pas ces options dans cet ordre). La planche est produite malgré tout.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (4 contrastes à vérifier) | 0 | 1 sérieuse : `color-contrast`, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 68 / 1052 (élément `span`) | 56 / 1028 (élément `p.lead`) | 32 / 256 (élément `p`) |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors zone (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 : « la page d'accueil » 128 × 20 px (desktop et mobile) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non (focus sort de la page en fin de tabulation) |
| Survol : cibles / sans réaction | 7 / 0 | 7 / 0 | 2 / 2 |
| Mouvement réduit : texte masqué | 0 | 0 | 0 |
| FPS de défilement desktop (pire trame) | 60 (17 ms) | 60 (17 ms) | 60 (17 ms) |

Le `h1` est présent sur chaque page (« LES TERRASSES DU PRINCE », « LA CARTE », « Page introuvable »). La 404 est une page KYW, sans pied de page KYW-footer distinct dans les nœuds relevés (le contraste en cause vient de `.kyw-footer__note`).

## Audit (audit.mjs)

- FAIL : aucun.
- WARN (9) :
  1. `/terrasses-du-prince/portfolio/` : meta description de 184 caractères (cible 50 à 160).
  2. Phrase répétée 2 fois « Midi et soir, sauf le samedi midi » sur `/`, `/carte/`, `/formules/`, `/salle/`, `/histoire/`, `/reservation/` (6 warnings).
  3. Site : pas de `robots.txt`.
  4. Site : pas de `sitemap`. (Le build a pourtant créé `sitemap-index.xml` dans `dist/` ; l'audit ne le trouve pas à la racine du site.)

Poids : page la plus lourde `/salle/` (~991 Ko ; 809 Ko d'images, 111 Ko de polices, JS 62 Ko gz, CSS 5 Ko gz). 6 pages crawlées.

## Non fait

- Aucune modification de fichier source, aucun commit, aucune publication.
- Dépôt git : `data/suivi.html` et `dist/suivi/index.html` sont en conflit (`UU`) et `dist/index.html` est modifié ; ces fichiers ne proviennent pas de cette passe et ne sont pas touchés.
