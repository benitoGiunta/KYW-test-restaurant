# QA revue 3 : parfums-d-asie / raw-skills

Build : `scripts/build-site.mjs sites/parfums-d-asie-raw-skills` : exit 0, 5 pages construites.
Serveur de test : `http://127.0.0.1:4504/parfums-d-asie/raw-skills/` (arrêté après la capture).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue3/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue3/parfums-d-asie-item/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue3/parfums-d-asie-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue3/404/planche.png` |

Les planches sont en 4 colonnes, 480 px de large. Le dossier `home/` contient les captures d'accueil, `parfums-d-asie-item/` les captures de la carte.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 : `color-contrast`, 2 nœuds |
| Axe, à vérifier (contraste) | 34 | 1 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 128 / 1232 | 80 / 1112 | 32 / 232 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Hover sans changement visuel | 0 | 0 | 2 |
| Texte caché (reduced.hiddenText) | 1 | 0 | 0 |

Détails utiles :
- Accueil : premier arrêt clavier « Aller au contenu » (lien d'évitement), suivi de la navigation. Mode `reduced` : 1 texte caché.
- Carte : premier arrêt clavier également « Aller au contenu ». Pas de violation axe.
- 404 : violation `color-contrast` (serious) sur `.kyw-footer__note` et un `span` : `#6b787d` sur `#fbfaf8`, ratio 4,36:1, seuil 4,5:1. Cible tactile trop petite : « la page d'accueil » 128x20 (bureau et mobile). Hover sans changement visuel sur « la page d'accueil » et « Réalisé par ». Le parcours clavier sort de la page (« body: focus left the page »).
- Bureau, accueil : défilement 61 fps, pire image 17 ms. Mobile : 60 fps, pire image 17 ms.

## Audit (audit.mjs), site entier

Résultat : **0 FAIL, 6 WARN**.

```
WARN  /parfums-d-asie/raw-skills/       2 em/en dash(es) in visible text
WARN  /parfums-d-asie/raw-skills/carte/ 2 em/en dash(es) in visible text
WARN  /parfums-d-asie/raw-skills/salle/ 2 em/en dash(es) in visible text
WARN  /parfums-d-asie/raw-skills/infos/ 15 em/en dash(es) in visible text
WARN  site  no robots.txt
WARN  site  no sitemap
```

Journal complet de l'audit : `/home/user/KYW-test-restaurant/.logs/parfums-d-asie-raw-skills-revue3-audit.log`.

## Lignes FAIL

Aucune.
