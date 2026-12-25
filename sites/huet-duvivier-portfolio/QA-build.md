# QA build : huet-duvivier / portfolio (avocat-v3, passe build)

Serveur : `dist/` sur 127.0.0.1:5355, arrêté après la capture. Build : exit 0, 13 pages construites.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/huet-duvivier/portfolio/` | `.shots-huet-duvivier-portfolio-build/home/` (40 fichiers) | `.shots-huet-duvivier-portfolio-build/home/planche.png` |
| Matières `/matieres/` (gabarit item) | `.shots-huet-duvivier-portfolio-build/huet-duvivier-item/` (40 fichiers) | `.shots-huet-duvivier-portfolio-build/huet-duvivier-item/planche.png` |
| 404 du site `404.html` | `.shots-huet-duvivier-portfolio-build/404-site/` (23 fichiers) | `.shots-huet-duvivier-portfolio-build/404-site/planche.png` |

Les planches ont été relues : pages réelles, aucune page d'erreur du navigateur.
Le dossier `404/` (404 racine de dist/, restaurants) est ignoré, comme prévu.

Pages du site non capturées par le crawl (à capturer par l'agent suivant) :
- `/matieres/circulation-routiere/`
- `/matieres/prejudice-corporel/`
- `/matieres/responsabilite-civile/`
- `/matieres/responsabilite-medicale/`
- `/matieres/famille-et-patrimoine/`
- `/mentions/`
- `/rendez-vous/`

## Chiffres (summary.json et report.json)

| Page | Erreurs console | Requêtes en échec | Axe (sérieux) | CLS mobile | LCP mobile | LCP bureau | Débordement | Cibles petites | Focus invisible | Hover sans changement | Couleur seule | FPS bureau/mobile |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 0 | 1064 ms | 204 ms | non | 0 | 0 | 2 | 2 | 60 / 60 |
| Matières | 0 | 0 | 0 | 0 | 968 ms | 124 ms | non | 0 | 0 | 1 | 1 | 60 / 60 |
| 404 du site | 0 | 0 | 0 | 0 | 1056 ms (report) | 56 ms | non | 0 | 0 | 2 | 0 | 61 / 61 |

Note : la ligne 404 du summary.json (`/404`, 1 cible petite, 1 axe sérieux) correspond à la 404 racine de dist/ et est ignorée ici. Le 404 du site n'a aucune violation axe (report.json : `a11y.v` vide).

Accessibilité clavier (report.json, champ `keyboard`) : ordre de tabulation relevé, premier arrêt « Aller au contenu ». Pas de focus invisible. `skipLinkFirst` est à false dans le summary : le lien d'évitement n'est pas le premier arrêt du clavier sur les trois pages (à vérifier par la revue).

Mouvement réduit : `movingReduced` false sur les trois pages. Animation inactive (`idleMotion` false).

## Audit (audit.mjs)

- Crawl : 12 pages.
- Page la plus lourde : `/huet-duvivier/portfolio/`, environ 227 KB (HTML 5, JS 24 gz, CSS 6 gz, polices 90, images 103).
- FAIL : 0
- WARN : 10

## Contrôle métier

Sortie de `agents/avocat/v3/controle-metier.sh huet-duvivier portfolio` (12 pages) :

- ALERTE préférentiel (annuaire de la personne ?) : lien `/">Famille et patrimoine Matières préférentielles : Responsabilité, assura…` (la ligne contient un lien annuaire mélangé aux matières préférentielles)
- pied KYW : surcharge ≥ 17 px (`font-size:.75rem font-size:1.0625rem`)
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`
- Code de déontologie lié sur 13 page(s)
- Polices tierces : 0
- Mentions : protection des données présente
- 404 du site : `dist/huet-duvivier/portfolio/404.html`
