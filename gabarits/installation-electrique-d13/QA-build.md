# QA build : installation-electrique-d13

Build : `node scripts/build-site.mjs gabarits/installation-electrique-d13` → exit 0, 12 pages écrites dans `gabarits/installation-electrique-d13/dist/` (journal `.logs/installation-electrique-d13-build-build.log`). Serveur local `dist` sur le port 4524 (arrêté après usage).

Crawl : 11 pages (`shoot.mjs --crawl --nav`). Captures effectuées sur 3 dossiers : `home`, `gabarits-item` (`/bornes-particuliers/`) et `404` (URL inexistante, page 404 du site). Dossier de captures : `.shots-installation-electrique-d13-build/`. Résumé : `.shots-installation-electrique-d13-build/summary.json`.

Planches (`scripts/planche.py`) :
- `.shots-installation-electrique-d13-build/home/planche.png` (1920 × 5280, 19 images)
- `.shots-installation-electrique-d13-build/gabarits-item/planche.png` (1920 × 5280, 19 images)
- `.shots-installation-electrique-d13-build/404/planche.png` (1920 × 5280, 19 images)
- Note : les options `--colonnes` et `--largeur` ne sont pas reconnues par le script (traitées comme fichiers, « ignoré »). Le rendu s'est fait avec les valeurs par défaut.

Rapports : `.shots-installation-electrique-d13-build/<page>/report.json`.

## Chiffres par page

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| URL | /gabarits/installation-electrique-d13/ | /gabarits/installation-electrique-d13/bornes-particuliers/ | URL inexistante |
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 412 | 148 | 56 |
| LCP mobile (ms) | 1460 | 1300 | 304 |
| CLS desktop | 0 | 0.022 | 0 |
| CLS mobile | 0 | 0 | 0 |
| FPS desktop / mobile | 55 / 52 | 60 / 60 | 61 / 61 |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contrastes à vérifier (axe) | 45 | 22 | 0 |
| Focus absent visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non |
| Survol sans changement | 3 | 3 | 2 |
| Survol changeant seulement la couleur | 3 | 3 | 0 |
| Texte caché (mouvement réduit) | 0 | 0 | 0 |
| Mouvement en mouvement réduit | non | non | non |
| Mouvement au repos | non | non | non |
| Fin de chargement du hero (ms) | 4202 | 2986 | 2307 |

Éléments cachés (`glHidden`) : aucun sur les trois pages, desktop et mobile. Débordements (`offenders`) : aucun.

Clavier : premier arrêt = lien « Aller au contenu » sur les trois pages (`skipLinkFirst` = false dans les rapports). Pas de piège clavier.

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)

Journal : `.logs/installation-electrique-d13-build-audit.log`. Résultat : **0 FAIL, 15 WARN**. Aucun FAIL.

WARN :
- Tiret cadratin / demi-cadratin dans le texte visible (« read as AI tell ») sur 13 pages : `/`, `/bornes-particuliers/`, `/bornes-entreprises/`, `/photovoltaique/`, `/realisations/`, `/faq/`, `/devis/` (2 occurrences), `/conformite/`, `/services/`, `/zone/`, `/garanties/`. Un WARN par page, sauf `/devis/` (2 occurrences).
- Phrase répétée 2 fois : « Accès par badge RFID et facturation des recharges. » sur `/` et `/bornes-entreprises/`.
- Site : pas de `robots.txt`.
- Site : pas de `sitemap`.

Ce rapport ne modifie aucune source.
