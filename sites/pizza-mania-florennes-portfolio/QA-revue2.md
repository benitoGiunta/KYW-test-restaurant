# QA revue 2 : pizza-mania-florennes-portfolio

Faits seulement (captures, report.json, audit). Build : `dist/pizza-mania-florennes/portfolio/`, servi localement sur http://127.0.0.1:4501/pizza-mania-florennes/portfolio/.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-portfolio-revue2/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-portfolio-revue2/pizza-mania-florennes-item/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-portfolio-revue2/pizza-mania-florennes-item/planche.png` |
| 404 (page absente) | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizza-mania-florennes-portfolio-revue2/404/planche.png` |

Les planches font 1920 x 5280 px, 19 images chacune. `planche.py` a ignoré `--colonnes` et `--largeur` (traités comme fichiers) : les options ne sont pas reconnues par le script actuel.

Pages non capturées par `shoot.mjs` : `/avis/` et `/commander/` (présentes dans l'audit, absentes des dossiers de captures).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Axe : contrastes à vérifier | 99 | 6 | 0 |
| LCP desktop (ms) | 76 | 112 | 56 |
| CLS desktop | 0,029 | 0 | 0 |
| LCP mobile (ms) | 1128 | 1036 | 240 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Hauteur page desktop / mobile (px) | 12448 / 11667 | 11566 / 15814 | 900 / 844 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 1 |
| Éléments couverts (survol) | 1 (« Commander sur Takeaway ») | 0 | 0 |
| Survol sans changement | 0 | 0 | 2 (« la page d'accueil », « Réalisé par ») |
| Focus invisible (clavier) | 0 | 0 | 0 |
| Focus bloqué (clavier) | non | non | non |
| Arrêts de tabulation | 12 | 12 | 3 |
| Mouvement réduit : texte caché / animé | 0 / non | 0 / non | 0 / non |

Clavier : le premier arrêt est le lien « Aller au contenu » sur l'accueil et la carte ; le champ `skipLinkFirst` vaut `false` sur les trois pages. Sur la 404, le focus sort de la page après « Réalisé par ».

Aucune erreur console, aucune requête en échec, aucun débordement, aucun CLS mobile ni LCP au-delà de 1,2 s.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**, 4 pages explorées.

WARN :
1. `/` : phrase répétée 2 fois « Tous les jours, de 17h30 à 22h »
2. `/carte/` : même phrase répétée 2 fois
3. `/avis/` : même phrase répétée 2 fois
4. `/commander/` : même phrase répétée 2 fois
5. site : pas de `robots.txt`
6. site : pas de `sitemap`

Poids de la page la plus lourde : `/` ~186 Ko (html 7, JS 61 gzip, CSS 7 gzip, polices 88, images 23).

## Serveur local

Le lancement de `serve.mjs` sur le port 4501 a échoué (EADDRINUSE) : un serveur déjà présent (PID 17528, cwd = ce dépôt, lancé avant cette session) répondait sur ce port et a servi les captures. Ce processus n'a pas été arrêté. Il existe aussi un serveur PID 9715 sur le port 4502, non lancé par cette session.
