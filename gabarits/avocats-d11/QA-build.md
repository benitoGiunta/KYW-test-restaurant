# QA build : gabarits/avocats-d11

Build : `scripts/build-site.mjs gabarits/avocats-d11` OK (18 pages, sitemap créé). Journal : `.logs/avocats-d11-build-build.log`.
Serveur : `serve.mjs dist --port 4520`, arrêté après les mesures.
Shoot : `.shots-avocats-d11-build/` (3 dossiers, `summary.json` à la racine). Shoot journal : `.logs/avocats-d11-build-shoot.log` (« 3 pages shot »).
Audit : `.logs/avocats-d11-build-audit.log` : 17 pages crawlées, lourde page `/gabarits/avocats-d11/avocats/` (~224 KB). Résultat : **0 FAIL, 40 WARN**.

## Pages shootées

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/gabarits/avocats-d11/` | `.shots-avocats-d11-build/home/` | `.shots-avocats-d11-build/home/planche.png` |
| Matières `/gabarits/avocats-d11/matieres/` | `.shots-avocats-d11-build/gabarits-item/` | `.shots-avocats-d11-build/gabarits-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `.shots-avocats-d11-build/404/` | `.shots-avocats-d11-build/404/planche.png` |

Les planches sont produites à 1920 px de large, 5280 px de haut, 19 images chacune. `planche.py` a affiché « ignoré » pour `--colonnes 4 --largeur 480` (les options ne sont pas reconnues par le script), les planches ont été générées avec les dispositions par défaut.

## Chiffres report.json

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast x2) |
| CLS desktop / mobile | 0 / 0 | 0 / 0,094 | 0 / 0 |
| LCP desktop / mobile (ms) | 196 / 1052 | 128 / 988 | 60 / 276 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 |
| Texte caché réduit | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Hover sans changement | 0 | 0 | 2 |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Contrôle mouvement réduit | texte caché 0, mouvement non | idem | idem |
| Mouvement au repos | oui | non | n.d. |

Détail clavier :
- Accueil : ordre de tabulation commençant par « Aller au contenu » (lien d'évitement), puis la navigation, les boutons d'accordéon et l'appel du cabinet.
- Matières : même ordre, suivi des liens de matière.
- 404 : focus sur « la page d'accueil », puis « Réalisé par », puis sortie du document. Pas de lien d'évitement en première position (`skipLinkFirst: false`).

Contrastes axe à vérifier (non sérieux, « needs review ») : 24 sur l'accueil, 28 sur Matières, 0 sur 404.

Contraste en échec sur la 404 : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

## Audit : lignes FAIL

Aucune ligne FAIL.

## Audit : WARN (40)

- Tirets cadratins ou demi-cadratins dans le texte visible : 17 WARN (une ligne par page : accueil 2 tirets, rendez-vous 2, contact 2, les autres pages 1 chacune, dont 9 pages `message/*`, victimes, avocats, honoraires, mentions).
- Phrases répétées : 17 WARN (accueil 10, matières 4, avocats 3). Phrase la plus répétée : « Ouvrir la page de ce message » (9 fois, accueil).
- Titres trop longs (> 70 caractères) : `message/accident-de-la-route/` (72), `message/tribunal-correctionnel/` (73), `message/detention-preventive/` (71).
- Meta description trop courte : `mentions/` (48 caractères, cible 50 à 160).
- Site : pas de `robots.txt`, pas de `sitemap` détecté par l'audit (le build crée pourtant `sitemap-index.xml` dans `gabarits/avocats-d11/dist`).

## Remarques de méthode

- Le shoot n'a capturé que 3 pages sur les 17 crawlées par l'audit.
- Les FPS desktop viennent d'un GPU logiciel headless : valeur plancher.
- Aucune source n'a été modifiée.
