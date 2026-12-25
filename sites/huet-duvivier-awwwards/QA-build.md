# QA build : huet-duvivier / awwwards

Build : `scripts/build-site.mjs sites/huet-duvivier-awwwards` : exit 0, 7 pages construites (dist/huet-duvivier/awwwards/).
Serveur : `serve.mjs dist --port 5356` (PID arrêté après captures).

## Pages capturées

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/huet-duvivier/awwwards/` | `.shots-huet-duvivier-awwwards-build/home/` | `.shots-huet-duvivier-awwwards-build/home/planche.png` |
| Matières `/huet-duvivier/awwwards/matieres/` | `.shots-huet-duvivier-awwwards-build/huet-duvivier-item/` | `.shots-huet-duvivier-awwwards-build/huet-duvivier-item/planche.png` |
| 404 du site `/huet-duvivier/awwwards/404.html` | `.shots-huet-duvivier-awwwards-build/404-site/` | `.shots-huet-duvivier-awwwards-build/404-site/planche.png` |

La 404 racine (`.shots-huet-duvivier-awwwards-build/404/`) appartient à `dist/` (restaurants) et est ignorée.

Note : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») ; les planches ont été produites avec la disposition par défaut (1920 px de large). Les planches de l'accueil et de Matières ont été ouvertes : pas de page d'erreur du navigateur.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) ; 20 contrastes à revoir | 0 (serious 0) ; 13 contrastes à revoir | 0 (serious 0) ; 10 contrastes à revoir |
| LCP desktop | 288 ms (img) | 244 ms (p.chapo) | 68 ms (h2#talon-titre) |
| LCP mobile (throttle) | 1872 ms (img) | 1876 ms (p.chapo) | 872 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de focus | 12 | 12 | 12 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol (accueil) : cibles 7, sans changement 0, couleur seule 2 | oui | | |

Autres : titres `<title>` présents (accueil « Cabinet d’avocats à Namur | Avocats Huet-Duvivier », Matières, 404 « Page introuvable »). Défilement 60 fps, pire image 17 ms sur les trois pages.

## Audit (audit.mjs)

- Crawl : 6 pages trouvées. Page la plus lourde : `/huet-duvivier/awwwards/rendez-vous/` (~267 Ko).
- Résultat : **0 FAIL, 3 WARN**.
  - WARN `/huet-duvivier/awwwards/matieres/` : phrase répétée 5 fois : « Avec Me Nathalie Duvivier et Me Hélène Huet. »
  - WARN site : pas de robots.txt.
  - WARN site : pas de sitemap (le sitemap-index.xml est pourtant créé par le build dans dist/ : à vérifier côté audit).

## Pages du site non capturées par le crawl

Le crawl (`--crawl --nav`) n'a capturé que l'accueil et Matières. Pages à capturer par l'agent suivant :
- `/huet-duvivier/awwwards/cabinet/`
- `/huet-duvivier/awwwards/honoraires/`
- `/huet-duvivier/awwwards/mentions/`
- `/huet-duvivier/awwwards/rendez-vous/`

## Contrôle métier

Sortie de `agents/avocat/v3/controle-metier.sh huet-duvivier awwwards` (journal `.logs/huet-duvivier-awwwards-build-metier.log`) :

- ALERTE préférentiel (annuaire de la personne ?) : caleFamille et patrimoine  Matières préférentielles Respon (ligne tronquée par le script)
- à juger : aucune ligne
- montant sur : aucune ligne
- Autres lignes : liens 200 (aide-juridique, deontologie) ; code de déontologie lié sur 1 page ; polices tierces 0 ; 404 du site présente ; mentions : protection des données présente ; pied KYW : surcharge ≥ 17 px (font-size:.75rem font-size:1.0625rem).
