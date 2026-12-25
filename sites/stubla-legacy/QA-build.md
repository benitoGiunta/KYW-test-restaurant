# QA build — stubla / legacy (avocat-v3, passe build)

Build : `pnpm build:site sites/stubla-legacy` → `dist/stubla/legacy/` (11 pages, exit 0).
Serveur : port 4867, arrêté après les captures. Aucune page d'erreur du navigateur dans les planches (contrôle v3 OK).

## Pages capturées

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil (`/stubla/legacy/`) | `.shots-stubla-legacy-build/home/` | `.shots-stubla-legacy-build/home/planche.png` |
| Expertises (`/expertises-en-droit-fiscal-et-droit-patrimonial/`) | `.shots-stubla-legacy-build/stubla-item/` | `.shots-stubla-legacy-build/stubla-item/planche.png` |
| 404 du site (`/404.html`) | `.shots-stubla-legacy-build/404-site/` | `.shots-stubla-legacy-build/404-site/planche.png` |

La 404 racine (`.shots-stubla-legacy-build/404/`) concerne le dossier `dist/` des restaurants, elle est ignorée.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe violations | Axe serious | LCP desktop | LCP mobile | CLS D/M | Débordement X D/M | Cibles trop petites D/M | Éléments GL cachés |
|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 0 | 124 ms | 972 ms | 0 / 0 | non / non | 0 / 0 | 0 |
| Expertises | 0 | 0 | 0 | 0 | 40 ms | 788 ms | 0 / 0 | non / non | 0 / 0 | 0 |
| 404 site | 0 | 0 | 0 | 0 | 52 ms | 740 ms | 0 / 0 | non / non | 0 / 0 | 0 |

Accueil : 1 élément « contrastNeedsReview » (axe, non bloquant). Clavier : parcours de focus relevé dans `report.json` (`keyboard.stops`).

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 21 WARN** (journal `.logs/stubla-legacy-build-audit.log`).
- Poids de la page la plus lourde : `/stubla/legacy/`, ~355 KB ; 1 JS (gz), 4 CSS (gz), 66 polices, 281 images.

## Contrôle métier (`agents/avocat/v3/controle-metier.sh stubla legacy`)

- ALERTE titre en question : 8 titres de la page protection des données (« 1. Pourquoi le cabinet traite-t-il… » à « 8. Quel est le droit applicable… »).
- ALERTE préférentiel (annuaire de la personne ?) : « professionnelle en matière fiscale Matières préférentielles Droit f… ».
- ALERTE pied KYW : surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`).
- À juger : §9 (mentions de transfert, honoraires, tiers), extraits répétés sur la page mentions-légales.
- Montant sur : pas de ligne « montant sur » dans cette passe.
- Liens 200 : `avocats.be/aide-juridique`, `avocats.be/deontologie` ; code de déontologie lié sur 1 page.
- Polices tierces : 0. Mention protection des données : présente. Page 404 du site : `dist/stubla/legacy/404.html`.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/actualites/`
- `/carriere-avocat-fiscaliste-namur/`
- `/conditions-generales/`
- `/contact/`
- `/cookies/`
- `/equipe/`
- `/mentions-legales/`
- `/vie-privee/`

## Notes

- `planche.py` reçoit `--colonnes` et `--largeur` comme fichiers (options non reconnues) ; les planches sont produites à 1920 px de large, 4 colonnes par défaut.
- Un agent d'un autre lot tourne sur le port 4866 (`stubla/awwwards`) ; processus non touché.
