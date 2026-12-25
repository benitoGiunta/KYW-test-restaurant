# QA revue 1 : stubla / awwwards (faits seulement)

Build : OK (7 pages, `dist/stubla/awwwards/`). Serveur de test : port 4866, arrêté après capture.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/stubla/awwwards/` | `.shots-stubla-awwwards-revue1/home/` | `.shots-stubla-awwwards-revue1/home/planche.png` |
| Matières `/matieres/` | `.shots-stubla-awwwards-revue1/stubla-item/` | `.shots-stubla-awwwards-revue1/stubla-item/planche.png` |
| 404 du site `404.html` | `.shots-stubla-awwwards-revue1/404-site/` | `.shots-stubla-awwwards-revue1/404-site/planche.png` |

La 404 racine de `dist/` (`.shots-stubla-awwwards-revue1/404/`) est celle des restaurants, ignorée.
Vérification des planches : pas de page d'erreur navigateur, pages réelles.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 (0) | 0 (0) | 0 (0) |
| LCP desktop / mobile (ms) | 112 / 884 | 72 / 864 | 112 / 884 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors écran / cachés | aucun | aucun | aucun |
| Cibles tactiles petites | 0 | 0 | 0 |
| Focus clavier invisible ou bloqué | 0 | 0 | 0 |
| Texte caché (reduced motion) | 0 | 0 | 0 |

## Audit (audit.mjs)

- Racine `/stubla/awwwards/` : 6 pages crawlées ; page la plus lourde `/cabinet/` (~291 KB).
- Résultat : 0 FAIL, 5 WARN.

## Contrôle métier (controle-metier.sh)

- ALERTE préférentiel (annuaire de la personne ?) : « professionnelle en matière fiscale », « Matières préférentielles », « Droit fiscal ».
- Liens externes : avocats.be/aide-juridique 200, avocats.be/deontologie 200.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- Mentions : protection des données présente.
- Pied KYW : surcharge ≥ 17 px (`font-size:.75rem` / `font-size:1.0625rem`).
- §9 (mots en sortie) : 4 occurrences signalées (« privé, à destination des comptables… », « à la clôture du dossier… », « Reconnu comme expert agréé… », « …expert-conseil ou avocat extérieur… »).

## Pages non capturées par le crawl

Le crawl annonce 6 pages mais ne capture que l'accueil et `/matieres/`. Pages du site à capturer par l'agent suivant :
- `/mentions/`
- `/cabinet/`
- `/honoraires/`
- `/rendez-vous/`
- `404.html` : capturée.

## Journaux

`.logs/stubla-awwwards-revue1-{build,shoot,audit,404,planche,metier}.log`
