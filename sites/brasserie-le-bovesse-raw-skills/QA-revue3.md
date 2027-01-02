# QA revue 3 — brasserie-le-bovesse, variante raw-skills

Faits seulement. Build, serveur local (port 4504), captures et audit lancés le 2027-01-01 (UTC).

## Étapes

- Build : `scripts/q.sh brasserie-le-bovesse-raw-skills-revue3-build` : exit 0, 5 pages construites. Journal : `.logs/brasserie-le-bovesse-raw-skills-revue3-build.log`.
- Serveur : `serve.mjs dist --port 4504`, PID 7394, arrêté après les captures. Journal : `.logs/serve-raw-skills.log`.
- Captures : `shoot.mjs --crawl --nav`, 3 pages capturées (dont une 404 de contrôle). Journal : `.logs/brasserie-le-bovesse-raw-skills-revue3-shoot.log`.
- Audit : `audit.mjs`, 4 pages crawlées (dont `/maison/`, non capturée par le shoot). Résultat : 0 FAIL, 3 WARN. Journal : `.logs/brasserie-le-bovesse-raw-skills-revue3-audit.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/brasserie-le-bovesse/raw-skills/`) | `.shots-brasserie-le-bovesse-raw-skills-revue3/home/` | `.shots-brasserie-le-bovesse-raw-skills-revue3/home/planche.png` |
| Carte (`/carte/`, item) | `.shots-brasserie-le-bovesse-raw-skills-revue3/brasserie-le-bovesse-item/` | `.shots-brasserie-le-bovesse-raw-skills-revue3/brasserie-le-bovesse-item/planche.png` |
| 404 (contrôle) | `.shots-brasserie-le-bovesse-raw-skills-revue3/404/` | `.shots-brasserie-le-bovesse-raw-skills-revue3/404/planche.png` |

Rapports par page : `<dossier>/report.json`. Synthèse : `.shots-brasserie-le-bovesse-raw-skills-revue3/summary.json`.

Note sur les planches : `scripts/planche.py` traite `--colonnes` et `--largeur` comme des fichiers (messages « ignoré » dans le journal). Les planches sortent quand même en 1920 px de large (4 colonnes de 480 px), 19 images chacune.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses / total) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`) |
| Contraste à revoir (axe) | 7 | 3 | 0 |
| CLS desktop / mobile | 0 / 0 | 0.01 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 132 / 916 | 88 / 1244 | 40 / 252 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile | 61 / 61 | 60 / 60 | n.d. |
| Mouvement au repos | non | non | non |
| Clavier : focus invisible / sans focus visible / lien d'évitement en premier | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : blocages (stuck) | non | non | non |
| Survol : sans changement / couleur seule / couvert | 0 / 0 / 0 | 0 / 1 / 0 | 2 / 0 / 0 |
| Réduction de mouvement : mouvement / texte caché | non / 0 | non / 0 | non / 0 |

Détails utiles :
- Accueil : H1 unique « Brasserie et terrasse à Jambes, dès 9 h ».
- Carte : survol à couleur seule sur `h-01 a "Suggestion du mois"`.
- 404 : survol sans changement sur `h-01 a "la page d'accueil"` et `h-02 a "Réalisé par"`. Violation axe `color-contrast` (sérieuse, 1). Cible tactile trop petite (1, desktop et mobile).

## Audit (audit.mjs)

Résultat : 0 FAIL, 3 WARN.

- WARN `/brasserie-le-bovesse/raw-skills/maison/` : meta description de 192 caractères (cible 50 à 160).
- WARN `site` : pas de `robots.txt`.
- WARN `site` : pas de `sitemap`. Le build a pourtant créé `sitemap-index.xml` dans `sites/brasserie-le-bovesse-raw-skills/dist` (journal de build) : le contrôle de l'audit ne le voit pas à la racine servie.

Aucune ligne FAIL.

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Écritures : `dist/` (build), `.shots-brasserie-le-bovesse-raw-skills-revue3/`, `.logs/`, ce fichier.
