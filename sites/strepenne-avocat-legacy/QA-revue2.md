# QA revue 2 : strepenne-avocat / legacy (avocat-v3)

Build : `dist/strepenne-avocat/legacy/` (3 pages construites). Serveur local port 4897, arrêté après capture.
Dossiers de captures : `.shots-strepenne-avocat-legacy-revue2/`. Mesures : `report.json` de chaque dossier.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/strepenne-avocat/legacy/` | `.shots-strepenne-avocat-legacy-revue2/home/` | `.shots-strepenne-avocat-legacy-revue2/home/planche.png` |
| Mentions légales `/strepenne-avocat/legacy/mentions-legales/` | `.shots-strepenne-avocat-legacy-revue2/strepenne-avocat-item/` | `.shots-strepenne-avocat-legacy-revue2/strepenne-avocat-item/planche.png` |
| 404 du site `/strepenne-avocat/legacy/404.html` | `.shots-strepenne-avocat-legacy-revue2/404-site/` | `.shots-strepenne-avocat-legacy-revue2/404-site/planche.png` |

La capture `404/` (racine de `dist/`, page restaurants) est ignorée, conformément à la consigne.
Pages du site non capturées par le crawl : aucune (les 3 pages de `src/pages/` sont couvertes).

## Mesures (report.json)

| Indicateur | Accueil | Mentions légales | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 sérieuse) | 0 (0 sérieuse) | 0 (0 sérieuse) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 60 | 44 | 80 |
| LCP mobile (ms, throttle 4x) | 732 | 712 | 700 |
| Débordement horizontal desktop | non | non | non |
| Débordement horizontal mobile | non | non | non |
| Éléments cachés (texte) | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 61 / 61 | 61 / 61 |
| Éléments cibles tactiles trop petits | 0 | 0 | 0 |
| Focus clavier invisible | 1 (lien « +32 81 24 19 94 », hero) | 0 | 0 |
| Focus clavier absent | 0 | 0 | 0 |
| Survol sans changement | 2 (« Appeler le +32 81 24 19 94 », « Laurent Strepenne ») | 0 (aucun survol testé) | 0 |
| Mouvement en réduit | non | non | non |

Remarque : le journal de shoot affiche, pour une page, un bloc `axeViolations: color-contrast x2`. Les `report.json` des trois pages ne contiennent aucune violation axe ; le bloc du journal ne correspond pas aux trois dossiers listés ici.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 4
  - `/strepenne-avocat/legacy/` : no canonical link
  - `/strepenne-avocat/legacy/mentions-legales/` : no canonical link
  - site : no robots.txt
  - site : no sitemap

## Contrôle métier (controle-metier.sh, strepenne-avocat legacy, 2 pages)

- ALERTE préférentiel (annuaire de la personne ?) : `matieres__tete` « Matières préférentielles » suivi de la liste des matières.
- Ligne à juger : pied KYW, surcharge de taille de police ≥ 17 px (`font-size:1.0625rem`).
- Montant sur : aucun.
- Lien déontologie : `https://avocats.be/deontologie` lié sur 1 page.
- Polices tierces : 0. Mentions « protection des données » présentes. 404 du site : `dist/strepenne-avocat/legacy/404.html`.

## Faits notés sur les planches (non analysés)

- Accueil : hero, section « Matières préférentielles », « Secteurs d’activité », « Contact », pied « Maquette KYW, certaines données sont illustratives » présent.
- Mentions légales : contenu complet, pied KYW présent.
- Planches générées en 1920 px de large ; les options `--colonnes` et `--largeur` de `planche.py` ont été lues comme fichiers (voir piège ci-dessous).

## Pièges

- `scripts/planche.py` ignore `--colonnes` et `--largeur` placés après les globs : le script les traite comme des chemins (« ignoré 4 », « ignoré 480 »). Les planches sont tout de même produites, en 4 colonnes par défaut.
