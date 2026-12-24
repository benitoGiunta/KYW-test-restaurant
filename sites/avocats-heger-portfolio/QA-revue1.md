# QA revue1 — avocats-heger, variante portfolio (avocat-v1)

Faits uniquement (captures, rapports, audit). Build : `dist/avocats-heger/portfolio/` (19 pages), serveur local statique.

## Pages et captures

| Page | Dossier de captures | Planche | Remarque |
|---|---|---|---|
| Accueil `/avocats-heger/portfolio/` | `.shots-avocats-heger-portfolio-revue1/home/` (41 fichiers, `report.json`) | `.shots-avocats-heger-portfolio-revue1/home/planche.png` | complet |
| Honoraires `/avocats-heger/portfolio/honoraires/` | `.shots-avocats-heger-portfolio-revue1/avocats-heger-item/` (36 fichiers, `report.json`) | `.shots-avocats-heger-portfolio-revue1/avocats-heger-item/planche.png` | complet (2e passe ciblée, la 1re était interrompue) |
| 404 | `.shots-avocats-heger-portfolio-revue1/404/` | aucune | dossier vide : aucune capture produite |

Le shoot de crawl a rapporté 3 pages ; l'entrée « 404 » n'a produit aucune capture (le serveur local 4501 s'est arrêté pendant le crawl).

## Chiffres (report.json)

| Mesure | Accueil | Honoraires |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (0 sérieuse ; 7 contraste « à vérifier ») | 0 (0 sérieuse ; 7 contraste « à vérifier » dans le rapport) |
| LCP desktop | 56 ms (élément `p`) | 60 ms (élément `h1.entete__titre`) |
| LCP mobile | 1016 ms (élément `span`) | 980 ms (élément `p.lead`) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 |
| Focus clavier non visible | 0 | 0 |
| Focus invisible | 0 | 0 |
| Piège clavier (stuck) | non | non |
| Survol sans changement | 1 cible (`a "Heger Association"`, `a "Honoraires"` selon rapport hover ; 1 « none » au résumé) | 2 cibles |
| Couleur seule (hover) | 2 | non relevé au résumé |
| Texte masqué en mouvement réduit | 0 | 0 |
| Mouvement en réduit | non | non |
| FPS desktop / mobile (résumé) | 60 / 60 | non relevé |

## Audit (`scripts/q.sh avocats-heger-portfolio-revue1-audit`)

- Relancé sur un serveur local vivant (port 4511) : 18 pages crawlées, poids le plus lourd ~212 Ko.
- Résultat : **0 FAIL, 2 WARN**.
  - WARN : pas de `robots.txt` à la racine du serveur local.
  - WARN : pas de `sitemap` détecté à la racine du serveur local (le build produit `sitemap-index.xml` dans `sites/avocats-heger-portfolio/dist`).
- La première passe d'audit avait donné 2 FAIL (« start page did not load », « HTTP fetch failed for an internal link ») parce que le serveur sur 4501 s'était arrêté ; ces FAIL ne viennent pas du site.

## Anomalies d'exécution

- Le serveur 4501 lancé par la session était arrêté au moment de l'audit ; relancé sur 4511 pour l'audit, arrêté ensuite.
- Un processus serveur sur le port 4501 (PID 15398) appartient à une autre exécution et n'a pas été arrêté.
- Page 404 non capturée.
