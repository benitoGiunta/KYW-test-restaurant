# QA build : coulisses-de-namur / raw-skills (passe build, phase test)

Faits seulement. Serveur local `dist/` sur le port 4504, `/coulisses-de-namur/raw-skills/`. Build exit 0, 5 pages construites.

## Captures et planches

| Page (dossier) | URL testée | Captures | Planche |
|---|---|---|---|
| home | http://127.0.0.1:4504/coulisses-de-namur/raw-skills/ | `.shots-coulisses-de-namur-raw-skills-build/home/` | `.shots-coulisses-de-namur-raw-skills-build/home/planche.png` |
| coulisses-de-namur-item | .../raw-skills/carte/ (lien de navigation) | `.shots-coulisses-de-namur-raw-skills-build/coulisses-de-namur-item/` | `.shots-coulisses-de-namur-raw-skills-build/coulisses-de-namur-item/planche.png` |
| 404 | .../__shoot-missing-page-* | `.shots-coulisses-de-namur-raw-skills-build/404/` | `.shots-coulisses-de-namur-raw-skills-build/404/planche.png` |

Les planches font 1920 x 5280 px, 19 images chacune (4 colonnes, 480 px). `planche.py` affiche « ignoré 4 / ignoré 480 » sur stderr : les valeurs de `--colonnes` et `--largeur` sont aussi prises pour des fichiers ; sans effet sur la sortie.

Les pages `coulisses/`, `infos/` et la pile de pages de l'audit ne sont pas capturées : le shoot n'a traité que 3 pages.

## Chiffres (report.json)

| Mesure | home | carte (coulisses-de-namur-item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contraste à vérifier | 46 | 49 | 0 |
| LCP desktop (ms) | 108 | 112 | 36 |
| LCP mobile (ms) | 976 | 952 | 256 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 61 / 61 | 61 / 61 | 60 / 61 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Éléments WebGL cachés | 0 | 0 | 0 |
| Hover : cibles mesurées | oui (h-01, h-02) | oui (h-01, h-02) | oui (h-01, h-02) |

Détail axe, page 404 : `color-contrast`, `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Clavier, page 404 : deux arrêts de tabulation seulement (« la page d'accueil », « Réalisé par »), puis le focus quitte la page. Le lien d'évitement n'est pas le premier arrêt sur les trois pages.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 8 WARN**. Lignes WARN :

- `/coulisses-de-namur/raw-skills/` : 5 tirets cadratins/demi-cadratins dans le texte visible.
- `/coulisses-de-namur/raw-skills/` : phrase répétée 3 fois (« Servi uniquement le midi, du mardi au samedi inclus »).
- `/coulisses-de-namur/raw-skills/carte/` : 11 tirets cadratins/demi-cadratins.
- `/coulisses-de-namur/raw-skills/coulisses/` : meta description de 183 caractères (cible 50-160).
- `/coulisses-de-namur/raw-skills/coulisses/` : 3 tirets cadratins/demi-cadratins.
- `/coulisses-de-namur/raw-skills/infos/` : 5 tirets cadratins/demi-cadratins.
- site : pas de `robots.txt`.
- site : pas de `sitemap`.

## Journaux

- Build : `.logs/coulisses-de-namur-raw-skills-build-build.log`
- Captures : `.logs/coulisses-de-namur-raw-skills-build-shoot.log`
- Audit : `.logs/coulisses-de-namur-raw-skills-build-audit.log`
- Serveur : `.logs/serve-raw-skills.log` (arrêté, PID dans `.logs/serve-raw-skills.pid`)
