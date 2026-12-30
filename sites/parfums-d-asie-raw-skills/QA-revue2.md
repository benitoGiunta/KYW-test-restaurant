# QA revue 2 : parfums-d-asie, variante raw-skills

Faits uniquement (captures, rapports et audit). Aucun fichier source modifié, aucun commit.

## Build

- `scripts/build-site.mjs sites/parfums-d-asie-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/parfums-d-asie/raw-skills/`.
- Serveur local `dist` sur le port 4504 (PID 10218), arrêté ensuite.

## Captures et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/parfums-d-asie/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue2/home/planche.png` |
| Carte (dossier `parfums-d-asie-item`) | `/parfums-d-asie/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue2/parfums-d-asie-item/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue2/parfums-d-asie-item/planche.png` |
| 404 | `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue2/404/planche.png` |

- Le shoot n'a couvert que 2 pages du site (accueil, carte) plus le 404. Les pages `salle/` et `infos/`, trouvées par l'audit, n'ont pas de dossier de captures.
- Une première tentative de shoot a échoué (`ERR_CONNECTION_REFUSED`) : le serveur n'était pas encore lancé. Le shoot complet relancé ensuite a réussi.
- Les planches ont été produites (1920 px de large, soit 4 colonnes de 480 px). Le script `planche.py` a aussi traité `4` et `480` comme images (lignes « ignoré » dans les journaux), sans effet sur la sortie.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : contrastes à vérifier | 34 | 1 | 0 |
| LCP bureau | 116 ms (img) | 84 ms (h1#titre-carte) | 28 ms (p) |
| LCP mobile | 1140 ms (img) | 1016 ms (img) | 220 ms (p) |
| CLS bureau | 0 | 0,052 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments en débordement bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Piège clavier | non | non | non |
| Survol sans changement | 0 | 0 | 2 (liens « la page d'accueil » et « Réalisé par ») |
| Survol : changement de couleur seul | 1 (h-07, lien « 081 73 88 22 ») | 1 (h-05, même lien) | 0 |
| Mouvement en réduction de mouvement | non | non | non |

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**. Aucune ligne FAIL.
- WARN (em/en dash dans le texte visible) :
  - `/parfums-d-asie/raw-skills/` : 2
  - `/parfums-d-asie/raw-skills/carte/` : 2
  - `/parfums-d-asie/raw-skills/salle/` : 2
  - `/parfums-d-asie/raw-skills/infos/` : 15
- WARN site : pas de `robots.txt` ; pas de `sitemap` au niveau du site servi (le build indique pourtant `sitemap-index.xml` créé dans `sites/parfums-d-asie-raw-skills/dist`).
- Pages explorées par l'audit : 4 (accueil, carte, salle, infos). Poids de la page la plus lourde : `salle/`, environ 287 Ko.

**Nombre de WARN : 6.**
